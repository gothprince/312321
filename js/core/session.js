/* Верста — сборка и проведение учебных сессий */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var PREFIX = "versta.session.";

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function makeItem(exercise) {
    var item = clone(exercise);
    item._attempts = 0;
    item._given = "";
    item._first = null;
    item._resolved = false;
    item._hintUsed = false;
    return item;
  }

  function create(kind, id, title, items, meta) {
    return {
      v: 1,
      kind: kind,
      id: id,
      title: title,
      items: (items || []).map(makeItem),
      index: 0,
      results: [],
      startedAt: Date.now(),
      finished: false,
      meta: meta || {}
    };
  }

  function buildLesson(lesson) {
    var items = (lesson.exercises || []).slice().sort(function (a, b) {
      var pa = a.check ? 1 : 0, pb = b.check ? 1 : 0;
      return pa - pb;
    });
    return create("lesson", lesson.id, lesson.title, items, { level: lesson.level, module: lesson.module });
  }

  function buildCheckpoint(mod) {
    var pool = [];
    (mod.sourceModules || []).forEach(function (moduleId) {
      V.course.lessonsOfModule(moduleId).forEach(function (lesson) {
        (lesson.exercises || []).forEach(function (ex) { pool.push(ex); });
      });
    });
    if (pool.length < 10) {
      V.course.allLessonsOfLevel(mod.level).forEach(function (lesson) {
        (lesson.exercises || []).forEach(function (ex) { pool.push(ex); });
      });
    }
    var seen = {};
    pool = pool.filter(function (ex) {
      if (seen[ex.id]) return false;
      seen[ex.id] = true;
      return true;
    });
    var picked = U.sample(pool, Math.min(10, pool.length)).map(function (ex) {
      var item = clone(ex);
      item.check = true;
      item.hint = "";
      return item;
    });
    return create("checkpoint", mod.id, mod.title, picked, { level: mod.level });
  }

  function buildMistakes(ids) {
    var items = [];
    (ids || []).forEach(function (id) {
      var ex = V.course.exerciseById(id);
      if (ex) {
        var item = clone(ex);
        item.check = false;
        items.push(item);
      }
    });
    if (items.length > 12) items = U.sample(items, 12);
    return create("mistakes", "mistakes", "Работа над ошибками", items, {});
  }

  function buildReview(words) {
    var items = [];
    var modes = ["en-ru", "ru-en", "listen", "gap", "type"];
    (words || []).forEach(function (word, i) {
      var mode = modes[i % modes.length];
      var item = makeReviewItem(word, mode);
      if (!item) item = makeReviewItem(word, "en-ru");
      if (item) items.push(item);
    });
    return create("review", "review", "Повторение слов", items, {});
  }

  function allChoices(correct, pool, field, count) {
    var seen = {};
    seen[String(correct)] = true;
    var out = [correct];
    var candidates = U.shuffle(pool.filter(function (w) { return String(w[field]) !== String(correct); }));
    for (var i = 0; i < candidates.length && out.length < count; i++) {
      var value = String(candidates[i][field]);
      if (!seen[value]) { seen[value] = true; out.push(value); }
    }
    return U.shuffle(out);
  }

  function makeReviewItem(word, mode) {
    var base = {
      id: "srs." + word.id + "." + mode,
      skill: "vocabulary",
      check: true,
      wordId: word.id,
      explain: "«" + word.word + "» — " + word.translation + ". " + word.example + " — " + word.exampleRu
    };
    var pool = V.course.vocabulary;

    if (mode === "en-ru") {
      return Object.assign(base, {
        type: "choice",
        prompt: "Что значит «" + word.word + "»?",
        options: allChoices(word.translation, pool.filter(function (w) { return w.level === word.level || w.category === word.category; }), "translation", 4),
        answer: word.translation,
        hint: "Вспомните пример: " + word.example
      });
    }
    if (mode === "ru-en") {
      return Object.assign(base, {
        type: "choice",
        prompt: "Как сказать «" + word.translation + "» по-английски?",
        options: allChoices(word.word, pool, "word", 4),
        answer: word.word,
        hint: "Первая буква: " + word.word.charAt(0).toUpperCase()
      });
    }
    if (mode === "listen") {
      if (!V.audio.has("word." + word.id)) mode = "en-ru";
      else {
        return Object.assign(base, {
          type: "listen",
          prompt: "Какое слово вы услышали?",
          audio: "word." + word.id,
          audioText: word.word,
          options: allChoices(word.word, pool, "word", 4),
          answer: word.word,
          hint: "Это слово из темы «" + word.category + "»."
        });
      }
    }
    if (mode === "gap") {
      var re = new RegExp("\\b" + word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (!re.test(word.example)) mode = "type";
      else {
        return Object.assign(base, {
          type: "gap",
          prompt: word.example.replace(re, "___"),
          answer: word.word,
          accept: word.accept || [],
          hint: "Перевод: " + word.translation,
          audioText: word.example
        });
      }
    }
    return Object.assign(base, {
      type: "translate",
      prompt: "Напишите по-английски: «" + word.translation + "»",
      answer: word.word,
      accept: word.accept || [],
      hint: "В слове " + word.word.length + " букв. Начинается на «" + word.word.charAt(0) + "»."
    });
  }

  function buildPlacement() {
    var items = (V.course.placement || []).map(function (q) {
      var item = clone(q);
      item.type = "choice";
      item.skill = item.skill || "grammar";
      item.check = true;
      return item;
    });
    return create("placement", "placement", "Проверка уровня", items, { noScore: true });
  }

  function current(session) {
    return session.items[session.index] || null;
  }

  function submit(session, given, usedHint) {
    var item = current(session);
    if (!item) return null;
    var check = V.grading.check(item, given);
    var attemptNo = (item._attempts || 0) + 1;
    item._attempts = attemptNo;
    item._given = String(given == null ? "" : given);
    if (usedHint) item._hintUsed = true;

    var first = attemptNo === 1;
    if (first) {
      item._first = { ok: check.ok, given: item._given };
      session.results.push({
        exerciseId: item.id,
        wordId: item.wordId || null,
        ok: check.ok,
        given: item._given,
        usedHint: !!item._hintUsed,
        type: item.type,
        skill: item.skill,
        lessonId: session.kind === "lesson" ? session.id : null
      });
    } else if (check.ok) {
      item._resolved = true;
    }

    var isChoice = item.type === "choice" || (item.type === "listen" && item.mode !== "gap");
    var allowRetry = !check.ok && first && !item.check && !isChoice && session.kind !== "placement";
    var reveal = check.ok || !allowRetry;

    return {
      ok: check.ok,
      first: first,
      attemptNo: attemptNo,
      allowRetry: allowRetry,
      reveal: reveal,
      expected: check.expected,
      given: item._given,
      hint: item.hint || "",
      explain: item.explain || "",
      audioText: item.audioText || item.answer || ""
    };
  }

  function advance(session) {
    if (session.index < session.items.length - 1) {
      session.index += 1;
      return false;
    }
    session.finished = true;
    return true;
  }

  function correctCount(session) {
    return session.results.filter(function (r) { return r.ok; }).length;
  }

  function percent(session) {
    var total = session.items.length;
    return total ? Math.round(correctCount(session) / total * 100) : 0;
  }

  function wrongResults(session) {
    return session.results.filter(function (r) { return !r.ok; });
  }

  function save(session) {
    try {
      window.sessionStorage.setItem(PREFIX + session.kind + "." + session.id, JSON.stringify(session));
      return true;
    } catch (e) { return false; }
  }

  function load(kind, id) {
    try {
      var raw = window.sessionStorage.getItem(PREFIX + kind + "." + id);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.v !== 1 || s.kind !== kind || s.id !== id || !Array.isArray(s.items)) return null;
      if (s.finished) return null;
      return s;
    } catch (e) { return null; }
  }

  function clear(session) {
    try { window.sessionStorage.removeItem(PREFIX + session.kind + "." + session.id); } catch (e) {}
  }

  function clearKind(kind, id) {
    try { window.sessionStorage.removeItem(PREFIX + kind + "." + id); } catch (e) {}
  }

  V.session = {
    buildLesson: buildLesson,
    buildCheckpoint: buildCheckpoint,
    buildMistakes: buildMistakes,
    buildReview: buildReview,
    buildPlacement: buildPlacement,
    current: current,
    submit: submit,
    advance: advance,
    correctCount: correctCount,
    percent: percent,
    wrongResults: wrongResults,
    save: save,
    load: load,
    clear: clear,
    clearKind: clearKind
  };
})();
