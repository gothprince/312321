/* Верста — список для записи озвучки.
   Запуск: multitool-node tools/build-recording-list.cjs
   Создаёт docs/audio-recording-list.csv и docs/audio-recording-list.html
   Включает ВСЕ слова, примеры, аудирование и ответы курса;
   в колонке «Статус» отмечено, какие файлы уже есть в манифесте. */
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
  "js/data/lessons-b2.js",
  "js/data/lessons-c1.js",
  "js/data/lessons-c2.js",
  "js/data/vocab.js",
  "js/data/reading.js",
  "js/data/placement.js",
  "js/data/audio-manifest.js"
];

const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const file of files) {
  const code = fs.readFileSync(path.join(root, file), "utf8");
  vm.runInContext(code, sandbox, { filename: file });
  if (sandbox.window.VERSTA_ADD_LESSONS) {
    sandbox.VERSTA_ADD_LESSONS = sandbox.window.VERSTA_ADD_LESSONS;
  }
}
const C = sandbox.window.VERSTA_COURSE;
const AUDIO = sandbox.window.VERSTA_AUDIO || {};

const levelCode = (id) => {
  const l = C.levels.filter((x) => x.id === id)[0];
  return l ? l.code : id;
};
const lessonLabel = (lesson) => (lesson ? lesson.id + " · " + lesson.title : "");
const levelOf = {};
C.vocabulary.forEach((w) => { levelOf["word." + w.id] = w.level; });
C.lessons.forEach((l) => {
  (l.examples || []).forEach((_, i) => { levelOf["example." + l.id + "." + i] = l.level; });
  (l.exercises || []).forEach((ex) => {
    levelOf["answer." + ex.id] = l.level;
    if (ex.type === "listen") levelOf["listen." + ex.id] = l.level;
  });
});
const typeDir = (id) => { const t = id.split(".")[0]; return t === "answer" ? "answer" : t === "example" ? "example" : t === "listen" ? "listen" : "word"; };
const fileFor = (id) => {
  const level = levelOf[id];
  const type = typeDir(id);
  const name = id.split(".").slice(1).join("-").replace(/\./g, "-");
  return `audio/${level}/${type}/${name}.wav`;
};

const rows = [];

// 1. Слова
C.vocabulary.forEach((w) => {
  rows.push({
    kind: "Слово",
    id: "word." + w.id,
    speak: w.word,
    note: "уровень " + levelCode(w.level) + " · " + w.translation
  });
});

// 2. Примеры уроков
C.lessons.forEach((l) => {
  (l.examples || []).forEach((ex, i) => {
    rows.push({
      kind: "Пример",
      id: "example." + l.id + "." + i,
      speak: ex.en,
      note: lessonLabel(l)
    });
  });
});

// 3. Аудирование
C.lessons.forEach((l) => {
  (l.exercises || []).forEach((ex) => {
    if (ex.type !== "listen" && !ex.audio) return;
    rows.push({
      kind: "Аудирование",
      id: "listen." + ex.id,
      speak: ex.audioText || ex.answer,
      note: lessonLabel(l)
    });
  });
});

// 4. Правильные ответы
C.lessons.forEach((l) => {
  (l.exercises || []).forEach((ex) => {
    rows.push({
      kind: "Ответ",
      id: "answer." + ex.id,
      speak: ex.answer,
      note: lessonLabel(l)
    });
  });
});

rows.forEach((r, i) => {
  r.num = String(i + 1).padStart(3, "0");
  r.target = fileFor(r.id);
  r.status = AUDIO[r.id] && fs.existsSync(path.join(root, r.target)) ? "есть" : "записать";
});

const toDo = rows.filter((r) => r.status === "записать").length;

// CSV (Excel: UTF-8 BOM, ; как разделитель)
const esc = (s) => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
const csv = ["Номер;Тип;Что озвучить;ID;Пояснение;Файл;Статус"]
  .concat(rows.map((r) => [r.num, r.kind, r.speak, r.id, r.note, r.target, r.status].map(esc).join(";")))
  .join("\r\n");
fs.writeFileSync(path.join(root, "docs", "audio-recording-list.csv"), "\ufeff" + csv, "utf8");

// HTML для просмотра и печати
const html = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>Верста — список озвучки</title>
<style>
body{font-family:system-ui,Segoe UI,Roboto,sans-serif;margin:24px;color:#1d2b26;background:#f6f4ef}
h1{font-size:20px;margin:0 0 4px}
p.hint{color:#5d6b64;margin:0 0 6px;font-size:13px}
p.sum{color:#2f5d49;margin:0 0 16px;font-size:13px;font-weight:600}
table{border-collapse:collapse;width:100%;background:#fff;font-size:13px}
th,td{border:1px solid #dcd8cf;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#eef0ea;position:sticky;top:0}
tr:nth-child(even) td{background:#faf9f6}
td.num{font-variant-numeric:tabular-nums;font-weight:600;color:#3f6b57;white-space:nowrap}
td.speak{font-size:14px}
td.kind{white-space:nowrap}
td.file{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:#4b5b53}
td.st{white-space:nowrap;font-weight:600}
td.st.have{color:#8a8f8b}
td.st.need{color:#b0642a}
@media print{body{margin:0;background:#fff}th{position:static}}
</style></head><body>
<h1>Верста — список для записи озвучки</h1>
<p class="hint">Записывайте строго по порядку номеров — тогда файлы OBS переименуются автоматически по дате создания.</p>
<p class="sum">Всего ${rows.length} строк · уже есть ${rows.length - toDo} · нужно записать ${toDo}</p>
<table><thead><tr><th>№</th><th>Тип</th><th>Что озвучить</th><th>ID</th><th>Пояснение</th><th>Файл</th><th>Статус</th></tr></thead><tbody>
${rows.map((r) => `<tr><td class="num">${r.num}</td><td class="kind">${r.kind}</td><td class="speak">${esc(r.speak).slice(1, -1)}</td><td class="file">${r.id}</td><td>${esc(r.note).slice(1, -1)}</td><td class="file">${r.target}</td><td class="st ${r.status === "есть" ? "have" : "need"}">${r.status}</td></tr>`).join("\n")}
</tbody></table></body></html>`;
fs.writeFileSync(path.join(root, "docs", "audio-recording-list.html"), html, "utf8");

console.log("Строк всего: " + rows.length + ", нужно записать: " + toDo);
const byKind = {};
rows.forEach((r) => { byKind[r.kind] = (byKind[r.kind] || 0) + 1; });
console.log("По типам:", byKind);
console.log("Файлы: docs/audio-recording-list.csv, docs/audio-recording-list.html");
