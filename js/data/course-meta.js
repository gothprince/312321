/* Верста — структура курса */
(function () {
  "use strict";
  var C = (window.VERSTA_COURSE = window.VERSTA_COURSE || {});

  C.levels = [
    {
      id: "a1", code: "A1", cefr: "Beginner", title: "Первые шаги", grade: "2–5",
      desc: "Простое настоящее, знакомство, дом и повседневные умения.",
      canDo: [
        "Представиться и рассказать о себе",
        "Задать простой вопрос и ответить на него",
        "Описать комнату и привычный день",
        "Сказать, что вы умеете делать"
      ]
    },
    {
      id: "a2", code: "A2", cefr: "Elementary", title: "Быт и прошлое", grade: "6–7",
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
      id: "b1", code: "B1", cefr: "Intermediate", title: "Свободнее", grade: "8–9",
      desc: "Точность времён, условия, обязанности и пассив.",
      canDo: [
        "Различать завершённое прошлое и результат",
        "Обсуждать условия и последствия",
        "Говорить об обязанностях и советах",
        "Понимать и строить пассивные конструкции"
      ]
    },
    {
      id: "b2", code: "B2", cefr: "Upper-Intermediate", title: "Уверенно и тонко", grade: "10–11",
      desc: "Косвенная речь, сложные условия, придаточные, герундий и модальность.",
      canDo: [
        "Передавать чужие слова точно",
        "Обсуждать нереальные условия",
        "Строить сложные придаточные",
        "Выбирать between gerund and infinitive",
        "Предполагать, что было в прошлом"
      ]
    },
    {
      id: "c1", code: "C1", cefr: "Advanced", title: "Свободно и точно", grade: "11+", gradeGroup: "c1-c2",
      desc: "Нарративные времена, инверсия, смешанные условия, эмфаза и смягчение.",
      canDo: [
        "Рассказывать о прошлом с точной последовательностью",
        "Делать акцент на важном с помощью инверсии",
        "Строить смешанные условные предложения",
        "Выделять мысль через cleft-конструкции",
        "Смягчать и уточнять высказывания"
      ]
    },
    {
      id: "c2", code: "C2", cefr: "Mastery", title: "Мастерство", grade: "11+", gradeGroup: "c1-c2",
      desc: "Сослагательное наклонение, эллипсис, идиомы, стиль и регистр.",
      canDo: [
        "Использовать сослагательное наклонение",
        "Сокращать предложения без потери смысла",
        "Применять фразовые глаголы в стиле",
        "Употреблять устойчивые сочетания и идиомы",
        "Менять регистр речи по ситуации"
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
    },
    {
      id: "b2-m1", level: "b2", type: "module", number: "08", title: "Тонкость",
      desc: "Косвенная речь и сложные условия."
    },
    {
      id: "b2-m2", level: "b2", type: "module", number: "09", title: "Стиль",
      desc: "Придаточные, герундий и модальность."
    },
    {
      id: "b2-check", level: "b2", type: "checkpoint", title: "Проверка B2",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["b2-m1", "b2-m2"]
    },
    {
      id: "c1-m1", level: "c1", type: "module", number: "10", title: "Нюансы",
      desc: "Нарративные времена, инверсия и смешанные условия."
    },
    {
      id: "c1-m2", level: "c1", type: "module", number: "11", title: "Речь и стиль",
      desc: "Cleft-конструкции, смягчение и уточнение."
    },
    {
      id: "c1-check", level: "c1", type: "checkpoint", title: "Проверка C1",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["c1-m1", "c1-m2"]
    },
    {
      id: "c2-m1", level: "c2", type: "module", number: "12", title: "Точность",
      desc: "Сослагательное наклонение, эллипсис и фразовые глаголы."
    },
    {
      id: "c2-m2", level: "c2", type: "module", number: "13", title: "Гибкость",
      desc: "Устойчивые сочетания, идиомы и регистр речи."
    },
    {
      id: "c2-check", level: "c2", type: "checkpoint", title: "Проверка C2",
      desc: "Десять заданий по всему уровню без подсказок.",
      sourceModules: ["c2-m1", "c2-m2"]
    }
  ];

  C.lessons = [];
  C.vocabulary = [];
  C.readings = [];
  C.placement = [];
  C.topics = [];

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
  C.levelLabel = function (level) { return level && level.grade ? level.grade : (level ? level.code : ""); };
  C.levelGroupLabel = function (level) {
    if (!level) return "";
    return level.gradeGroup === "c1-c2" ? "C1–C2" : level.code;
  };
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
  C.registerCustomWord = function (w) {
    ensure();
    if (!w || !w.id || !w.word) return;
    if (!vocabMap[w.id]) {
      var full = {
        id: w.id, word: w.word, translation: w.translation || "", transcription: w.transcription || "",
        pos: "своё слово", category: "Мои слова", level: "a1", example: "", exampleRu: "",
        custom: true, ru: w.ru || ""
      };
      C.vocabulary.push(full);
      vocabMap[w.id] = full;
    } else if (vocabMap[w.id]) {
      vocabMap[w.id].word = w.word;
      vocabMap[w.id].translation = w.translation || "";
    }
  };
  C.unregisterCustomWord = function (id) {
    ensure();
    var idx = C.vocabulary.indexOf(vocabMap[id]);
    if (idx >= 0) C.vocabulary.splice(idx, 1);
    delete vocabMap[id];
  };
  C.catalogue = function () { ensure(); return { lessons: lessonMap, exercises: exerciseMap, vocab: vocabMap }; };

  window.VERSTA_ADD_LESSONS = function (list) {
    C.lessons.push.apply(C.lessons, list);
    lessonMap = null;
  };
})();
