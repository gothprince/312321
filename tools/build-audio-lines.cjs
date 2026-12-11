/* Собирает список реплик для офлайн-озвучки: multitool-node tools/build-audio-lines.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const files = [
  "js/data/course-meta.js",
  "js/data/lessons-a1-1.js",
  "js/data/lessons-a1-2.js",
  "js/data/lessons-a2-1.js",
  "js/data/lessons-a2-2.js",
  "js/data/lessons-b1.js",
  "js/data/vocab.js"
];
const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const file of files) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  if (sandbox.window.VERSTA_ADD_LESSONS) sandbox.VERSTA_ADD_LESSONS = sandbox.window.VERSTA_ADD_LESSONS;
}
const C = sandbox.window.VERSTA_COURSE;

const lines = [];
const seen = new Set();
function add(id, text) {
  if (!id || !text || seen.has(id)) return;
  seen.add(id);
  lines.push({ id, text: String(text).trim(), file: id.replace(/\./g, "-") + ".wav" });
}

C.vocabulary.forEach((w) => add("word." + w.id, w.word));
C.lessons.forEach((lesson) => {
  (lesson.examples || []).forEach((ex, i) => add("example." + lesson.id + "." + i, ex.en));
  (lesson.exercises || []).forEach((ex) => {
    if (ex.type === "listen") add("listen." + ex.id, ex.audioText || ex.answer);
    add("answer." + ex.id, ex.audioText || ex.answer);
  });
});

lines.sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(path.join(root, "tools", "audio-lines.json"), JSON.stringify(lines, null, 2), "utf8");
console.log(`Подготовлено реплик: ${lines.length}`);
console.log(`  слова: ${C.vocabulary.length}`);
console.log(`  примеры: ${C.lessons.reduce((n, l) => n + l.examples.length, 0)}`);
console.log(`  аудирование: ${C.lessons.reduce((n, l) => n + l.exercises.filter((e) => e.type === "listen").length, 0)}`);
console.log(`  ответы: ${C.lessons.reduce((n, l) => n + l.exercises.length, 0)}`);
