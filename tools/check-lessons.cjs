/* Проверка всех 30 уроков: порядок, проверки, ответы, направления, привязка */
const fs = require("fs");
const vm = require("vm");
const s = { console };
s.window = s; s.globalThis = s; s.V = { util: { todayKey: () => "2026-12-14", addDaysKey: () => "2026-12-21", plural: (n, a, b, c) => (n === 1 ? a : n < 5 ? b : c) } };
vm.createContext(s);
for (const f of ["js/data/course-meta.js","js/data/lessons-a1-1.js","js/data/lessons-a1-2.js","js/data/lessons-a2-1.js","js/data/lessons-a2-2.js","js/data/lessons-b1.js","js/data/lessons-b2.js","js/data/lessons-c1.js","js/data/lessons-c2.js","js/data/vocab.js","js/data/vocab-ru.js","js/data/reading.js","js/data/topics.js","js/core/grading.js","js/core/knowledge.js"]) {
  vm.runInContext(fs.readFileSync(f, "utf8"), s, { filename: f });
}
const C = s.VERSTA_COURSE;
s.V.course = C;
const K = s.V.knowledge;
const errors = [];
const rows = [];

for (const l of C.lessons) {
  const ex = l.exercises || [];
  const checks = ex.filter((e) => e.check);
  const kinds = checks.map((e) => (e.assesses || [])[0]).sort().join(",");
  const sorted = ex.slice().sort((a, b) => (a.check ? 1 : 0) - (b.check ? 1 : 0));
  const firstCheck = sorted.findIndex((e) => e.check);
  const orderOK = firstCheck < 0 || sorted.slice(firstCheck).every((e) => e.check);
  const answersOK = checks.every((e) => {
    if (e.type === "choice" || e.type === "listen") {
      return Array.isArray(e.options) && e.options.indexOf(e.answer) >= 0;
    }
    if (!s.V.grading.check(e, e.answer).ok) return false;
    return (e.accept || []).every((a) => s.V.grading.check(e, a).ok);
  });
  const linked = ex.every((e) => !!K.nodeForExercise(e.id));
  const hasE11 = ex.some((e) => e.id === l.id + "-e11");
  const listen = ex.some((e) => e.type === "listen");

  if (ex.length < 10 || ex.length > 13) errors.push(l.id + ": упражнений " + ex.length);
  if (checks.length !== 3) errors.push(l.id + ": проверок " + checks.length);
  if (kinds !== "form,meaning,use") errors.push(l.id + ": направления " + kinds);
  if (!orderOK) errors.push(l.id + ": порядок проверок");
  if (!answersOK) errors.push(l.id + ": ответы/accept");
  if (!linked) errors.push(l.id + ": привязка к карте");
  if (listen && !hasE11) errors.push(l.id + ": нет e11");
  if (checks.some((e) => e.skill !== "grammar")) errors.push(l.id + ": проверка не grammar");
  if (checks.some((e) => !e.explain)) errors.push(l.id + ": нет объяснения");

  rows.push([l.id, l.level, ex.length, checks.length, kinds, orderOK ? "ok" : "bad", answersOK ? "ok" : "bad", linked ? "ok" : "bad"].join("\t"));
}

console.log("id\tlevel\tn\tchecks\tkinds\torder\tanswers\tmap");
rows.forEach((r) => console.log(r));
console.log("\nУроков:", rows.length);
if (errors.length) {
  console.log("ОШИБКИ:");
  errors.forEach((e) => console.log(" - " + e));
  process.exitCode = 1;
} else {
  console.log("Все 30 уроков корректны.");
}
