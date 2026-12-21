/* Верста — персональный план на день */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;

  var COST = { choice: 20, listen: 35, gap: 30, build: 45, translate: 60, fix: 40, type: 35 };
  var WORD_COST = 25;
  var NEW_COST = 45;

  function costOfExercise(ex) { return COST[ex.type] || 30; }
  function sumCost(list) {
    var s = 0;
    (list || []).forEach(function (x) { s += costOfExercise(x); });
    return s;
  }

  function minutesForGoal(goal) {
    var g = Number(goal) || 20;
    if (g <= 10) return 5;
    if (g <= 20) return 10;
    if (g <= 30) return 15;
    return 20;
  }

  function scoreOf(ctx) {
    var urgency = Math.min(1, (ctx.overdue || 0) / 14);
    var strength = typeof ctx.strength === "number" ? ctx.strength : 0;
    var errorFreq = Math.min(1, (ctx.errors || 0) / 5);
    var prereqGap = ctx.gap ? 1 : 0;
    var fit = ctx.fit == null ? 0.5 : ctx.fit;
    return 0.35 * urgency + 0.25 * (1 - strength) + 0.20 * errorFreq + 0.10 * prereqGap + 0.10 * fit;
  }

  function safeState(id) {
    return V.mastery && id ? V.mastery.getState(id) : "not_started";
  }

  function pickExercises(lesson, count, used, avoidDue, kind) {
    if (!lesson) return [];
    var due = {};
    if (avoidDue) V.store.dueExercises().forEach(function (id) { due[id] = true; });
    var today = U.todayKey();
    var exState = V.store.get && V.store.get().exercises ? V.store.get().exercises : {};
    var pool = (lesson.exercises || []).filter(function (ex) {
      if (used[ex.id] || due[ex.id]) return false;
      if (exState[ex.id] && exState[ex.id].last === today) return false;
      if (!kind) return true;
      var exKind = Array.isArray(ex.assesses) && ex.assesses[0]
        ? ex.assesses[0]
        : ((ex.type === "translate" || ex.type === "build" || ex.type === "fix") ? "use" : "form");
      return exKind === kind;
    });
    var byType = {};
    pool.forEach(function (ex) { (byType[ex.type] = byType[ex.type] || []).push(ex); });
    var types = Object.keys(byType);
    var out = [];
    var guard = 0;
    while (out.length < count && types.length && guard < 300) {
      var t = types[guard % types.length];
      var arr = byType[t];
      if (arr.length) out.push(arr.shift());
      guard += 1;
    }
    return out;
  }

  function weakKind(nodeId) {
    if (!V.mastery || !V.mastery.stats) return null;
    var s = V.mastery.stats(nodeId);
    if (!s) return null;
    var dirs = s.retention && s.retention.directions;
    if (dirs) {
      var weakDir = null, dirRate = 101;
      ["form", "meaning", "use"].forEach(function (k) {
        if (dirs[k] == null) return;
        if (dirs[k] < dirRate) { dirRate = dirs[k]; weakDir = k; }
      });
      if (weakDir && dirRate < 80) return weakDir;
    }
    if (!s.assess) return null;
    var worst = null, rate = 1.01;
    ["form", "meaning", "use"].forEach(function (k) {
      var a = s.assess[k];
      if (!a || !a.first) return;
      var r = a.correct / a.first;
      if (r < rate) { rate = r; worst = k; }
    });
    return rate < 0.8 ? worst : null;
  }

  function wordsReason(n) {
    return n + " " + U.plural(n, "слово ждёт", "слова ждут", "слов ждут") + " повторения";
  }
  function rulesReason(n) {
    return n + " " + U.plural(n, "правило ждёт", "правила ждут", "правил ждут") + " повторения";
  }
  function newReason(n) {
    return n + " " + U.plural(n, "новое слово", "новых слова", "новых слов") + " на сегодня";
  }

  /* Пересчёт кэша плана: убираем выполненные слова/упражнения и оставляем только актуальное. */
  function cachedPlan(st, today) {
    var plan = st.planner;
    var budget = (plan.minutes || 10) * 60;
    var items = [], spent = 0;
    var srs = st.srs || {};
    var exercises = st.exercises || {};
    var leftoverWords = [];

    function exCostById(id) {
      var ex = V.course && V.course.exerciseById ? V.course.exerciseById(id) : null;
      return ex ? costOfExercise(ex) : 30;
    }
    function exDoneToday(id) {
      return !!(exercises[id] && exercises[id].last === today);
    }
    function wordStillDue(id) {
      var w = srs[id];
      return !!(w && w.due && w.due <= today && w.last !== today);
    }
    function pushItem(copy) {
      if (spent + (copy.seconds || 0) > budget) return;
      items.push(copy);
      spent += copy.seconds || 0;
    }
    function exIdsFiltered(ids, keep) {
      var kept = [];
      (ids || []).forEach(function (id) { if (keep(id)) kept.push(id); });
      return kept;
    }
    function fitExerciseItem(it, ids) {
      if (ids.length === (it.refIds || []).length) return it;
      var secs = 0;
      ids.forEach(function (id) { secs += exCostById(id); });
      return Object.assign({}, it, { refIds: ids, count: ids.length, seconds: secs });
    }

    plan.items.forEach(function (it) {
      var copy = null;
      if (it.kind === "new") {
        var fresh = [];
        (it.refIds || []).forEach(function (id) {
          if (srs[id]) {
            if (wordStillDue(id)) leftoverWords.push(id);
            return;
          }
          if (V.course && V.course.vocabById && V.course.vocabById(id)) fresh.push(id);
        });
        if (!fresh.length) return;
        copy = fresh.length === (it.refIds || []).length ? it : Object.assign({}, it, {
          refIds: fresh, count: fresh.length, seconds: fresh.length * NEW_COST, reason: newReason(fresh.length)
        });
        pushItem(copy);
        return;
      }
      if (it.kind === "words") {
        var wids = exIdsFiltered(it.refIds, wordStillDue);
        if (!wids.length) return;
        copy = wids.length === (it.refIds || []).length ? it : Object.assign({}, it, {
          refIds: wids, count: wids.length, seconds: wids.length * WORD_COST, reason: wordsReason(wids.length)
        });
        pushItem(copy);
        return;
      }
      if (it.kind === "rules") {
        var rids = exIdsFiltered(it.refIds, function (id) {
          var e = exercises[id];
          return !!(e && e.due && e.due <= today && e.last !== today);
        });
        if (!rids.length) return;
        copy = fitExerciseItem(it, rids);
        if (copy !== it) copy.reason = rulesReason(rids.length);
        pushItem(copy);
        return;
      }
      if (it.kind === "drill" || it.kind === "extra" || it.kind === "diagnostic" || it.kind === "lesson-start") {
        var eids = exIdsFiltered(it.refIds, function (id) { return !exDoneToday(id); });
        if (!eids.length) return;
        copy = fitExerciseItem(it, eids);
        pushItem(copy);
        return;
      }
      if (it.kind === "retention") {
        var stillDue = true;
        if (V.mastery && V.mastery.dueRetention) {
          stillDue = V.mastery.dueRetention().some(function (r) { return r.nodeId === it.nodeId; });
        }
        if (!stillDue) return;
        var tf = exIdsFiltered(it.refIds, function (id) { return !exDoneToday(id); });
        if (!tf.length) return;
        copy = fitExerciseItem(it, tf);
        pushItem(copy);
        return;
      }
      if (it.kind === "lesson") {
        if (it.lessonId && V.store.isLessonComplete && V.store.isLessonComplete(it.lessonId)) return;
        pushItem(it);
        return;
      }
      pushItem(it);
    });

    /* Новые слова, уже начатые (promote) но не отвеченные сегодня, возвращаем как слова к повторению. */
    if (leftoverWords.length) {
      var covered = {};
      items.forEach(function (it) { (it.refIds || []).forEach(function (id) { covered[id] = true; }); });
      var extraIds = [];
      leftoverWords.forEach(function (id) {
        if (covered[id] || extraIds.indexOf(id) >= 0) return;
        if (wordStillDue(id)) extraIds.push(id);
      });
      if (extraIds.length) {
        var witem = {
          kind: "words", title: "Слова", refIds: extraIds, count: extraIds.length,
          seconds: extraIds.length * WORD_COST, reason: wordsReason(extraIds.length), tier: 1
        };
        var fitted = fitCandidate(witem, budget - spent);
        if (fitted) pushItem(fitted);
      }
    }

    plan.items = items;
    plan.spent = spent;
    return plan;
  }

  function fitCandidate(c, rem) {
    if (rem <= 0) return null;
    if (c.kind === "new" || c.kind === "words") {
      var unit = c.kind === "new" ? NEW_COST : WORD_COST;
      var cnt = Math.min(c.count, Math.floor(rem / unit));
      if (cnt < 1) return null;
      if (cnt === c.count) return c;
      return Object.assign({}, c, { refIds: c.refIds.slice(0, cnt), count: cnt, seconds: cnt * unit });
    }
    if (c.kind === "rules" || c.kind === "drill" || c.kind === "diagnostic" || c.kind === "lesson-start" || c.kind === "extra") {
      var sum = 0, n = 0;
      for (var i = 0; i < c.refIds.length; i++) {
        var ex = V.course.exerciseById(c.refIds[i]);
        var cost = ex ? costOfExercise(ex) : 30;
        if (sum + cost > rem) break;
        sum += cost;
        n += 1;
      }
      if (n < 1) return null;
      if (n === c.count) return c;
      return Object.assign({}, c, { refIds: c.refIds.slice(0, n), count: n, seconds: sum });
    }
    return null;
  }

  function buildPlan(minutesArg, force) {
    var st = V.store.get();
    var today = U.todayKey();
    if (!force && st.planner && st.planner.date === today && Array.isArray(st.planner.items)) return cachedPlan(st, today);

    var minutes = minutesArg || minutesForGoal(st.settings && st.settings.goal);
    var budget = minutes * 60;
    var used = {};
    var items = [];
    var spent = 0;
    var deferred = st.planner && st.planner.date === today ? (st.planner.deferredNewDays || 0) : 0;

    function add(item) {
      if (spent + item.seconds > budget) return false;
      items.push(item);
      spent += item.seconds;
      (item.refIds || []).forEach(function (id) { used[id] = true; });
      return true;
    }

    var dueWords = V.store.dueWords();
    var dueExercises = V.store.dueExercises();
    var weak = V.store.weakLessons(4) || [];
    var gaps = V.knowledge ? V.knowledge.getGaps() : [];
    var dueTotal = dueWords.length + dueExercises.length;
    var hoard = dueTotal > 24;

    /* 1. Retention — жёсткий приоритет вне score */
    var retention = V.mastery ? V.mastery.dueRetention() : [];
    retention.slice(0, 1).forEach(function (r) {
      var node = V.knowledge ? V.knowledge.nodeById(r.nodeId) : null;
      var lesson = node ? V.course.lessonById(node.lessonId) : null;
      var picked = pickExercises(lesson, 5, used, true);
      if (!picked.length) return;
      add({
        kind: "retention", nodeId: r.nodeId, title: node.title,
        refIds: picked.map(function (ex) { return ex.id; }),
        count: picked.length, seconds: sumCost(picked),
        reason: "проверка темы после перерыва"
      });
    });

    /* 2. Кандидаты блоков */
    var candidates = [];

    if (dueWords.length) {
      var wordItems = dueWords.slice(0, 8);
      candidates.push({
        kind: "words", title: "Слова", refIds: wordItems, tier: 1,
        count: wordItems.length, seconds: wordItems.length * WORD_COST,
        reason: wordItems.length + " " + U.plural(wordItems.length, "слово ждёт", "слова ждут", "слов ждут") + " повторения",
        score: scoreOf({ overdue: dueWords.length > 10 ? 7 : 3, strength: 0.25, fit: 0.9 })
      });
    }

    /* Новые слова — после просроченного повторения, в пределах дневного лимита и оставшегося времени */
    if (!hoard && V.store.pickNewWords) {
      var newIds = V.store.pickNewWords(5) || [];
      if (newIds.length) {
        candidates.push({
          kind: "new", title: "Новые слова", refIds: newIds, tier: 2,
          count: newIds.length, seconds: newIds.length * NEW_COST,
          reason: newIds.length + " " + U.plural(newIds.length, "новое слово", "новых слова", "новых слов") + " на сегодня",
          score: scoreOf({ strength: 0, fit: 1 })
        });
      }
    }

    if (dueExercises.length) {
      var rules = dueExercises.slice(0, 6).map(function (id) { return V.course.exerciseById(id); }).filter(Boolean);
      if (rules.length) {
        candidates.push({
          kind: "rules", title: "Правила", tier: 1,
          refIds: rules.map(function (ex) { return ex.id; }),
          count: rules.length, seconds: sumCost(rules),
          reason: rules.length + " " + U.plural(rules.length, "правило ждёт", "правила ждут", "правил ждут") + " повторения",
          score: scoreOf({ overdue: 5, strength: 0.3, fit: 0.8 })
        });
      }
    }

    var errors = [];
    weak.forEach(function (w) {
      var node = V.knowledge ? V.knowledge.nodeForLesson(w.lesson.id) : null;
      var kind = node ? weakKind(node.id) : null;
      var picked = pickExercises(w.lesson, 2, used, true, kind);
      if (!picked.length) picked = pickExercises(w.lesson, 2, used, true, null);
      picked.forEach(function (ex) { errors.push(ex); });
    });
    gaps.slice(0, 2).forEach(function (g) {
      var node = V.knowledge ? V.knowledge.nodeById(g.missingId) : null;
      var lesson = node ? V.course.lessonById(node.lessonId) : null;
      pickExercises(lesson, 2, used, true, "form").forEach(function (ex) { errors.push(ex); });
    });
    Object.keys(st.mistakes || {}).forEach(function (id) {
      if (errors.length >= 6 || used[id]) return;
      var ex = V.course.exerciseById(id);
      if (!ex) return;
      if (errors.some(function (e) { return e.id === id; })) return;
      errors.push(ex);
    });
    if (errors.length) {
      var drill = errors.slice(0, 3);
      candidates.push({
        kind: "drill", title: "Разбор ошибок", tier: 1,
        refIds: drill.map(function (ex) { return ex.id; }),
        count: drill.length, seconds: sumCost(drill),
        reason: "повторяющиеся ошибки и пробелы",
        score: scoreOf({ strength: 0.2, errors: errors.length, gap: gaps.length > 0, fit: 0.7 })
      });
    }

    var step = V.store.nextStep ? V.store.nextStep() : null;
    if (step && step.kind === "lesson") {
      var node = V.knowledge ? V.knowledge.nodeForLesson(step.lesson.id) : null;
      var state = node ? safeState(node.id) : "not_started";
      var strength = state === "mastered" ? 0.9 : state === "consolidating" ? 0.7 : state === "practicing" ? 0.5 : 0.2;
      candidates.push({
        kind: "lesson", nodeId: node ? node.id : null, tier: 3,
        title: step.lesson.title, lessonId: step.lesson.id,
        refIds: [], count: 1,
        seconds: sumCost(step.lesson.exercises || []),
        reason: "следующий урок программы",
        score: scoreOf({ strength: strength, fit: 1 })
      });

      /* Первый урок рекомендованного уровня: проверим предпосылку, а не пропустим её. */
      var prior = st.prior;
      if (prior && prior.level && node && node.level === prior.level) {
        var pre = (node.prerequisites || [])[0];
        var preNode = pre && V.knowledge ? V.knowledge.nodeById(pre.id) : null;
        var preLesson = preNode ? V.course.lessonById(preNode.lessonId) : null;
        var preState = preNode && V.mastery ? V.mastery.getState(preNode.id) : null;
        if (preNode && preLesson && preState === "not_started") {
          var prePicked = pickExercises(preLesson, 2, used, true, "form");
          if (prePicked.length) {
            candidates.push({
              kind: "diagnostic", title: "Проверка перед стартом", tier: 3,
              refIds: prePicked.map(function (ex) { return ex.id; }),
              count: prePicked.length, seconds: sumCost(prePicked),
              reason: "тест уровня: проверим предпосылку «" + preNode.title + "»",
              score: scoreOf({ strength: 0.3, fit: 0.9 })
            });
          }
        }
      }
    }

    var extra = [];
    (V.course.lessons || []).forEach(function (l) {
      if (extra.length >= 4) return;
      if (step && step.kind === "lesson" && l.id === step.lesson.id) return;
      pickExercises(l, 1, used, true).forEach(function (ex) { extra.push(ex); });
    });
    var extraCandidate = null;
    if (extra.length) {
      extraCandidate = {
        kind: "extra", title: "Закрепление",
        refIds: extra.map(function (ex) { return ex.id; }),
        count: extra.length, seconds: sumCost(extra),
        reason: "закрепление пройденного",
        score: scoreOf({ strength: 0.15, fit: 0.3 })
      };
    }

    /* 3. Порядок: score на единицу времени; новый шаг первым после 2 дней отсрочки */
    if (hoard) {
      candidates = candidates.filter(function (c) { return c.kind !== "lesson"; });
    }
    candidates.sort(function (a, b) {
      var ta = a.tier || 3, tb = b.tier || 3;
      if (ta !== tb) return ta - tb;
      if (deferred >= 2) {
        if (a.kind === "lesson") return -1;
        if (b.kind === "lesson") return 1;
      }
      return (b.score / Math.max(1, b.seconds)) - (a.score / Math.max(1, a.seconds));
    });

    var caps = { words: 8, rules: 6, drill: 3, lesson: 1, extra: 3, diagnostic: 1, new: 5 };
    var pickedCaps = {};
    candidates.forEach(function (c) {
      if (pickedCaps[c.kind] >= caps[c.kind]) return;
      var item = c;
      if (c.kind !== "lesson") {
        item = fitCandidate(c, budget - spent);
        if (!item) return;
      }
      if (!add(item)) {
        if (c.kind === "lesson") deferred += 1;
        return;
      }
      pickedCaps[c.kind] = (pickedCaps[c.kind] || 0) + 1;
      if (c.kind === "lesson") deferred = 0;
    });

    /* Закрепление — только после нового шага, не вместо него и не при перегрузе */
    var hasLesson = items.some(function (it) { return it.kind === "lesson"; });
    if (!hoard && extraCandidate && (hasLesson || !step || step.kind !== "lesson")) {
      add(extraCandidate);
    }

    /* Полный урок не поместился — добавляем часть следующего урока из оставшегося времени.
       Такие упражнения не завершают урок и не добавляют его слова в SRS. */
    var hasLessonBlock = items.some(function (it) { return it.kind === "lesson" || it.kind === "lesson-start"; });
    if (!hasLessonBlock && !hoard && step && step.kind === "lesson") {
      var rem = budget - spent;
      if (rem > 0) {
        var partial = pickExercises(step.lesson, 3, used, true);
        if (partial.length) {
          var partialItem = fitCandidate({
            kind: "lesson-start", nodeId: V.knowledge ? (V.knowledge.nodeForLesson(step.lesson.id) || {}).id : null,
            title: step.lesson.title, lessonId: step.lesson.id,
            refIds: partial.map(function (ex) { return ex.id; }),
            count: partial.length, seconds: sumCost(partial),
            reason: "часть следующего урока — начнём сегодня"
          }, rem);
          if (partialItem) add(partialItem);
        }
      }
    }

    if (!items.length) {
      if (step && step.kind === "lesson") {
        var start = pickExercises(step.lesson, 2, used, false);
        if (start.length) {
          items.push({
            kind: "lesson-start", nodeId: V.knowledge ? (V.knowledge.nodeForLesson(step.lesson.id) || {}).id : null,
            title: step.lesson.title, lessonId: step.lesson.id,
            refIds: start.map(function (ex) { return ex.id; }),
            count: start.length, seconds: sumCost(start),
            reason: "начало урока — на большее не хватает времени"
          });
          spent += sumCost(start);
        }
      } else {
        var fallback = pickExercises(V.course.lessons[0], 1, used, false);
        if (fallback.length) {
          items.push({
            kind: "extra", title: "Мини-тренировка",
            refIds: fallback.map(function (ex) { return ex.id; }),
            count: 1, seconds: sumCost(fallback),
            reason: "начнём с одного задания"
          });
          spent += sumCost(fallback);
        }
      }
    }

    var why;
    if (hoard) why = "Очередь повторения большая — сегодня сначала повторяем.";
    else if (items.length > 1) why = "Сначала повторение, затем новый шаг.";
    else why = "Один небольшой шаг — уже движение вперёд.";

    var plan = {
      date: today, minutes: minutes, spent: spent,
      deferredNewDays: deferred, items: items, why: why,
      createdAt: new Date().toISOString()
    };
    st.planner = plan;
    V.store.save();
    return plan;
  }

  function summary(plan) {
    if (!plan || !plan.items) return "";
    return plan.items.map(function (it) { return it.count + " · " + (it.title || it.kind); }).join(" · ");
  }

  V.planner = {
    buildPlan: buildPlan,
    summary: summary,
    minutesForGoal: minutesForGoal,
    costOfExercise: costOfExercise
  };
})();
