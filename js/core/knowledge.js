/* Верста — карта знаний: узлы, зависимости, привязка материалов */
(function () {
  "use strict";
  var V = (window.V = window.V || {});

  /* Зависимости только там, где есть методическое основание.
     why — объяснение для интерфейса и для будущих правок. */
  var PREREQ = {
    "present-simple": [
      { id: "pronouns-to-be", weight: 1.0, why: "подлежащее выражается местоимением, порядок слов" }
    ],
    "questions-negatives": [
      { id: "present-simple", weight: 1.0, why: "do/does образуется от формы глагола" }
    ],
    "there-is-are": [
      { id: "articles-plural", weight: 0.8, why: "a/an и множественное число" },
      { id: "pronouns-to-be", weight: 0.8, why: "is/are — формы to be" }
    ],
    "past-simple": [
      { id: "present-simple", weight: 1.0, why: "форма глагола и порядок слов" },
      { id: "questions-negatives", weight: 0.9, why: "did в вопросах и отрицаниях" }
    ],
    "past-continuous": [
      { id: "past-simple", weight: 1.0, why: "фон и прерывающее событие" },
      { id: "pronouns-to-be", weight: 0.8, why: "was/were — формы to be" }
    ],
    "present-perfect": [
      { id: "past-simple", weight: 1.0, why: "V3 и неправильные глаголы" }
    ],
    "perfect-vs-past": [
      { id: "present-perfect", weight: 1.0, why: "выбор времени" },
      { id: "past-simple", weight: 1.0, why: "сравнение времён" }
    ],
    "first-conditional": [
      { id: "future-plans", weight: 0.9, why: "will в главной части" }
    ],
    "conditionals-2-3": [
      { id: "first-conditional", weight: 0.9, why: "система условных предложений" }
    ],
    "mixed-conditionals": [
      { id: "conditionals-2-3", weight: 1.0, why: "смешение времён" }
    ],
    "modals-deduction": [
      { id: "modals", weight: 1.0, why: "модальные глаголы" }
    ],
    "narrative-tenses": [
      { id: "past-simple", weight: 1.0, why: "события по порядку" },
      { id: "past-continuous", weight: 1.0, why: "фон рассказа" },
      { id: "present-perfect", weight: 0.9, why: "had + V3" }
    ]
  };

  var nodes = null;
  var nodeMap = null;
  var byLesson = null;
  var wordMap = null;
  var wordContexts = null;

  function build() {
    nodes = [];
    nodeMap = {};
    byLesson = {};
    wordMap = {};
    wordContexts = {};

    var topics = V.course.topics || [];
    topics.forEach(function (topic) {
      var lesson = V.course.lessonById(topic.lessonId);
      var types = {};
      var skills = {};
      var assessTypes = {};
      var prod = 0;
      (lesson && lesson.exercises ? lesson.exercises : []).forEach(function (ex) {
        if (ex.type) types[ex.type] = (types[ex.type] || 0) + 1;
        if (ex.skill) skills[ex.skill] = true;
        if (ex.type === "translate" || ex.type === "build" || ex.type === "fix") prod += 1;
        if (ex.check && Array.isArray(ex.assesses)) {
          ex.assesses.forEach(function (a) { if (a) assessTypes[a] = true; });
        }
      });
      var node = {
        id: topic.id,
        title: topic.title,
        level: topic.level,
        lessonId: topic.lessonId,
        skills: Object.keys(skills),
        availableTypes: Object.keys(types),
        assessTypes: Object.keys(assessTypes),
        useRequired: !!assessTypes.use,
        productionAvailable: !!assessTypes.use,
        productionCount: prod,
        prerequisites: PREREQ[topic.id] || []
      };
      nodes.push(node);
      nodeMap[node.id] = node;
      byLesson[node.lessonId] = node;
    });

    /* Слова: сначала из уроков, остальные — навык vocabulary.
       Дубликатов между уроками сейчас нет; если появятся — первое вхождение. */
    (V.course.vocabulary || []).forEach(function (w) {
      wordContexts[w.id] = [];
      (V.course.lessons || []).forEach(function (l) {
        if ((l.vocab || []).indexOf(w.id) >= 0) wordContexts[w.id].push(l.id);
      });
      var first = wordContexts[w.id][0];
      wordMap[w.id] = first ? (byLesson[first] ? byLesson[first].id : "vocabulary") : "vocabulary";
    });
  }

  function ensure() { if (!nodeMap) build(); }
  function all() { ensure(); return nodes; }
  function nodeById(id) { ensure(); return nodeMap[id] || null; }
  function nodeForLesson(lessonId) { ensure(); return byLesson[lessonId] || null; }

  function nodeForExercise(id) {
    ensure();
    if (!id) return null;
    if (/^r\d+-q\d+$/.test(id)) return "reading";
    var mark = id.indexOf("-e");
    if (mark < 0) return null;
    var node = byLesson[id.slice(0, mark)];
    return node ? node.id : null;
  }

  function nodeForWord(wordId) {
    ensure();
    if (!wordId) return null;
    if (wordMap[wordId]) return wordMap[wordId];
    if (String(wordId).indexOf("user-") === 0) return "vocabulary";
    return "vocabulary";
  }

  function getState(id) {
    return V.mastery && V.mastery.getState ? V.mastery.getState(id) : "not_started";
  }

  function getGaps() {
    ensure();
    var out = [];
    nodes.forEach(function (node) {
      if (getState(node.id) === "not_started") return;
      node.prerequisites.forEach(function (p) {
        var st = getState(p.id);
        if (st === "not_started" || st === "learning") {
          out.push({ nodeId: node.id, missingId: p.id, state: st, weight: p.weight, why: p.why });
        }
      });
    });
    return out;
  }

  function getDependents(id) {
    ensure();
    return nodes.filter(function (n) {
      return n.prerequisites.some(function (p) { return p.id === id; });
    }).map(function (n) { return n.id; });
  }

  function coverage() {
    ensure();
    var exTotal = 0, exMapped = 0;
    (V.course.lessons || []).forEach(function (l) {
      (l.exercises || []).forEach(function (ex) {
        exTotal += 1;
        if (nodeForExercise(ex.id)) exMapped += 1;
      });
    });
    var wTotal = (V.course.vocabulary || []).length;
    var wMapped = 0, wTopic = 0;
    (V.course.vocabulary || []).forEach(function (w) {
      if (nodeForWord(w.id)) wMapped += 1;
      if ((wordContexts[w.id] || []).length) wTopic += 1;
    });
    var rTotal = (V.course.readings || []).length;
    return {
      exercises: { total: exTotal, mapped: exMapped },
      words: { total: wTotal, mapped: wMapped, withTopic: wTopic, skillOnly: wTotal - wTopic },
      readings: { total: rTotal, mapped: rTotal }
    };
  }

  V.knowledge = {
    all: all,
    nodeById: nodeById,
    nodeForLesson: nodeForLesson,
    nodeForExercise: nodeForExercise,
    nodeForWord: nodeForWord,
    wordContexts: function (id) { ensure(); return wordContexts[id] || []; },
    getGaps: getGaps,
    getDependents: getDependents,
    coverage: coverage
  };
})();
