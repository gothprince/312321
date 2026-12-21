/* Сценарная проверка Daily Planner */
const fs = require("fs");
const vm = require("vm");

const sandbox = { console };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.V = {};
let now = "2026-12-14";
sandbox.V.util = {
  todayKey: () => now,
  addDaysKey: (k, n) => {
    const d = new Date(k + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  },
  plural: (n, a, b, c) => (n === 1 ? a : n < 5 ? b : c)
};
vm.createContext(sandbox);
const files = [
  "js/data/course-meta.js",
  "js/data/lessons-a1-1.js", "js/data/lessons-a1-2.js",
  "js/data/lessons-a2-1.js", "js/data/lessons-a2-2.js",
  "js/data/lessons-b1.js", "js/data/lessons-b2.js",
  "js/data/lessons-c1.js", "js/data/lessons-c2.js",
  "js/data/vocab.js", "js/data/vocab-ru.js",
  "js/data/reading.js", "js/data/topics.js"
];
for (const f of files) vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f });
const C = sandbox.VERSTA_COURSE;
sandbox.V.course = C;

const assessMap = {};
let retentionDue = [];
function makeStore(config) {
  return {
    state: { settings: { goal: config.goal }, planner: null, prior: config.prior || null },
    get() { return this.state; },
    save() {},
    dueWords() { return config.words || []; },
    dueExercises() { return config.exercises || []; },
    weakLessons() { return config.weak || []; },
    nextStep() { return config.step || null; }
  };
}
vm.runInContext(fs.readFileSync("js/core/knowledge.js", "utf8"), sandbox, { filename: "js/core/knowledge.js" });
sandbox.V.mastery = {
  getState: () => "not_started",
  dueRetention: () => retentionDue,
  stats: (id) => assessMap[id] || null
};
vm.runInContext(fs.readFileSync("js/core/planner.js", "utf8"), sandbox, { filename: "js/core/planner.js" });
const P = sandbox.V.planner;
const errors = [];

function run(label, config, check) {
  sandbox.V.store = makeStore(config);
  if (config.assess) Object.assign(assessMap, config.assess);
  retentionDue = config.retention || [];
  const plan = P.buildPlan(null, true);
  const budget = plan.minutes * 60;
  if (plan.spent > budget) errors.push(label + ": перерасход " + plan.spent + "/" + budget);
  const sum = plan.items.reduce((s, it) => s + it.seconds, 0);
  if (sum !== plan.spent) errors.push(label + ": spent не равен сумме");
  console.log(label + ": " + plan.items.map((it) => it.kind + "(" + it.count + ")").join(", ") + " · " + plan.spent + " с");
  if (check) check(plan);
}

const words6 = C.vocabulary.slice(0, 6).map((w) => w.id);
const words40 = C.vocabulary.slice(0, 40).map((w) => w.id);
const ex2 = C.lessonById("a2-01").exercises.slice(0, 2).map((e) => e.id);
const step = { kind: "lesson", lesson: C.lessonById("a2-02"), levelId: "a2" };

/* 1. Только начал */
run("Новичок", { goal: 10, words: [], exercises: [], step }, (p) => {
  if (!p.items.some((it) => it.kind === "lesson-start" || it.kind === "lesson")) errors.push("новичок: нет первого шага");
});

/* 2. Много просроченных слов */
run("Много слов", { goal: 20, words: words40, exercises: [], step }, (p) => {
  if (!p.items.some((it) => it.kind === "words")) errors.push("много слов: нет блока слов");
  if (p.items.some((it) => it.kind === "lesson")) errors.push("много слов: урок при перегрузе");
});

/* 3. Накопились ошибки */
run("Ошибки", { goal: 20, words: [], exercises: [], weak: [{ lesson: C.lessonById("a2-01"), state: { last: 50 } }], step }, (p) => {
  const drill = p.items.find((it) => it.kind === "drill");
  if (!drill) errors.push("ошибки: нет разбора");
  else if (drill.count > 3) errors.push("ошибки: разбор больше 3 заданий");
});

