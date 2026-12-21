/* Проверка карты знаний: покрытие материалов и корректность зависимостей */
const fs = require("fs");
const vm = require("vm");

const sandbox = { console };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.V = {};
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

sandbox.V.course = sandbox.VERSTA_COURSE;
sandbox.V.mastery = { getState: () => "not_started" };
sandbox.V.util = { todayKey: () => "2026-12-14", addDaysKey: () => "2026-12-21" };
vm.runInContext(fs.readFileSync("js/core/knowledge.js", "utf8"), sandbox, { filename: "js/core/knowledge.js" });

const K = sandbox.V.knowledge;
const nodes = K.all();
const cov = K.coverage();
const errors = [];

if (nodes.length !== 30) errors.push("узлов: " + nodes.length + ", ожидалось 30");
if (cov.exercises.mapped !== cov.exercises.total) errors.push("упражнения: " + cov.exercises.mapped + "/" + cov.exercises.total);
if (cov.words.mapped !== cov.words.total) errors.push("слова: " + cov.words.mapped + "/" + cov.words.total);
if (cov.readings.mapped !== cov.readings.total) errors.push("чтение: " + cov.readings.mapped + "/" + cov.readings.total);

const ids = new Set(nodes.map((n) => n.id));
let edges = 0;
for (const n of nodes) {
  for (const p of n.prerequisites || []) {
    edges += 1;
    if (!ids.has(p.id)) errors.push("неизвестная зависимость: " + n.id + " → " + p.id);
    if (!p.why) errors.push("нет обоснования: " + n.id + " → " + p.id);
  }
  const kinds = (n.assessTypes || []).slice().sort().join(",");
  if (kinds !== "form,meaning,use") errors.push(n.id + ": assesses " + (kinds || "нет"));
  if (!n.useRequired) errors.push(n.id + ": нет use в проверках");
}

const state = {};
function visit(id, stack) {
  if (state[id] === 2) return;
  if (state[id] === 1) { errors.push("цикл: " + stack.concat(id).join(" → ")); return; }
  state[id] = 1;
  const n = nodes.find((x) => x.id === id);
  for (const p of (n && n.prerequisites) || []) visit(p.id, stack.concat(id));
  state[id] = 2;
}
nodes.forEach((n) => visit(n.id, []));

let checks = 0, grammarMapped = 0, skillErrors = 0;
for (const l of sandbox.VERSTA_COURSE.lessons) {
  for (const ex of l.exercises || []) {
    const nodeId = K.nodeForExercise(ex.id);
    if (!nodeId) { errors.push("нет узла: " + ex.id); continue; }
    if (!["grammar", "vocabulary", "listening", "reading"].includes(ex.skill)) {
      errors.push(ex.id + ": skill " + ex.skill); skillErrors++;
    }
    if (ex.check) {
      checks++;
      if (ex.skill !== "grammar") errors.push(ex.id + ": проверка не грамматическая");
      if (!Array.isArray(ex.assesses) || ex.assesses.length !== 1) errors.push(ex.id + ": assesses");
      if (ex.type === "listen") errors.push(ex.id + ": аудирование как проверка");
    }
    if (ex.skill === "grammar") grammarMapped++;
  }
}
if (checks !== 90) errors.push("проверочных: " + checks + ", ожидалось 90");
if (grammarMapped !== 300) errors.push("грамматических: " + grammarMapped + ", ожидалось 300");

const multi = (sandbox.VERSTA_COURSE.vocabulary || []).filter((w) => K.wordContexts(w.id).length > 1);
if (multi.length) errors.push("слов в нескольких уроках: " + multi.length);

console.log("Узлы:", nodes.length, "| Связи:", edges);
console.log("Проверочных:", checks, "| Грамматических:", grammarMapped);
console.log("Упражнения:", cov.exercises.mapped + "/" + cov.exercises.total,
  "| Слова:", cov.words.mapped + "/" + cov.words.total,
  "(по темам:", cov.words.withTopic + ", только навык:", cov.words.skillOnly + ")",
  "| Чтение:", cov.readings.mapped + "/" + cov.readings.total);
if (errors.length) {
  console.log("ОШИБКИ:");
  errors.forEach((e) => console.log(" - " + e));
  process.exitCode = 1;
} else {
  console.log("Карта знаний корректна.");
}
