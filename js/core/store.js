/* Верста — состояние, прогресс, SRS, достижения */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;

  var KEY = "versta.v1";
  var BACKUP_KEY = "versta.v1.backup";
  var VERSION = 1;
  var LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"];
  var GOALS = [10, 20, 30, 50];
  var INTERVALS = [0, 1, 2, 4, 7, 15, 30];
  var MAX_BOX = INTERVALS.length - 1;
  var NEW_WORDS_PER_DAY = 5;
  var ALIASES = { "promise-v": "promise", "unless-c": "unless" };
  var CONTENT_REVISION = 4;
  var REVISED_EXERCISES = [
    "a1-01-e10", "a1-02-e10", "a1-03-e10", "a1-04-e10", "a1-05-e10", "a1-06-e10",
    "a2-01-e10", "a2-02-e10", "a2-04-e10",
    "b2-01-e10", "b2-02-e09", "b2-02-e10", "b2-04-e08", "b2-05-e10",
    "c1-01-e10", "c1-02-e08", "c1-03-e10", "c1-04-e08",
    "c2-02-e09", "c2-03-e09", "c2-03-e10", "c2-04-e09", "c2-04-e10"
  ];
  var REVISED_NODES = [
    "pronouns-to-be", "articles-plural", "present-simple", "questions-negatives",
    "there-is-are", "can", "past-simple", "past-continuous", "future-plans",
    "comparatives", "present-perfect", "perfect-vs-past", "first-conditional",
    "modals", "passive", "phrasal-verbs", "inversion", "cleft-sentences"
  ];
  var listeners = [];
  var memory = null;
  var available = probe();
  var loadError = "";
  var saveError = "";
  var saveErrorShown = false;
  var restoring = false;

  function probe() {
    try {
      var k = "__versta_probe__";
      window.localStorage.setItem(k, "1");
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }

  function isoNow() { return new Date().toISOString(); }

  function blank() {
    return {
      v: VERSION,
      createdAt: isoNow(),
      profile: { name: "", level: "a1", maxLevel: "a1", onboarded: false, placement: null },
      settings: { goal: 20, sound: true, motion: "system", theme: "system", grade: null },
      xp: 0,
      totals: { answered: 0, correct: 0, resolved: 0 },
      skills: {
        grammar: { answered: 0, correct: 0 },
        vocabulary: { answered: 0, correct: 0 },
        listening: { answered: 0, correct: 0 },
        reading: { answered: 0, correct: 0 }
      },
      activity: {},
      lessons: {},
      checkpoints: {},
      readings: {},
      exercises: {},
      mistakes: {},
      srs: {},
      pending: [],
      customWords: [],
      mastery: {},
      planner: null,
      contentRevision: 0,
      achievements: {},
      history: [],
      lastLessonId: null,
      match: { best: null, date: null }
    };
  }

  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function num(x, def) { return typeof x === "number" && isFinite(x) ? x : def; }
  function str(x, def, max) {
    if (typeof x !== "string") return def;
    return max ? x.slice(0, max) : x;
  }
  function clampInt(x, min, max, def) {
    var n = Math.round(num(x, def));
    return Math.max(min, Math.min(max, n));
  }
  function latestKey(a, b) {
    if (!a) return b || null;
    if (!b) return a;
    return a > b ? a : b;
  }

  function sanitize(raw) {
    var b = blank();
    if (!isObj(raw)) return b;
    var s = b;

    if (isObj(raw.profile)) {
      s.profile.name = str(raw.profile.name, "", 40);
      s.profile.level = LEVELS.indexOf(raw.profile.level) >= 0 ? raw.profile.level : "a1";
      s.profile.maxLevel = LEVELS.indexOf(raw.profile.maxLevel) >= 0 ? raw.profile.maxLevel : s.profile.level;
      s.profile.onboarded = raw.profile.onboarded === true;
      if (isObj(raw.profile.placement)) {
        s.profile.placement = {
          level: LEVELS.indexOf(raw.profile.placement.level) >= 0 ? raw.profile.placement.level : null,
          score: clampInt(raw.profile.placement.score, 0, 100, 0),
          date: U.validKey(raw.profile.placement.date) ? raw.profile.placement.date : U.todayKey()
        };
      }
    }

    if (isObj(raw.settings)) {
      s.settings.goal = GOALS.indexOf(raw.settings.goal) >= 0 ? raw.settings.goal : 20;
      s.settings.sound = raw.settings.sound !== false;
      s.settings.motion = raw.settings.motion === "reduced" ? "reduced" : "system";
      s.settings.theme = ["light", "dark", "system"].indexOf(raw.settings.theme) >= 0 ? raw.settings.theme : "system";
      var g = parseInt(raw.settings.grade, 10);
      s.settings.grade = g >= 2 && g <= 11 ? g : null;
    }

    if (isObj(raw.match)) {
      s.match.best = typeof raw.match.best === "number" && raw.match.best > 0 ? Math.round(raw.match.best) : null;
      s.match.date = U.validKey(raw.match.date) ? raw.match.date : null;
    }

    s.xp = Math.max(0, Math.round(num(raw.xp, 0)));
    if (isObj(raw.totals)) {
      s.totals.answered = Math.max(0, Math.round(num(raw.totals.answered, 0)));
      s.totals.correct = Math.min(s.totals.answered, Math.max(0, Math.round(num(raw.totals.correct, 0))));
      s.totals.resolved = Math.max(0, Math.round(num(raw.totals.resolved, 0)));
    }
    if (isObj(raw.skills)) {
      ["grammar", "vocabulary", "listening", "reading"].forEach(function (skill) {
        if (isObj(raw.skills[skill])) {
          s.skills[skill].answered = Math.max(0, Math.round(num(raw.skills[skill].answered, 0)));
          s.skills[skill].correct = Math.min(s.skills[skill].answered, Math.max(0, Math.round(num(raw.skills[skill].correct, 0))));
        }
      });
    }

    if (isObj(raw.activity)) {
      Object.keys(raw.activity).forEach(function (day) {
        if (!U.validKey(day)) return;
        var a = raw.activity[day];
        if (!isObj(a)) return;
        s.activity[day] = {
          answered: Math.max(0, Math.round(num(a.answered, 0))),
          correct: Math.max(0, Math.round(num(a.correct, 0))),
          xp: Math.max(0, Math.round(num(a.xp, 0))),
          lessons: Math.max(0, Math.round(num(a.lessons, 0))),
          reviews: Math.max(0, Math.round(num(a.reviews, 0)))
        };
      });
    }

    if (isObj(raw.lessons)) {
      Object.keys(raw.lessons).forEach(function (id) {
        var l = raw.lessons[id];
        if (!isObj(l)) return;
        s.lessons[id] = {
          attempts: Math.max(0, Math.round(num(l.attempts, 0))),
          best: clampInt(l.best, 0, 100, 0),
          last: clampInt(l.last, 0, 100, 0),
          lastCorrect: Math.max(0, Math.round(num(l.lastCorrect, 0))),
          lastTotal: Math.max(0, Math.round(num(l.lastTotal, 0))),
          mastered: l.mastered === true,
          theorySeen: l.theorySeen === true,
          completedAt: U.validKey(l.completedAt) ? l.completedAt : null,
          lastDate: U.validKey(l.lastDate) ? l.lastDate : (U.validKey(l.completedAt) ? l.completedAt : null)
        };
      });
    }
    if (isObj(raw.checkpoints)) {
      Object.keys(raw.checkpoints).forEach(function (id) {
        var c = raw.checkpoints[id];
        if (!isObj(c)) return;
        s.checkpoints[id] = {
          attempts: Math.max(0, Math.round(num(c.attempts, 0))),
          best: clampInt(c.best, 0, 100, 0),
          last: clampInt(c.last, 0, 100, 0),
          mastered: c.mastered === true,
          completedAt: U.validKey(c.completedAt) ? c.completedAt : null
        };
      });
    }
    if (isObj(raw.readings)) {
      Object.keys(raw.readings).forEach(function (id) {
        var r = raw.readings[id];
        if (!isObj(r)) return;
        s.readings[id] = {
          attempts: Math.max(0, Math.round(num(r.attempts, 0))),
          best: clampInt(r.best, 0, 100, 0),
          last: clampInt(r.last, 0, 100, 0),
          mastered: r.mastered === true,
          completedAt: U.validKey(r.completedAt) ? r.completedAt : null
        };
      });
    }
    if (isObj(raw.exercises)) {
      Object.keys(raw.exercises).forEach(function (id) {
        var ex = raw.exercises[id];
        if (!isObj(ex)) return;
        s.exercises[id] = {
          seen: Math.max(0, Math.round(num(ex.seen, 0))),
          correct: Math.max(0, Math.round(num(ex.correct, 0))),
          everCorrect: ex.everCorrect === true,
          last: U.validKey(ex.last) ? ex.last : null,
          box: ex.box == null ? null : clampInt(ex.box, 0, MAX_BOX, 0),
          due: U.validKey(ex.due) ? ex.due : null
        };
      });
    }
    if (isObj(raw.mistakes)) {
      Object.keys(raw.mistakes).forEach(function (id) {
        var m = raw.mistakes[id];
        if (!isObj(m)) return;
        s.mistakes[id] = {
          count: Math.max(1, Math.round(num(m.count, 1))),
          last: U.validKey(m.last) ? m.last : U.todayKey(),
          given: str(m.given, "", 500)
        };
      });
    }
    if (isObj(raw.srs)) {
      Object.keys(raw.srs).forEach(function (id) {
        var w = raw.srs[id];
        if (!isObj(w)) return;
        var key = ALIASES[id] || id;
        var box = clampInt(w.box, 0, MAX_BOX, 0);
        var entry = {
          box: box,
          due: U.validKey(w.due) ? w.due : U.todayKey(),
          seen: Math.max(0, Math.round(num(w.seen, 0))),
          correct: Math.max(0, Math.round(num(w.correct, 0))),
          wrong: Math.max(0, Math.round(num(w.wrong, 0))),
          last: U.validKey(w.last) ? w.last : null,
          lastXpDay: U.validKey(w.lastXpDay) ? w.lastXpDay : null,
          produced: w.produced === true || (w.produced === undefined && box >= 3),
          introduced: w.introduced !== false,
          startedDay: U.validKey(w.startedDay) ? w.startedDay : null,
          advanceDay: U.validKey(w.advanceDay) ? w.advanceDay : null
        };
        var prev = s.srs[key];
        if (!prev) { s.srs[key] = entry; return; }
        prev.box = Math.max(prev.box, entry.box);
        prev.due = prev.due <= entry.due ? prev.due : entry.due;
        prev.seen += entry.seen;
        prev.correct += entry.correct;
        prev.wrong += entry.wrong;
        prev.produced = prev.produced || entry.produced;
        prev.introduced = prev.introduced || entry.introduced;
        prev.last = latestKey(prev.last, entry.last);
        prev.lastXpDay = latestKey(prev.lastXpDay, entry.lastXpDay);
        prev.startedDay = prev.startedDay || entry.startedDay;
        prev.advanceDay = latestKey(prev.advanceDay, entry.advanceDay);
      });
    }
    if (Array.isArray(raw.pending)) {
      var seenPending = {};
      raw.pending.forEach(function (id) {
        if (typeof id !== "string" || !id) return;
        var key = ALIASES[id] || id;
        if (seenPending[key] || s.srs[key]) return;
        seenPending[key] = true;
        s.pending.push(key);
      });
      if (s.pending.length > 400) s.pending = s.pending.slice(0, 400);
    }
    if (isObj(raw.achievements)) {
      Object.keys(raw.achievements).forEach(function (id) {
        if (U.validKey(raw.achievements[id])) s.achievements[id] = raw.achievements[id];
      });
    }
    if (Array.isArray(raw.customWords)) {
      s.customWords = raw.customWords.filter(isObj).slice(0, 300).map(function (w) {
        var id = str(w.id, "", 60);
        var word = str(w.word, "", 60).trim();
        if (!id || !word) return null;
        return {
          id: id, word: word, translation: str(w.translation, "", 120).trim(),
          transcription: str(w.transcription, "", 60),
          pos: "своё слово", category: "Мои слова", level: "a1", example: "", exampleRu: "", custom: true
        };
      }).filter(Boolean);
    }
    if (isObj(raw.mastery)) {
      Object.keys(raw.mastery).forEach(function (id) {
        var m = raw.mastery[id];
        if (!isObj(m)) return;
        s.mastery[id] = {
          first: Math.max(0, Math.round(num(m.first, 0))),
          weighted: Math.max(0, num(m.weighted, 0)),
          weightedCorrect: Math.max(0, num(m.weightedCorrect, 0)),
          hints: Math.max(0, Math.round(num(m.hints, 0))),
          types: isObj(m.types) ? m.types : {},
          assess: isObj(m.assess) ? {
            form: { first: Math.max(0, Math.round(num(m.assess.form && m.assess.form.first, 0))), correct: Math.max(0, Math.round(num(m.assess.form && m.assess.form.correct, 0))) },
            meaning: { first: Math.max(0, Math.round(num(m.assess.meaning && m.assess.meaning.first, 0))), correct: Math.max(0, Math.round(num(m.assess.meaning && m.assess.meaning.correct, 0))) },
            use: { first: Math.max(0, Math.round(num(m.assess.use && m.assess.use.first, 0))), correct: Math.max(0, Math.round(num(m.assess.use && m.assess.use.correct, 0))) }
          } : {
            form: { first: 0, correct: 0 },
            meaning: { first: 0, correct: 0 },
            use: { first: 0, correct: 0 }
          },
          prodAttempts: Math.max(0, Math.round(num(m.prodAttempts, 0))),
          prodCorrect: Math.max(0, Math.round(num(m.prodCorrect, 0))),
          days: Array.isArray(m.days) ? m.days.filter(U.validKey).slice(-30) : [],
          last5: Array.isArray(m.last5) ? m.last5.slice(-5).map(function (x) { return x === true; }) : [],
          recoverCorrect: Math.max(0, Math.round(num(m.recoverCorrect, 0))),
          demotedUntil: U.validKey(m.demotedUntil) ? m.demotedUntil : null,
          retention: isObj(m.retention) ? {
            due: U.validKey(m.retention.due) ? m.retention.due : null,
            percent: m.retention.percent == null ? null : clampInt(m.retention.percent, 0, 100, 0),
            at: U.validKey(m.retention.at) ? m.retention.at : null,
            directions: isObj(m.retention.directions) ? {
              form: m.retention.directions.form == null ? null : clampInt(m.retention.directions.form, 0, 100, 0),
              meaning: m.retention.directions.meaning == null ? null : clampInt(m.retention.directions.meaning, 0, 100, 0),
              use: m.retention.directions.use == null ? null : clampInt(m.retention.directions.use, 0, 100, 0)
            } : null
          } : null,
          prior: str(m.prior, "", 20) || null,
          lastAt: str(m.lastAt, "", 40) || null,
          state: ["not_started", "learning", "practicing", "consolidating", "mastered"].indexOf(m.state) >= 0 ? m.state : "not_started"
        };
      });
    }
    if (isObj(raw.prior)) {
      s.prior = {
        level: LEVELS.indexOf(raw.prior.level) >= 0 ? raw.prior.level : null,
        score: raw.prior.score == null ? null : clampInt(raw.prior.score, 0, 100, 0),
        date: U.validKey(raw.prior.date) ? raw.prior.date : null
      };
    }
    s.contentRevision = clampInt(raw.contentRevision, 0, CONTENT_REVISION, 0);
    if (isObj(raw.planner)) {
      s.planner = {
        date: U.validKey(raw.planner.date) ? raw.planner.date : null,
        minutes: clampInt(raw.planner.minutes, 5, 60, 10),
        spent: Math.max(0, Math.round(num(raw.planner.spent, 0))),
        deferredNewDays: Math.max(0, Math.round(num(raw.planner.deferredNewDays, 0))),
        why: str(raw.planner.why, "", 200),
        items: Array.isArray(raw.planner.items) ? raw.planner.items.filter(isObj).slice(0, 12) : []
      };
    }
    if (Array.isArray(raw.history)) {
      s.history = raw.history.slice(-60).filter(isObj).map(function (h) {
        return {
          type: ["lesson", "checkpoint", "reading", "review", "practice"].indexOf(h.type) >= 0 ? h.type : "lesson",
          id: str(h.id, "", 80),
          title: str(h.title, "", 140),
          percent: clampInt(h.percent, 0, 100, 0),
          date: U.validKey(h.date) ? h.date : U.todayKey(),
          xp: Math.max(0, Math.round(num(h.xp, 0)))
        };
      });
    }
    s.lastLessonId = typeof raw.lastLessonId === "string" ? raw.lastLessonId : null;
    return s;
  }

  function load() {
    if (!available) { memory = blank(); return; }
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) { memory = blank(); return; }
      var parsed = JSON.parse(raw);
      if (!isObj(parsed)) throw new Error("not an object");
      if (parsed.v !== VERSION) {
        try { window.localStorage.setItem("versta.v1.broken." + Date.now(), raw); } catch (e) {}
        loadError = "Файл прогресса имеет другую версию. Мы сохранили его копию и начали новый.";
        memory = blank();
        return;
      }
      memory = sanitize(parsed);
    } catch (e) {
      try { window.localStorage.setItem("versta.v1.broken." + Date.now(), window.localStorage.getItem(KEY) || ""); } catch (err) {}
      loadError = "Не удалось прочитать сохранённый прогресс. Повреждённая копия сохранена отдельно.";
      memory = blank();
    }
  }

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](memory); } catch (e) { if (window.console) console.error(e); }
    }
  }

  function save() {
    if (!available) { saveError = "Браузер не разрешает сохранять данные. Прогресс живёт только до закрытия вкладки."; emit(); return false; }
    try {
      window.localStorage.setItem(KEY, JSON.stringify(memory));
      saveError = "";
      emit();
      return true;
    } catch (e) {
      saveError = "Не удалось сохранить прогресс: закончилось место в браузере.";
      if (!saveErrorShown && V.ui && V.ui.toast) {
        saveErrorShown = true;
        V.ui.toast(saveError, "error", 6000);
      }
      emit();
      return false;
    }
  }

  function get() { return memory; }

  function mutate(fn) {
    var result = fn(memory);
    save();
    return result;
  }

  function onChange(fn) {
    listeners.push(fn);
    return function () {
      var i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  function ensureActivity(day) {
    var key = day || U.todayKey();
    if (!memory.activity[key]) memory.activity[key] = { answered: 0, correct: 0, xp: 0, lessons: 0, reviews: 0 };
    return memory.activity[key];
  }

  function levelInfo() {
    var level = 1 + Math.floor(memory.xp / 200);
    var inLevel = memory.xp % 200;
    return { level: level, xp: memory.xp, inLevel: inLevel, need: 200, percent: Math.round(inLevel / 2) };
  }

  function awardXp(amount) {
    if (!amount || amount < 0) return { leveledUp: false };
    var before = levelInfo().level;
    memory.xp += Math.round(amount);
    ensureActivity().xp += Math.round(amount);
    var after = levelInfo().level;
    return { leveledUp: after > before, level: after };
  }

  function touchAnswer(correct) {
    var a = ensureActivity();
    a.answered += 1;
    if (correct) a.correct += 1;
    memory.totals.answered += 1;
    if (correct) memory.totals.correct += 1;
  }

  function touchSkill(skill, correct) {
    if (!memory.skills[skill]) memory.skills[skill] = { answered: 0, correct: 0 };
    memory.skills[skill].answered += 1;
    if (correct) memory.skills[skill].correct += 1;
  }

  /* ---------- ответы ---------- */
  function recordAnswer(params) {
    var id = params.exerciseId;
    var skill = params.skill || "grammar";
    var correct = params.correct === true;
    if (!id) return { xp: 0 };

    var ex = memory.exercises[id];
    if (!ex) {
      ex = { seen: 0, correct: 0, everCorrect: false, last: null, box: null, due: null };
      memory.exercises[id] = ex;
    }
    var firstEverCorrect = correct && !ex.everCorrect;
    ex.seen += 1;
    ex.last = U.todayKey();
    if (correct) ex.correct += 1;
    if (correct) ex.everCorrect = true;

    var today = U.todayKey();
    var box = typeof ex.box === "number" ? ex.box : 0;
    if (correct) box = Math.min(box + 1, MAX_BOX);
    else box = 0;
    ex.box = box;
    ex.due = U.addDaysKey(today, correct ? INTERVALS[box] : 1);

    touchAnswer(correct);
    touchSkill(skill, correct);

    var xp = correct ? (firstEverCorrect ? 10 : 2) : 0;
    var xpResult = awardXp(xp);
    save();
    return { xp: xp, leveledUp: xpResult.leveledUp, level: xpResult.level };
  }

  function recordReview(wordId, correct, opts) {
    var item = memory.srs[wordId];
    if (!item) return { xp: 0, skipped: true };
    var today = U.todayKey();
    var tomorrow = U.addDaysKey(today, 1);
    var mode = opts && opts.mode ? String(opts.mode) : "";
    item.seen += 1;
    item.last = today;
    var changed = false;

    if (correct) {
      item.correct += 1;
      /* Продвижение по коробкам — не чаще одного раза в день. */
      if (item.advanceDay !== today) {
        item.advanceDay = today;
        item.box = Math.min(item.box + 1, MAX_BOX);
        item.due = U.addDaysKey(today, INTERVALS[item.box]);
        if (item.box === 0) item.due = tomorrow;
        changed = true;
      }
      /* Воспроизведение подтверждается только самостоятельным вводом: type или gap. */
      if (mode === "type" || mode === "gap") {
        item.produced = true;
      }
    } else {
      item.wrong += 1;
      /* Ошибка сбрасывает слово, даже если сегодня оно уже продвинулось.
         Повторные ошибки того же дня не сбрасывают его снова (идемпотентно). */
      var needsReset = item.box !== 0 || item.produced === true || item.due !== tomorrow;
      if (needsReset) {
        item.box = 0;
        item.produced = false;
        item.due = tomorrow;
        item.advanceDay = today;
        changed = true;
      }
    }

    var canXp = correct && item.lastXpDay !== today;
    if (canXp) item.lastXpDay = today;

    touchAnswer(correct);
    touchSkill("vocabulary", correct);
    ensureActivity().reviews += 1;

    var xp = canXp ? 4 : 0;
    var res = awardXp(xp);
    save();
    return { xp: xp, box: item.box, due: item.due, advanced: changed, leveledUp: res.leveledUp, level: res.level };
  }

  function addMistake(exerciseId, given) {
    var item = memory.mistakes[exerciseId];
    if (!item) {
      memory.mistakes[exerciseId] = { count: 1, last: U.todayKey(), given: String(given || "").slice(0, 500) };
    } else {
      item.count += 1;
      item.last = U.todayKey();
      item.given = String(given || "").slice(0, 500);
    }
    var keys = Object.keys(memory.mistakes);
    if (keys.length > 120) {
      keys.sort(function (a, b) { return memory.mistakes[a].last < memory.mistakes[b].last ? -1 : 1; });
      keys.slice(0, keys.length - 120).forEach(function (k) { delete memory.mistakes[k]; });
    }
    save();
  }

  function resolveMistake(exerciseId) {
    if (memory.mistakes[exerciseId]) {
      delete memory.mistakes[exerciseId];
      memory.totals.resolved = (memory.totals.resolved || 0) + 1;
      save();
    }
  }

  /* ---------- уроки ---------- */
  function lessonState(id) {
    return memory.lessons[id] || null;
  }

  function isLessonComplete(id) {
    var s = memory.lessons[id];
    return !!(s && s.mastered);
  }

  function completeLesson(id, result) {
    var lesson = V.course.lessonById(id);
    if (!lesson) return null;
    var s = memory.lessons[id] || { attempts: 0, best: 0, last: 0, lastCorrect: 0, lastTotal: 0, mastered: false, theorySeen: false, completedAt: null, lastDate: null };
    var firstMastery = !s.mastered && result.percent >= 70;
    s.attempts += 1;
    s.best = Math.max(s.best, result.percent);
    s.last = result.percent;
    s.lastCorrect = result.correct;
    s.lastTotal = result.total;
    s.lastDate = U.todayKey();
    if (firstMastery) {
      s.mastered = true;
      s.completedAt = U.todayKey();
    }
    memory.lessons[id] = s;
    memory.lastLessonId = id;
    ensureActivity().lessons += 1;

    var newWords = addWords(lesson.vocab || []);
    var bonus = result.percent >= 70 ? (firstMastery ? 15 : 5) : 0;
    var xpResult = awardXp(bonus);

    memory.history.push({
      type: "lesson", id: id, title: lesson.title,
      percent: result.percent, date: U.todayKey(), xp: bonus
    });
    trimHistory();

    save();
    return { firstMastery: firstMastery, newWords: newWords, bonus: bonus, leveledUp: xpResult.leveledUp, level: xpResult.level };
  }

  function completeCheckpoint(id, result) {
    var mod = V.course.moduleById(id);
    if (!mod || mod.type !== "checkpoint") return null;
    var s = memory.checkpoints[id] || { attempts: 0, best: 0, last: 0, mastered: false, completedAt: null };
    var firstMastery = !s.mastered && result.percent >= 70;
    s.attempts += 1;
    s.best = Math.max(s.best, result.percent);
    s.last = result.percent;
    if (firstMastery) {
      s.mastered = true;
      s.completedAt = U.todayKey();
      var levelIdx = levelIndex(mod.level);
      if (levelIdx >= 0 && levelIdx < LEVELS.length - 1) {
        memory.profile.level = LEVELS[levelIdx + 1];
      }
    }
    memory.checkpoints[id] = s;
    ensureActivity().lessons += 1;

    var bonus = result.percent >= 70 ? (firstMastery ? 25 : 8) : 0;
    var xpResult = awardXp(bonus);
    memory.history.push({
      type: "checkpoint", id: id, title: "Проверка: " + (V.course.levelLabel(V.course.levelById(mod.level)) || ""),
      percent: result.percent, date: U.todayKey(), xp: bonus
    });
    trimHistory();
    save();
    return { firstMastery: firstMastery, bonus: bonus, leveledUp: xpResult.leveledUp, level: xpResult.level };
  }

  function completeReading(id, result) {
    var text = V.course.readingById(id);
    if (!text) return null;
    var s = memory.readings[id] || { attempts: 0, best: 0, last: 0, mastered: false, completedAt: null };
    var firstMastery = !s.mastered && result.percent >= 70;
    s.attempts += 1;
    s.best = Math.max(s.best, result.percent);
    s.last = result.percent;
    if (firstMastery) { s.mastered = true; s.completedAt = U.todayKey(); }
    memory.readings[id] = s;
    var bonus = result.percent >= 70 ? (firstMastery ? 15 : 5) : 0;
    var xpResult = awardXp(bonus);
    memory.history.push({
      type: "reading", id: id, title: text.title,
      percent: result.percent, date: U.todayKey(), xp: bonus
    });
    trimHistory();
    save();
    return { firstMastery: firstMastery, bonus: bonus, leveledUp: xpResult.leveledUp, level: xpResult.level };
  }

  function trimHistory() {
    if (memory.history.length > 60) memory.history = memory.history.slice(-60);
  }

  function logReview(percent, correct, total, xp) {
    memory.history.push({
      type: "review", id: "review", title: "Повторение слов",
      percent: percent, date: U.todayKey(), xp: xp || 0
    });
    trimHistory();
    save();
  }

  function logPractice(percent, xp, title) {
    memory.history.push({
      type: "practice", id: "practice", title: title || "Смешанная тренировка",
      percent: percent, date: U.todayKey(), xp: xp || 0
    });
    trimHistory();
    save();
  }

  function markTheorySeen(id) {
    var s = memory.lessons[id];
    if (!s) s = memory.lessons[id] = { attempts: 0, best: 0, last: 0, lastCorrect: 0, lastTotal: 0, mastered: false, theorySeen: false, completedAt: null, lastDate: null };
    if (!s.theorySeen) { s.theorySeen = true; save(); }
  }

  /* ---------- доступ ---------- */
  function levelIndex(id) { return LEVELS.indexOf(id); }

  function checkpointOfLevel(levelId) {
    for (var i = 0; i < V.course.modules.length; i++) {
      var m = V.course.modules[i];
      if (m.type === "checkpoint" && m.level === levelId) return m;
    }
    return null;
  }

  function checkpointPassed(levelId) {
    var cp = checkpointOfLevel(levelId);
    return !!(cp && memory.checkpoints[cp.id] && memory.checkpoints[cp.id].mastered);
  }

  function isLevelOpen(levelId) {
    return LEVELS.indexOf(levelId) >= 0;
  }

  function isModuleOpen(mod) {
    if (!mod) return false;
    if (mod.type === "checkpoint") {
      return isLevelOpen(mod.level) && levelLessonsComplete(mod.level);
    }
    return isLevelOpen(mod.level);
  }

  function isLessonUnlocked(lessonId) {
    return !!V.course.lessonById(lessonId);
  }

  function levelLessonsComplete(levelId) {
    var list = V.course.allLessonsOfLevel(levelId);
    return list.length > 0 && list.every(function (l) { return isLessonComplete(l.id); });
  }

  function lessonStatus(lessonId) {
    if (isLessonComplete(lessonId)) return "done";
    if (!isLessonUnlocked(lessonId)) return "locked";
    var next = nextStep();
    if (next && next.kind === "lesson" && next.lesson.id === lessonId) return "current";
    return "available";
  }

  function checkpointStatus(mod) {
    var s = memory.checkpoints[mod.id];
    if (s && s.mastered) return "done";
    if (!isModuleOpen(mod)) return "locked";
    var next = nextStep();
    if (next && next.kind === "checkpoint" && next.module.id === mod.id) return "current";
    return "available";
  }

  function levelProgress(levelId) {
    var list = V.course.allLessonsOfLevel(levelId);
    var done = list.filter(function (l) { return isLessonComplete(l.id); }).length;
    return { done: done, total: list.length, percent: list.length ? Math.round(done / list.length * 100) : 0, checkpoint: checkpointPassed(levelId) };
  }

  function courseProgress() {
    var all = V.course.lessons;
    var done = all.filter(function (l) { return isLessonComplete(l.id); }).length;
    return { done: done, total: all.length, percent: all.length ? Math.round(done / all.length * 100) : 0 };
  }

  function nextInLevel(levelId) {
    var mods = V.course.modulesOfLevel(levelId);
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].type === "checkpoint") continue;
      var list = V.course.lessonsOfModule(mods[i].id);
      for (var j = 0; j < list.length; j++) {
        if (!isLessonComplete(list[j].id) && isLessonUnlocked(list[j].id)) {
          return { kind: "lesson", lesson: list[j], module: mods[i], levelId: levelId };
        }
      }
    }
    var cp = checkpointOfLevel(levelId);
    if (cp && !checkpointPassed(levelId) && isModuleOpen(cp)) {
      return { kind: "checkpoint", module: cp, levelId: levelId };
    }
    return null;
  }

  function nextStep() {
    if (!memory.profile.onboarded) return { kind: "onboarding" };
    var current = memory.profile.level;
    var direct = nextInLevel(current);
    if (direct) return direct;
    var idx = levelIndex(current);
    if (idx >= 0 && idx < LEVELS.length - 1) {
      var nextLevel = LEVELS[idx + 1];
      if (isLevelOpen(nextLevel)) {
        var inNext = nextInLevel(nextLevel);
        if (inNext) return inNext;
      }
    }
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i] === current) continue;
      var step = nextInLevel(LEVELS[i]);
      if (step) return step;
    }
    return { kind: "review" };
  }

  function currentLevel() {
    var step = nextStep();
    if (step && step.levelId) return step.levelId;
    if (step && step.kind === "review") return "c2";
    return memory.profile.level;
  }

  /* ---------- SRS ---------- */
  function matchBest() { return memory.match && memory.match.best ? memory.match.best : null; }
  function setMatchBest(seconds) {
    if (!memory.match) memory.match = { best: null, date: null };
    var s = Math.max(1, Math.round(seconds));
    if (!memory.match.best || s < memory.match.best) {
      memory.match.best = s;
      memory.match.date = U.todayKey();
      save();
      return { best: true, seconds: s };
    }
    return { best: false, seconds: memory.match.best };
  }

  /* Единый вход в изучение: слово попадает в очередь pending (идемпотентно).
     Уже изучаемые слова (srs) и повторно добавленные не меняются. */
  function addWords(ids) {
    var added = 0;
    (ids || []).forEach(function (id) {
      if (!V.course.vocabById(id)) return;
      if (memory.srs[id]) return;
      if (memory.pending.indexOf(id) >= 0) return;
      memory.pending.push(id);
      added += 1;
    });
    if (added) save();
    return added;
  }

  function pendingIds() {
    var out = [];
    (memory.pending || []).forEach(function (id) {
      if (memory.srs[id]) return;
      if (out.indexOf(id) >= 0) return;
      if (!V.course.vocabById(id)) return;
      out.push(id);
    });
    return out;
  }

  function newStartedToday() {
    var today = U.todayKey();
    return Object.keys(memory.srs).filter(function (id) {
      return memory.srs[id].startedDay === today;
    }).length;
  }

  function newLimitRemaining() {
    return Math.max(0, NEW_WORDS_PER_DAY - newStartedToday());
  }

  /* Приоритет новых слов: текущий урок и его модуль → слова текущего уровня
     (сначала из очереди) → остальные слова из очереди. */
  function pickNewWords(limit) {
    var remaining = newLimitRemaining();
    var lim = typeof limit === "number" ? Math.min(limit, remaining) : remaining;
    if (lim <= 0) return [];
    var pending = pendingIds();
    var ordered = [], seen = {};
    function push(id) {
      if (!id || seen[id] || memory.srs[id]) return;
      if (!V.course.vocabById(id)) return;
      seen[id] = true;
      ordered.push(id);
    }
    var lesson = memory.lastLessonId ? V.course.lessonById(memory.lastLessonId) : null;
    if (lesson) {
      (lesson.vocab || []).forEach(push);
      if (lesson.module && V.course.lessonsOfModule) {
        V.course.lessonsOfModule(lesson.module).forEach(function (l) {
          (l.vocab || []).forEach(push);
        });
      }
    }
    var levelId = (memory.profile && memory.profile.level) || (lesson && lesson.level) || "a1";
    pending.forEach(function (id) {
      var w = V.course.vocabById(id);
      if (w && w.level === levelId) push(id);
    });
    V.course.vocabulary.forEach(function (w) {
      if (w.level === levelId) push(w.id);
    });
    pending.forEach(push);
    return ordered.slice(0, lim);
  }

  /* Начало изучения: переводит слово из очереди в SRS (box 0) в пределах дневного лимита. */
  function promoteWords(ids) {
    var today = U.todayKey();
    var left = newLimitRemaining();
    var out = [];
    (ids || []).forEach(function (id) {
      if (left <= 0) return;
      if (!id || out.indexOf(id) >= 0) return;
      if (memory.srs[id]) return;
      if (!V.course.vocabById(id)) return;
      var idx = memory.pending.indexOf(id);
      if (idx >= 0) memory.pending.splice(idx, 1);
      memory.srs[id] = {
        box: 0, due: today, seen: 0, correct: 0, wrong: 0,
        last: null, lastXpDay: null,
        produced: false, introduced: false, startedDay: today, advanceDay: null
      };
      out.push(id);
      left -= 1;
    });
    if (out.length) save();
    return out;
  }

  function markIntroduced(wordId) {
    var item = memory.srs[wordId];
    if (!item || item.introduced) return false;
    item.introduced = true;
    save();
    return true;
  }

  /* ---------- свои слова ---------- */
  var customSeq = 1;

  function customId() {
    var id = "user-" + customSeq;
    customSeq += 1;
    return id;
  }

  function registerCustomOnCourse() {
    if (!V.course || !V.course.registerCustomWord) return;
    (memory.customWords || []).forEach(function (w) {
      V.course.registerCustomWord(w);
    });
    return memory.customWords.length;
  }

  function customWords() {
    return (memory.customWords || []).map(function (w) { return V.course.vocabById(w.id); }).filter(Boolean);
  }

  function addCustomWord(word, translation) {
    var w = { id: customId(), word: String(word || "").trim(), translation: String(translation || "").trim() };
    if (!w.word) return null;
    if (!memory.customWords) memory.customWords = [];
    memory.customWords.push(w);
    registerCustomOnCourse();
    addWords([w.id]);
    return w.id;
  }

  function removeCustomWord(id) {
    memory.customWords = (memory.customWords || []).filter(function (w) { return w.id !== id; });
    delete memory.srs[id];
    memory.pending = (memory.pending || []).filter(function (x) { return x !== id; });
    save();
    if (V.course && V.course.unregisterCustomWord) V.course.unregisterCustomWord(id);
    return true;
  }

  function srsCount() { return Object.keys(memory.srs).length; }
  function srsKnown() {
    return Object.keys(memory.srs).filter(function (id) {
      var w = memory.srs[id];
      return w.box >= 3 && w.produced === true;
    }).length;
  }
  function dueWords() {
    var today = U.todayKey();
    return Object.keys(memory.srs).filter(function (id) { return memory.srs[id].due <= today; });
  }
  function dueExercises() {
    var today = U.todayKey();
    return Object.keys(memory.exercises).filter(function (id) {
      var ex = memory.exercises[id];
      return ex && ex.due && ex.due <= today && !!V.course.exerciseById(id);
    }).sort(function (a, b) { return memory.exercises[a].due < memory.exercises[b].due ? -1 : 1; });
  }
  function grammarDueCount() { return dueExercises().length; }
  function dueCount() { return dueWords().length; }
  function newWordsCount() {
    return V.course.vocabulary.filter(function (w) { return !memory.srs[w.id]; }).length;
  }
  function srsBoxCounts() {
    var counts = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(memory.srs).forEach(function (id) { counts[memory.srs[id].box] += 1; });
    return counts;
  }

  /* ---------- статистика ---------- */
  function streak() {
    var days = Object.keys(memory.activity).filter(function (k) { return memory.activity[k].answered > 0; }).sort();
    if (!days.length) return { current: 0, best: 0, total: days.length };
    var set = {};
    days.forEach(function (d) { set[d] = true; });
    var cursor = U.todayKey();
    if (!set[cursor]) cursor = U.addDaysKey(cursor, -1);
    var current = 0;
    while (set[cursor]) { current += 1; cursor = U.addDaysKey(cursor, -1); }
    var best = 0, run = 0, prev = null;
    days.forEach(function (d) {
      if (prev && U.dayDiff(prev, d) === 1) run += 1; else run = 1;
      if (run > best) best = run;
      prev = d;
    });
    return { current: current, best: best, total: days.length };
  }

  function todayActivity() {
    var a = memory.activity[U.todayKey()];
    return a || { answered: 0, correct: 0, xp: 0, lessons: 0, reviews: 0 };
  }

  function goalProgress() {
    var goal = memory.settings.goal || 20;
    var done = todayActivity().answered;
    return { done: done, goal: goal, percent: Math.min(100, Math.round(done / goal * 100)), met: done >= goal };
  }

  function accuracy() {
    return memory.totals.answered ? Math.round(memory.totals.correct / memory.totals.answered * 100) : 0;
  }

  function skillStats(skill) {
    var s = memory.skills[skill] || { answered: 0, correct: 0 };
    return { answered: s.answered, correct: s.correct, percent: s.answered ? Math.round(s.correct / s.answered * 100) : 0 };
  }

  function lastDays(n) {
    var out = [];
    var today = U.todayKey();
    for (var i = n - 1; i >= 0; i--) {
      var key = U.addDaysKey(today, -i);
      out.push({ key: key, weekday: U.weekday(key), date: U.formatDate(key), activity: memory.activity[key] || { answered: 0, correct: 0 } });
    }
    return out;
  }

  function weakLessons(limit) {
    var out = [];
    Object.keys(memory.lessons).forEach(function (id) {
      var s = memory.lessons[id];
      if (s.attempts > 0 && s.last < 70 && s.lastTotal >= 6) {
        var lesson = V.course.lessonById(id);
        if (lesson) out.push({ lesson: lesson, state: s });
      }
    });
    out.sort(function (a, b) { return a.state.last - b.state.last; });
    return out.slice(0, limit || 3);
  }

  function nextDueText() {
    var dates = Object.keys(memory.srs)
      .map(function (id) { return memory.srs[id].due; })
      .filter(function (d) { return U.validKey(d); })
      .sort();
    return dates.length ? dates[0] : "";
  }

  /* ---------- настройки и профиль ---------- */
  function setProfile(patch) {
    Object.keys(patch).forEach(function (k) {
      if (k === "name") memory.profile.name = String(patch.name || "").slice(0, 40);
      if (k === "level" && LEVELS.indexOf(patch.level) >= 0) {
        memory.profile.level = patch.level;
        if (levelIndex(patch.level) > levelIndex(memory.profile.maxLevel)) memory.profile.maxLevel = patch.level;
      }
      if (k === "onboarded") memory.profile.onboarded = patch.onboarded === true;
      if (k === "placement") memory.profile.placement = patch.placement;
    });
    save();
  }

  function setGoal(goal) {
    if (GOALS.indexOf(goal) >= 0) { memory.settings.goal = goal; save(); }
  }
  function setSound(on) { memory.settings.sound = !!on; save(); }
  function setMotion(mode) { memory.settings.motion = mode === "reduced" ? "reduced" : "system"; save(); }
  function setTheme(mode) { memory.settings.theme = ["light", "dark"].indexOf(mode) >= 0 ? mode : "system"; save(); }
  function setGrade(grade) {
    var g = parseInt(grade, 10);
    memory.settings.grade = g >= 2 && g <= 11 ? g : null;
    save();
  }

  function completeOnboarding(data) {
    if (data.name) memory.profile.name = String(data.name).slice(0, 40);
    if (LEVELS.indexOf(data.level) >= 0) {
      memory.profile.level = data.level;
      memory.profile.maxLevel = data.level;
    }
    if (GOALS.indexOf(data.goal) >= 0) memory.settings.goal = data.goal;
    memory.profile.onboarded = true;
    if (data.placement) memory.profile.placement = data.placement;
    save();
  }

  function savePlacement(result) {
    memory.profile.placement = {
      level: result.level,
      score: result.score,
      date: U.todayKey()
    };
    save();
  }

  function unlockAchievement(id) {
    if (memory.achievements[id]) return false;
    memory.achievements[id] = U.todayKey();
    save();
    return true;
  }

  /* ---------- данные ---------- */
  function exportData() {
    return JSON.stringify({
      app: "versta",
      version: VERSION,
      exportedAt: isoNow(),
      state: memory
    }, null, 2);
  }

  function importData(text) {
    if (String(text).length > 1500000) return { ok: false, reason: "Файл слишком большой." };
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return { ok: false, reason: "Не удалось прочитать JSON." }; }
    var raw = parsed && parsed.state ? parsed.state : parsed;
    if (!isObj(raw)) return { ok: false, reason: "Это не файл прогресса Версты." };
    if (raw.v !== VERSION) return { ok: false, reason: "Неизвестная версия файла прогресса." };
    try {
      if (available) window.localStorage.setItem(BACKUP_KEY, JSON.stringify(memory));
      memory = sanitize(raw);
      save();
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: "Не удалось применить файл." };
    }
  }

  function hasBackup() {
    try { return !!(available && window.localStorage.getItem(BACKUP_KEY)); } catch (e) { return false; }
  }

  function restoreBackup() {
    if (!available) return { ok: false, reason: "Хранилище недоступно." };
    try {
      var raw = window.localStorage.getItem(BACKUP_KEY);
      if (!raw) return { ok: false, reason: "Резервной копии нет." };
      var parsed = JSON.parse(raw);
      memory = sanitize(parsed);
      save();
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: "Резервная копия повреждена." };
    }
  }

  function resetAll() {
    try {
      if (available) window.localStorage.setItem(BACKUP_KEY, JSON.stringify(memory));
    } catch (e) {}
    memory = blank();
    if (available) {
      try { window.localStorage.removeItem(KEY); } catch (e) {}
    }
    save();
    return true;
  }

  function storageInfo() {
    var bytes = 0;
    try { bytes = new Blob([JSON.stringify(memory)]).size; } catch (e) { bytes = JSON.stringify(memory).length; }
    return {
      available: available,
      bytes: bytes,
      loadError: loadError,
      saveError: saveError,
      backup: hasBackup()
    };
  }

  function applyContentRevision() {
    if (memory.contentRevision >= CONTENT_REVISION) return false;
    REVISED_EXERCISES.forEach(function (id) {
      delete memory.exercises[id];
      delete memory.mistakes[id];
    });
    REVISED_NODES.forEach(function (id) { delete memory.mastery[id]; });
    memory.contentRevision = CONTENT_REVISION;
    save();
    return true;
  }

  load();
  applyContentRevision();
  (function () {
    var max = 0;
    (memory.customWords || []).forEach(function (w) {
      var m = /^user-(\d+)$/.exec(w.id || "");
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    customSeq = max + 1;
  })();
  registerCustomOnCourse();

  V.store = {
    KEY: KEY, VERSION: VERSION, LEVELS: LEVELS, GOALS: GOALS,
    get: get, save: save, mutate: mutate, onChange: onChange,
    recordAnswer: recordAnswer, recordReview: recordReview,
    addMistake: addMistake, resolveMistake: resolveMistake,
    completeLesson: completeLesson, completeCheckpoint: completeCheckpoint,
    completeReading: completeReading, markTheorySeen: markTheorySeen,
    logReview: logReview, logPractice: logPractice,
    lessonState: lessonState, isLessonComplete: isLessonComplete,
    isLevelOpen: isLevelOpen, isModuleOpen: isModuleOpen, isLessonUnlocked: isLessonUnlocked,
    lessonStatus: lessonStatus, checkpointStatus: checkpointStatus,
    levelProgress: levelProgress, courseProgress: courseProgress,
    checkpointPassed: checkpointPassed, checkpointOfLevel: checkpointOfLevel,
    nextStep: nextStep, currentLevel: currentLevel,
    addWords: addWords, pendingIds: pendingIds, pickNewWords: pickNewWords, promoteWords: promoteWords,
    markIntroduced: markIntroduced, newLimitRemaining: newLimitRemaining, newStartedToday: newStartedToday,
    NEW_WORDS_PER_DAY: NEW_WORDS_PER_DAY,
    dueWords: dueWords, dueCount: dueCount, srsCount: srsCount,
    customWords: customWords, addCustomWord: addCustomWord, removeCustomWord: removeCustomWord,
    dueExercises: dueExercises, grammarDueCount: grammarDueCount,
    srsKnown: srsKnown, newWordsCount: newWordsCount, srsBoxCounts: srsBoxCounts, matchBest: matchBest, setMatchBest: setMatchBest,
    streak: streak, todayActivity: todayActivity, goalProgress: goalProgress,
    accuracy: accuracy, skillStats: skillStats, lastDays: lastDays,
    weakLessons: weakLessons, nextDueText: nextDueText,
    levelInfo: levelInfo, awardXp: awardXp,
    setProfile: setProfile, setGoal: setGoal, setSound: setSound, setMotion: setMotion, setTheme: setTheme, setGrade: setGrade,
    completeOnboarding: completeOnboarding, savePlacement: savePlacement,
    unlockAchievement: unlockAchievement,
    exportData: exportData, importData: importData, restoreBackup: restoreBackup,
    hasBackup: hasBackup, resetAll: resetAll, storageInfo: storageInfo
  };
})();
