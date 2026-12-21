/* Верста — достижения, привязанные к реальным действиям */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var syncing = false;

  function masteredLessons(state) {
    return Object.keys(state.lessons).filter(function (id) { return state.lessons[id].mastered; }).length;
  }
  function masteredReadings(state) {
    return Object.keys(state.readings).filter(function (id) { return state.readings[id].mastered; }).length;
  }
  function totalReviews(state) {
    var sum = 0;
    Object.keys(state.activity).forEach(function (d) { sum += state.activity[d].reviews || 0; });
    return sum;
  }
  function perfectLessons(state) {
    return Object.keys(state.lessons).filter(function (id) { return state.lessons[id].best >= 100; }).length;
  }
  function bestStreak(state) {
    var days = Object.keys(state.activity).filter(function (k) { return state.activity[k].answered > 0; }).sort();
    var best = 0, run = 0, prev = null;
    days.forEach(function (d) {
      if (prev && V.util.dayDiff(prev, d) === 1) run += 1; else run = 1;
      if (run > best) best = run;
      prev = d;
    });
    return currentStreak(state) > best ? currentStreak(state) : best;
  }
  function currentStreak(state) {
    var set = {};
    Object.keys(state.activity).forEach(function (k) { if (state.activity[k].answered > 0) set[k] = true; });
    var cursor = V.util.todayKey();
    if (!set[cursor]) cursor = V.util.addDaysKey(cursor, -1);
    var n = 0;
    while (set[cursor]) { n += 1; cursor = V.util.addDaysKey(cursor, -1); }
    return n;
  }

  var DEFS = [
    {
      id: "first-step", title: "Первый шаг", icon: "flag", tier: "Старт",
      desc: "Завершите первый урок не ниже чем на 70%.",
      target: 1, value: function (s) { return masteredLessons(s); },
      progress: function (v) { return v ? "Урок завершён" : "Пройдите первый урок"; }
    },
    {
      id: "five-lessons", title: "Пять вёрст", icon: "map", tier: "Маршрут",
      desc: "Пройдите пять уроков курса.",
      target: 5, value: masteredLessons,
      progress: function (v) { return v + " из 5 уроков"; }
    },
    {
      id: "all-lessons", title: "Весь маршрут", icon: "medal", tier: "Маршрут",
      desc: "Завершите все 30 уроков: классы 2–5 и 11+.",
      target: 30, value: masteredLessons,
      progress: function (v) { return v + " из 30 уроков"; }
    },
    {
      id: "words-25", title: "Словарный запас", icon: "book", tier: "Слова",
      desc: "Добавьте 25 слов в интервальное повторение.",
      target: 25, value: function (s) { return Object.keys(s.srs).length; },
      progress: function (v) { return v + " из 25 слов"; }
    },
    {
      id: "words-60", title: "Лексикон", icon: "layers", tier: "Слова",
      desc: "Держите в повторении 60 слов.",
      target: 60, value: function (s) { return Object.keys(s.srs).length; },
      progress: function (v) { return v + " из 60 слов"; }
    },
    {
      id: "streak-3", title: "Три дня подряд", icon: "spark", tier: "Регулярность",
      desc: "Занимайтесь три дня без пропусков.",
      target: 3, value: bestStreak,
      progress: function (v) { return "Лучшая серия: " + v + " " + V.util.plural(v, "день", "дня", "дней"); }
    },
    {
      id: "streak-7", title: "Неделя без пропусков", icon: "spark", tier: "Регулярность",
      desc: "Занимайтесь семь дней подряд.",
      target: 7, value: bestStreak,
      progress: function (v) { return "Лучшая серия: " + v + " " + V.util.plural(v, "день", "дня", "дней"); }
    },
    {
      id: "perfect", title: "Без единой ошибки", icon: "check", tier: "Качество",
      desc: "Пройдите урок на 100%.",
      target: 1, value: perfectLessons,
      progress: function (v) { return v ? "Есть урок на 100%" : "Пока ни одного"; }
    },
    {
      id: "review-50", title: "Повторение — мать учения", icon: "repeat", tier: "Повторение",
      desc: "Ответьте на 50 заданий повторения.",
      target: 50, value: totalReviews,
      progress: function (v) { return v + " из 50 ответов"; }
    },
    {
      id: "correct-100", title: "Сто верных ответов", icon: "target", tier: "Качество",
      desc: "Дайте 100 правильных ответов за всё время.",
      target: 100, value: function (s) { return s.totals.correct; },
      progress: function (v) { return v + " из 100 ответов"; }
    },
    {
      id: "reader", title: "Читатель", icon: "read", tier: "Чтение",
      desc: "Пройдите три текста для чтения.",
      target: 3, value: masteredReadings,
      progress: function (v) { return v + " из 3 текстов"; }
    },
    {
      id: "mistakes-10", title: "Работа над ошибками", icon: "lightbulb", tier: "Качество",
      desc: "Разберите десять ошибок в режиме повторения.",
      target: 10, value: function (s) { return s.totals.resolved || 0; },
      progress: function (v) { return v + " из 10 ошибок"; }
    },
    {
      id: "a1-complete", title: "База A1", icon: "flag", tier: "Уровни",
      desc: "Пройдите проверку уровня A1.",
      target: 1, value: function () { return V.store.checkpointPassed("a1") ? 1 : 0; },
      progress: function (v) { return v ? "A1 пройден" : "Сначала завершите уроки A1"; }
    },
    {
      id: "b1-complete", title: "Финиш B1", icon: "medal", tier: "Уровни",
      desc: "Пройдите проверку уровня B1.",
      target: 1, value: function () { return V.store.checkpointPassed("b1") ? 1 : 0; },
      progress: function (v) { return v ? "B1 пройден" : "Открывается после A1 и A2"; }
    },
    {
      id: "b2-complete", title: "Финиш B2", icon: "medal", tier: "Уровни",
      desc: "Пройдите проверку уровня B2.",
      target: 1, value: function () { return V.store.checkpointPassed("b2") ? 1 : 0; },
      progress: function (v) { return v ? "B2 пройден" : "Открывается после B1"; }
    },
    {
      id: "c1-complete", title: "Финиш C1", icon: "medal", tier: "Уровни",
      desc: "Пройдите проверку уровня C1.",
      target: 1, value: function () { return V.store.checkpointPassed("c1") ? 1 : 0; },
      progress: function (v) { return v ? "C1 пройден" : "Открывается после B2"; }
    },
    {
      id: "c2-complete", title: "Финиш C2", icon: "medal", tier: "Уровни",
      desc: "Пройдите проверку уровня C2.",
      target: 1, value: function () { return V.store.checkpointPassed("c2") ? 1 : 0; },
      progress: function (v) { return v ? "C2 пройден" : "Открывается после C1"; }
    }
  ];

  function sync() {
    if (syncing) return [];
    syncing = true;
    var state = V.store.get();
    var fresh = [];
    DEFS.forEach(function (d) {
      if (state.achievements[d.id]) return;
      var v = 0;
      try { v = d.value(state); } catch (e) { v = 0; }
      if (v >= d.target) {
        if (V.store.unlockAchievement(d.id)) fresh.push(d);
      }
    });
    syncing = false;
    return fresh;
  }

  function list() {
    var state = V.store.get();
    return DEFS.map(function (d) {
      var value = 0;
      try { value = d.value(state); } catch (e) { value = 0; }
      return {
        id: d.id, title: d.title, desc: d.desc, icon: d.icon, tier: d.tier,
        target: d.target, value: value,
        done: !!state.achievements[d.id],
        date: state.achievements[d.id] || null,
        percent: Math.min(100, Math.round(value / d.target * 100)),
        progress: d.progress(Math.min(value, d.target))
      };
    });
  }

  function unlockedCount() {
    var state = V.store.get();
    return DEFS.filter(function (d) { return !!state.achievements[d.id]; }).length;
  }

  V.achievements = { sync: sync, list: list, unlockedCount: unlockedCount, total: DEFS.length };

  V.store.onChange(function () {
    if (syncing) return;
    setTimeout(function () { sync(); }, 0);
  });
})();
