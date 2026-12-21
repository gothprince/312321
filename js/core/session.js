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

  function buildPractice(pool, meta) {
    return create("practice", "practice", "Смешанная тренировка", pool || [], meta || {});
  }

  function buildMix(reviewWords, exercises) {
    var review = buildReview(reviewWords || []);
    var exItems = (exercises || []).map(function (ex) {
      var item = clone(ex);
      item.check = false;
      return item;
    });
    var items = [];
    var wi = 0, ei = 0;
    while (wi < review.items.length || ei < exItems.length) {
      if (wi < review.items.length) items.push(review.items[wi++]);
      if (ei < exItems.length) items.push(exItems[ei++]);
    }
    return create("mix", "mix", "Пятиминутка", items, {});
  }

  function buildGrammarReview(exercises) {
    var items = (exercises || []).map(function (ex) {
      var item = clone(ex);
      item.check = false;
      item.hint = "";
      return item;
    });
    return create("grammar", "grammar", "Повторение грамматики", items, {});
  }

  function srsOf(wordId) {
    if (!V.store || !V.store.get) return null;
    var st = V.store.get();
    return st && st.srs ? st.srs[wordId] || null : null;
  }

  function exampleHasWord(word) {
    if (!word || !word.example || !word.word) return false;
    var re = new RegExp("\\b" + String(word.word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
    return re.test(word.example);
  }

  /* Последовательность по коробкам: 0–1 узнавание, 2–3 припоминание, 4–6 написание/контекст.
     Новое слово сначала знакомится (intro), затем сразу проверяется узнавание. */
  function reviewModeFor(word, state) {
    if (!state || !state.introduced) return "intro";
    var hasAudio = !!(V.audio && V.audio.has("word." + word.id));
    if (state.box <= 1) {
      if (state.box === 1 && hasAudio) return "listen";
      return "en-ru";
    }
    if (state.box <= 3) return "ru-en";
    return exampleHasWord(word) ? "gap" : "type";
  }

  function buildReview(words) {
    var items = [];
    (words || []).forEach(function (word) {
      if (!word) return;
      var state = srsOf(word.id);
      var mode = reviewModeFor(word, state);
      if (mode === "intro") {
        var intro = makeReviewItem(word, "intro");
        if (intro) items.push(intro);
        var check = makeReviewItem(word, "en-ru");
        if (check) items.push(check);
        return;
      }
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
      mode: mode,
      skill: "vocabulary",
      check: true,
      wordId: word.id,
      explain: "«" + word.word + "» — " + word.translation + ". " + word.example + " — " + word.exampleRu
    };
    var pool = V.course.vocabulary;

    if (mode === "intro") {
      return Object.assign(base, {
        type: "intro",
        check: false,
        prompt: word.word,
        intro: {
          word: word.word,
          transcription: word.transcription || "",
          translation: word.translation || "",
          pos: word.pos || "",
          note: word.note || "",
          example: word.example || "",
          exampleRu: word.exampleRu || "",
          audio: (V.audio && V.audio.has("word." + word.id)) ? "word." + word.id : ""
        }
      });
    }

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
      /* Синонимы с тем же переводом не должны попадать в неправильные варианты. */
      var ruPool = pool.filter(function (w) { return w.id !== word.id && w.translation !== word.translation; });
      return Object.assign(base, {
        type: "choice",
        prompt: "Как сказать «" + word.translation + "» по-английски?",
        options: allChoices(word.word, ruPool, "word", 4),
        answer: word.word,
        hint: "Первая буква: " + word.word.charAt(0).toUpperCase()
      });
    }
    if (mode === "listen") {
      if (!V.audio || !V.audio.has("word." + word.id)) return makeReviewItem(word, "en-ru");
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
    if (mode === "gap") {
      var re = new RegExp("\\b" + word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (!re.test(word.example)) return makeReviewItem(word, "type");
      return Object.assign(base, {
        type: "gap",
        prompt: word.example.replace(re, "___"),
        promptRu: word.exampleRu,
        answer: word.word,
        accept: word.accept || [],
        hint: "Перевод: " + word.translation,
        audioText: word.example
      });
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
    var all = V.course.placement || [];
    var ordered = [];
    ["a1", "a2", "b1", "b2", "c1", "c2"].forEach(function (level) {
      ordered = ordered.concat(all.filter(function (q) { return q.level === level; }).slice(0, 3));
    });
    var items = ordered.map(function (q) {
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
    item._seconds = item._shownAt ? Math.max(1, Math.round((Date.now() - item._shownAt) / 1000)) : null;

    var first = attemptNo === 1;
    if (first) {
      item._first = { ok: check.ok, almost: check.almost === true, given: item._given };
      session.results.push({
        exerciseId: item.id,
        wordId: item.wordId || null,
        ok: check.ok,
        given: item._given,
        usedHint: !!item._hintUsed,
        seconds: item._seconds,
        type: item.type,
        skill: item.skill,
        lessonId: session.kind === "lesson" ? session.id : null
      });
    } else if (check.ok) {
      item._resolved = true;
    }

    var isChoice = item.type === "choice" || (item.type === "listen" && item.mode !== "gap");
    var allowRetry = !check.ok && !check.almost && first && !item.check && !isChoice && !item._gaveUp && session.kind !== "placement";
    var reveal = check.ok || !allowRetry;

    return {
      ok: check.ok,
      almost: check.almost === true,
      first: first,
      attemptNo: attemptNo,
      allowRetry: allowRetry,
      reveal: reveal,
      expected: check.expected,
      given: item._given,
      hint: item.hint || "",
      explain: item.explain || "",
      hintUsed: !!item._hintUsed,
      seconds: item._seconds,
      type: item.type,
      skill: item.skill,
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

  function scorableTotal(session) {
    return (session.items || []).filter(function (it) { return it.type !== "intro"; }).length;
  }

  function percent(session) {
    var total = scorableTotal(session);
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
    buildPractice: buildPractice,
    buildMix: buildMix,
    buildGrammarReview: buildGrammarReview,
    buildReview: buildReview,
    buildPlacement: buildPlacement,
    current: current,
    submit: submit,
    advance: advance,
    correctCount: correctCount,
    scorableTotal: scorableTotal,
    percent: percent,
    wrongResults: wrongResults,
    save: save,
    load: load,
    clear: clear,
    clearKind: clearKind
  };
})();
