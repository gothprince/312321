/* Верста — структура курса */
(function () {
  "use strict";
  var C = (window.VERSTA_COURSE = window.VERSTA_COURSE || {});

  C.levels = [
    {
      id: "a1", code: "A1", cefr: "Beginner", title: "Первые шаги",
      desc: "Простое настоящее, знакомство, дом и повседневные умения.",
      canDo: [
        "Представиться и рассказать о себе",
        "Задать простой вопрос и ответить на него",
        "Описать комнату и привычный день",
        "Сказать, что вы умеете делать"
      ]
    },
    {
      id: "a2", code: "A2", cefr: "Elementary", title: "Быт и прошлое",
      desc: "Прошлое, планы, сравнения и первый опыт.",
      canDo: [
        "Рассказать, что было вчера",
        "Описать действие в прошлом",
        "Поговорить о планах и обещаниях",
        "Сравнить людей и предметы",
        "Рассказать об опыте"
      ]
    },
    {
      id: "b1", code: "B1", cefr: "Intermediate", title: "Свободнее",
      desc: "Точность времён, условия, обязанности и пассив.",
      canDo: [
        "Различать завершённое прошлое и результат",
        "Обсуждать условия и последствия",
        "Говорить об обязанностях и советах",
        "Понимать и строить пассивные конструкции"
      ]
    }
  ];

  C.modules = [
    {
      id: "a1-m1", level: "a1", type: "module", number: "01", title: "Первый контакт",
      desc: "To be, артикли и множественное число, Present Simple."
    },
    {
      id: "a1-m2", level: "a1", type: "module", number: "02", title: "Каждый день",
      desc: "Вопросы и отрицания, there is/are, can."
    },
    {
      id: "a1-check", level: "a1", type: "checkpoint", title: "Проверка A1",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["a1-m1", "a1-m2"]
    },
    {
      id: "a2-m1", level: "a2", type: "module", number: "03", title: "В прошлом",
      desc: "Past Simple и Past Continuous."
    },
    {
      id: "a2-m2", level: "a2", type: "module", number: "04", title: "Планы и сравнения",
      desc: "Going to, will и степени сравнения."
    },
    {
      id: "a2-m3", level: "a2", type: "module", number: "05", title: "Опыт",
      desc: "Present Perfect и слова-маркеры."
    },
    {
      id: "a2-check", level: "a2", type: "checkpoint", title: "Проверка A2",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["a2-m1", "a2-m2", "a2-m3"]
    },
    {
      id: "b1-m1", level: "b1", type: "module", number: "06", title: "Точность",
      desc: "Present Perfect против Past Simple и First Conditional."
    },
    {
      id: "b1-m2", level: "b1", type: "module", number: "07", title: "Уверенность",
      desc: "Модальные глаголы и пассивный залог."
    },
    {
      id: "b1-check", level: "b1", type: "checkpoint", title: "Проверка B1",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["b1-m1", "b1-m2"]
    }
  ];

  C.lessons = [];
  C.vocabulary = [];
  C.readings = [];
  C.placement = [];

  var lessonMap = null, moduleMap = null, levelMap = null, exerciseMap = null, vocabMap = null, readingMap = null;

  function buildMaps() {
    lessonMap = {}; moduleMap = {}; levelMap = {}; exerciseMap = {}; vocabMap = {}; readingMap = {};
    C.levels.forEach(function (l) { levelMap[l.id] = l; });
    C.modules.forEach(function (m) { moduleMap[m.id] = m; });
    C.lessons.forEach(function (l) { lessonMap[l.id] = l; (l.exercises || []).forEach(function (e) { exerciseMap[e.id] = e; }); });
    C.vocabulary.forEach(function (w) { vocabMap[w.id] = w; });
    C.readings.forEach(function (r) { readingMap[r.id] = r; });
  }
  function ensure() { if (!lessonMap) buildMaps(); }

  C.levelById = function (id) { ensure(); return levelMap[id] || null; };
  C.moduleById = function (id) { ensure(); return moduleMap[id] || null; };
  C.lessonById = function (id) { ensure(); return lessonMap[id] || null; };
  C.exerciseById = function (id) { ensure(); return exerciseMap[id] || null; };
  C.vocabById = function (id) { ensure(); return vocabMap[id] || null; };
  C.readingById = function (id) { ensure(); return readingMap[id] || null; };
  C.levelIndex = function (id) { return C.levels.map(function (l) { return l.id; }).indexOf(id); };
  C.modulesOfLevel = function (levelId) { return C.modules.filter(function (m) { return m.level === levelId; }); };
  C.lessonsOfModule = function (moduleId) {
    return C.lessons.filter(function (l) { return l.module === moduleId; });
  };
  C.allLessonsOfLevel = function (levelId) {
    return C.lessons.filter(function (l) { return l.level === levelId; });
  };
  C.checkpointOfLevel = function (levelId) {
    return C.modules.filter(function (m) { return m.type === "checkpoint" && m.level === levelId; })[0] || null;
  };
  C.nextLesson = function (lessonId) {
    var i = C.lessons.map(function (l) { return l.id; }).indexOf(lessonId);
    return i >= 0 && i < C.lessons.length - 1 ? C.lessons[i + 1] : null;
  };
  C.prevLesson = function (lessonId) {
    var i = C.lessons.map(function (l) { return l.id; }).indexOf(lessonId);
    return i > 0 ? C.lessons[i - 1] : null;
  };
  C.lessonNumber = function (lessonId) {
    return C.lessons.map(function (l) { return l.id; }).indexOf(lessonId) + 1;
  };
  C.vocabForLesson = function (lesson) {
    return (lesson.vocab || []).map(function (id) { return C.vocabById(id); }).filter(Boolean);
  };
  C.catalogue = function () { ensure(); return { lessons: lessonMap, exercises: exerciseMap, vocab: vocabMap }; };

  window.VERSTA_ADD_LESSONS = function (list) {
    C.lessons.push.apply(C.lessons, list);
    lessonMap = null;
  };
})();