/* 4. Слабое meaning при хорошей form */
run("Слабое meaning", {
  goal: 20, words: [], exercises: [], weak: [{ lesson: C.lessonById("a1-04"), state: { last: 50 } }], step,
  assess: { "questions-negatives": { assess: { form: { first: 5, correct: 5 }, meaning: { first: 5, correct: 1 }, use: { first: 5, correct: 4 } } } }
}, (p) => {
  const drill = p.items.find((it) => it.kind === "drill");
  if (!drill) errors.push("слабое meaning: нет разбора");
  else {
    const ex = C.exerciseById(drill.refIds[0]);
    const kind = ex.assesses ? ex.assesses[0] : "form";
    if (kind !== "meaning") errors.push("слабое meaning: выбрано " + kind + ", а не meaning");
  }
});

/* 5. Слабое use при хорошем понимании */
run("Слабое use", {
  goal: 20, words: [], exercises: [], weak: [{ lesson: C.lessonById("a2-01"), state: { last: 50 } }], step,
  assess: { "past-simple": { assess: { form: { first: 5, correct: 5 }, meaning: { first: 5, correct: 5 }, use: { first: 5, correct: 1 } } } }
}, (p) => {
  const drill = p.items.find((it) => it.kind === "drill");
  if (!drill) errors.push("слабое use: нет разбора");
  else {
    const ex = C.exerciseById(drill.refIds[0]);
    const kind = ex.assesses ? ex.assesses[0] : (["translate", "build", "fix"].includes(ex.type) ? "use" : "form");
    if (kind !== "use") errors.push("слабое use: выбрано " + kind + ", а не use");
  }
});

/* 6. Наступила отложенная проверка */
run("Retention", { goal: 20, words: [], exercises: [], step, retention: [{ nodeId: "present-simple", due: "2026-12-14" }] }, (p) => {
  if (!p.items.some((it) => it.kind === "retention")) errors.push("retention: нет блока проверки");
});

/* 7. Давно не занимался */
run("Давно не занимался", { goal: 20, words: words6, exercises: ex2, step }, (p) => {
  if (!p.items.some((it) => it.kind === "words" || it.kind === "rules")) errors.push("давно: нет повторения");
});

/* 8. Очередь больше времени */
run("Очередь > время", { goal: 10, words: words40, exercises: C.lessonById("b1-01").exercises.slice(0, 10).map((e) => e.id), step }, (p) => {
  if (p.spent > p.minutes * 60) errors.push("очередь: перерасход");
  if (p.items.some((it) => it.kind === "lesson")) errors.push("очередь: новый урок при перегрузе");
});

/* 9. Retention провалил только применение */
run("Retention use", {
  goal: 20, words: [], exercises: [], weak: [{ lesson: C.lessonById("b1-04"), state: { last: 55 } }], step,
  assess: { "passive": { assess: { form: { first: 5, correct: 5 }, meaning: { first: 5, correct: 5 }, use: { first: 5, correct: 5 } }, retention: { directions: { form: 90, meaning: 90, use: 40 } } } }
}, (p) => {
  const drill = p.items.find((it) => it.kind === "drill");
  if (!drill) errors.push("retention use: нет разбора");
  else {
    const ex = C.exerciseById(drill.refIds[0]);
    const kind = ex.assesses ? ex.assesses[0] : (["translate", "build", "fix"].includes(ex.type) ? "use" : "form");
    if (kind !== "use") errors.push("retention use: выбрано " + kind);
  }
});

/* 10. Placement: диагностика предпосылки перед стартом уровня */
run("Placement", {
  goal: 20, words: [], exercises: [],
  prior: { level: "a2", score: 60, date: "2026-12-14" },
  step: { kind: "lesson", lesson: C.lessonById("a2-01"), levelId: "a2" }
}, (p) => {
  const diag = p.items.find((it) => it.kind === "diagnostic");
  if (!diag) errors.push("placement: нет диагностики предпосылки");
  else if (diag.reason.indexOf("тест уровня") < 0) errors.push("placement: нет причины");
});

if (errors.length) {
  console.log("ОШИБКИ:");
  errors.forEach((e) => console.log(" - " + e));
  process.exitCode = 1;
} else {
  console.log("Planner: все сценарии пройдены.");
}
