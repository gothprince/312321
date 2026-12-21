/* Расширенная проверка Mastery: пять состояний, направления, retention */
const fs = require("fs");
const vm = require("vm");

let day = "2026-12-01";
function addDays(key, n) {
  const d = new Date(key + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const sandbox = { console };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.V = { util: { todayKey: () => day, addDaysKey: addDays, plural: (n, a, b, c) => (n === 1 ? a : n < 5 ? b : c) } };
vm.createContext(sandbox);
const files = ["js/data/course-meta.js","js/data/lessons-a1-1.js","js/data/lessons-a1-2.js","js/data/lessons-a2-1.js","js/data/lessons-a2-2.js","js/data/lessons-b1.js","js/data/lessons-b2.js","js/data/lessons-c1.js","js/data/lessons-c2.js","js/data/vocab.js","js/data/vocab-ru.js","js/data/reading.js","js/data/topics.js"];
for (const f of files) vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f });
sandbox.V.course = sandbox.VERSTA_COURSE;
sandbox.V.store = { state: { mastery: {}, exercises: {}, srs: {}, settings: { goal: 10 } }, get() { return this.state; }, save() {} };
vm.runInContext(fs.readFileSync("js/core/knowledge.js", "utf8"), sandbox, { filename: "js/core/knowledge.js" });
vm.runInContext(fs.readFileSync("js/core/mastery.js", "utf8"), sandbox, { filename: "js/core/mastery.js" });

const M = sandbox.V.mastery;
const errors = [];

function ev(node, correct, type, kind, hint) {
  M.record({ nodeId: node, type: type || "gap", assesses: kind || "form", correct, hintUsed: !!hint, seconds: 10 });
}
function st(node) { return M.getState(node); }

/* 1. Высокая form при низком meaning */
const N1 = "present-simple";
[true, true, true, true].forEach(() => ev(N1, true, "gap", "form"));
ev(N1, false, "choice", "meaning"); ev(N1, false, "choice", "meaning");
ev(N1, true, "translate", "use");
if (st(N1) === "consolidating" || st(N1) === "mastered") errors.push("высокая form без meaning → " + st(N1));

/* 2. Высокая meaning при низком use */
const N2 = "past-simple";
ev(N2, true, "gap", "form"); ev(N2, true, "choice", "meaning");
ev(N2, true, "choice", "meaning"); ev(N2, true, "choice", "meaning");
ev(N2, false, "translate", "use");
if (st(N2) === "mastered") errors.push("высокая meaning без use → mastered");

/* 3. Низкие результаты по всем направлениям */
const N3 = "articles-plural";
ev(N3, true, "gap", "form"); ev(N3, false, "gap", "form"); ev(N3, false, "gap", "form");
ev(N3, false, "choice", "meaning"); ev(N3, false, "choice", "meaning");
ev(N3, false, "translate", "use");
if (st(N3) !== "learning") errors.push("низкие результаты → " + st(N3));

/* 4. Недостаточное количество попыток */
const N4 = "there-is-are";
[true, true, true, true].forEach(() => ev(N4, true, "gap", "form"));
if (st(N4) !== "learning") errors.push("4 попытки → " + st(N4));

/* 5. Использование подсказок */
const N5 = "can";
for (let i = 0; i < 8; i++) ev(N5, true, i % 2 ? "choice" : "gap", i % 3 === 0 ? "form" : i % 3 === 1 ? "meaning" : "use", true);
if (st(N5) === "consolidating" || st(N5) === "mastered") errors.push("всё с подсказками → " + st(N5));

/* 6. Успех через 7 дней и mastered */
const N6 = "past-continuous";
const seq = [
  [true, "gap", "form"], [true, "gap", "form"], [true, "choice", "meaning"],
  [true, "choice", "meaning"], [true, "translate", "use"], [true, "translate", "use"],
  [true, "build", "use"], [false, "gap", "form"]
];
day = addDays(day, -2); seq.slice(0, 3).forEach((x) => ev(N6, ...x));
day = addDays(day, 1); seq.slice(3, 6).forEach((x) => ev(N6, ...x));
day = addDays(day, 1); seq.slice(6).forEach((x) => ev(N6, ...x));
if (st(N6) !== "consolidating") errors.push("8/7 по направлениям → " + st(N6));

/* 7. Успешная отложенная проверка через 7 дней */
M.recordRetention(N6, 90);
if (st(N6) !== "mastered") errors.push("retention 90 → " + st(N6));

/* 8. Долгосрочное подтверждение через 30 дней */
day = addDays(day, 30);
M.recordRetention(N6, 90);
if (st(N6) !== "mastered") errors.push("retention 30 дней → " + st(N6));

/* 9. Провал отложенной проверки */
const N7 = "future-plans";
const plan7 = [
  [true, "gap", "form"], [true, "choice", "meaning"], [true, "translate", "use"],
  [true, "gap", "form"], [true, "choice", "meaning"], [true, "translate", "use"],
  [true, "gap", "form"], [false, "choice", "meaning"]
];
plan7.forEach((x) => ev(N7, ...x));
M.recordRetention(N7, 90);
if (st(N7) !== "mastered") errors.push("второй узел не освоен: " + st(N7));
M.recordRetention(N7, 40);
if (st(N7) !== "practicing") errors.push("провал retention → " + st(N7));

/* 10. Случайная и повторяющаяся ошибка */
const N8 = "comparatives";
const plan8 = plan7.map((x, i) => [i === 7 ? true : x[0], x[1], x[2]]);
plan8.forEach((x) => ev(N8, ...x));
M.recordRetention(N8, 90);
ev(N8, false, "gap", "form");
if (st(N8) !== "mastered") errors.push("случайная ошибка → " + st(N8));
ev(N8, false, "gap", "form");
if (st(N8) === "mastered") errors.push("повторяющаяся ошибка → не понизилось");

/* 11. Retention по направлениям: слабое use не обнуляет form/meaning */
const N9 = "passive";
day = addDays(day, -2); plan7.slice(0, 3).forEach((x) => ev(N9, ...x));
day = addDays(day, 1); plan7.slice(3, 6).forEach((x) => ev(N9, ...x));
day = addDays(day, 1); plan7.slice(6).forEach((x) => ev(N9, ...x));
M.recordRetention(N9, 80);
if (st(N9) !== "mastered") errors.push("N9 не освоен: " + st(N9));
M.recordRetention(N9, 80, { form: 90, meaning: 90, use: 40 });
if (st(N9) !== "consolidating") errors.push("use 40 → " + st(N9) + ", ожидалось consolidating");
const s9 = M.stats(N9);
if (!s9 || s9.assess.form.correct < 1 || s9.assess.meaning.correct < 1) errors.push("retention обнулил form/meaning");

/* 12. Аудио и лексика не создают доказательств */const before = M.stats("present-perfect");
const beforeAttempts = before ? before.attempts : 0;
M.recordItem({ id: "a2-05-e09", skill: "listening", type: "listen" }, { ok: true });
M.recordItem({ id: "a1-01-e00", skill: "vocabulary", type: "choice" }, { ok: true });
const after = M.stats("present-perfect");
if ((after ? after.attempts : 0) !== beforeAttempts) errors.push("аудио/лексика дали доказательство");

console.log("Состояния:", ["present-simple","past-simple","articles-plural","there-is-are","can","past-continuous","future-plans","comparatives"].map((n) => n + "=" + st(n)).join(", "));
if (errors.length) {
  console.log("ОШИБКИ:");
  errors.forEach((e) => console.log(" - " + e));
  process.exitCode = 1;
} else {
  console.log("Mastery Engine: расширенные сценарии пройдены.");
}
