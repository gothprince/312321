/* Проверка структуры учебного контента. Запуск: multitool-node tools/validate-content.cjs */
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
const errors = [];
const warnings = [];
const E = (msg) => errors.push(msg);
const W = (msg) => warnings.push(msg);

function uniq(list, label, getter) {
  const seen = new Map();
  list.forEach((item, i) => {
    const id = getter(item, i);
    if (seen.has(id)) E(`${label}: повторяется id «${id}» (${seen.get(id)} и ${i})`);
    seen.set(id, i);
  });
}

if (!C) { console.error("VERSTA_COURSE не создан"); process.exit(1); }
if (C.levels.length !== 6) E(`Ожидалось 6 уровней, найдено ${C.levels.length}`);
if (C.lessons.length !== 30) E(`Ожидалось 30 уроков, найдено ${C.lessons.length}`);
if (C.vocabulary.length !== 250) E(`Ожидалось 250 слов, найдено ${C.vocabulary.length}`);
if (C.readings.length !== 10) E(`Ожидалось 10 текстов, найдено ${C.readings.length}`);
if (C.placement.length !== 24) E(`Ожидалось 24 вопроса теста, найдено ${C.placement.length}`);

uniq(C.levels, "Уровни", (l) => l.id);
uniq(C.modules, "Модули", (m) => m.id);
uniq(C.lessons, "Уроки", (l) => l.id);
uniq(C.vocabulary, "Слова", (w) => w.id);
uniq(C.readings, "Тексты", (t) => t.id);
uniq(C.placement, "Тест", (q) => q.id);

const moduleIds = new Set(C.modules.map((m) => m.id));
const levelIds = new Set(C.levels.map((l) => l.id));
const vocabIds = new Set(C.vocabulary.map((w) => w.id));
const lessonIds = new Set(C.lessons.map((l) => l.id));
const exerciseIds = new Set();

C.lessons.forEach((l) => {
  if (!moduleIds.has(l.module)) E(`${l.id}: неизвестный модуль ${l.module}`);
  if (!levelIds.has(l.level)) E(`${l.id}: неизвестный уровень ${l.level}`);
  const mod = C.modules.find((m) => m.id === l.module);
  if (mod && mod.level !== l.level) E(`${l.id}: уровень не совпадает с модулем`);
  if (!l.title || !l.goal) E(`${l.id}: нет title/goal`);
  if (!Array.isArray(l.theory) || l.theory.length < 2) E(`${l.id}: мало блоков теории`);
  if (!Array.isArray(l.examples) || l.examples.length < 3) E(`${l.id}: мало примеров`);
  if (!Array.isArray(l.mistakes) || l.mistakes.length < 2) E(`${l.id}: мало разобранных ошибок`);
  if (!Array.isArray(l.exercises) || l.exercises.length < 10 || l.exercises.length > 13) E(`${l.id}: ожидалось 10–13 упражнений, найдено ${l.exercises ? l.exercises.length : 0}`);
  const checks = (l.exercises || []).filter((e) => e.check).length;
  if (checks !== 3) E(`${l.id}: ожидалось 3 проверочных задания, найдено ${checks}`);
  const checkKinds = (l.exercises || []).filter((e) => e.check).map((e) => (e.assesses || [])[0]).sort().join(",");
  if (checkKinds !== "form,meaning,use") E(`${l.id}: assesses проверочных — ${checkKinds || "нет"}, ожидалось form,meaning,use`);
  const hasListen = (l.exercises || []).some((e) => e.type === "listen");
  const hasUse = (l.exercises || []).some((e) => e.id === l.id + "-e11" && e.check && (e.assesses || [])[0] === "use");
  if (hasListen && !hasUse) E(`${l.id}: нет проверочного e11 с assesses use`);
  (l.vocab || []).forEach((id) => { if (!vocabIds.has(id)) E(`${l.id}: неизвестное слово ${id}`); });
  (l.examples || []).forEach((ex, i) => {
    if (!AUDIO["example." + l.id + "." + i]) W(`${l.id}: нет аудио для примера ${i + 1}`);
  });

  const prompts = new Set();
  (l.exercises || []).forEach((ex, idx) => {
    const tag = `${l.id}/${ex.id || "#" + idx}`;
    if (!ex.id) E(`${tag}: нет id`);
    if (ex.id && exerciseIds.has(ex.id)) E(`${tag}: повторяется id упражнения`);
    if (ex.id) exerciseIds.add(ex.id);
    if (!["choice", "gap", "translate", "build", "fix", "listen"].includes(ex.type)) E(`${tag}: тип ${ex.type}`);
    if (!["grammar", "vocabulary", "listening", "reading"].includes(ex.skill)) E(`${tag}: skill ${ex.skill}`);
    if (ex.check) {
      if (!Array.isArray(ex.assesses) || ex.assesses.length !== 1 || !["form", "meaning", "use"].includes(ex.assesses[0])) {
        E(`${tag}: неверный assesses`);
      }
      if (ex.type === "listen" || ex.skill === "listening") E(`${tag}: аудирование не может быть проверочным`);
      if (ex.skill === "vocabulary") E(`${tag}: лексика не может быть проверочным грамматическим`);
    } else if (ex.assesses) {
      W(`${tag}: assesses у непроверочного задания`);
    }
    if (ex.type === "listen" && ex.check) E(`${tag}: аудио должно быть тренировочным`);
    if (!ex.explain) E(`${tag}: нет объяснения`);
    if (!ex.audioText) W(`${tag}: нет audioText`);
    if (ex.type === "choice" || ex.type === "listen") {
      if (!Array.isArray(ex.options) || ex.options.length < 3) E(`${tag}: мало вариантов`);
      if (!ex.options.includes(ex.answer)) E(`${tag}: ответа нет среди вариантов`);
      if (new Set(ex.options).size !== ex.options.length) E(`${tag}: повторяющиеся варианты`);
    } else {
      if (typeof ex.answer !== "string" || !ex.answer.trim()) E(`${tag}: нет ответа`);
      if (ex.accept && !Array.isArray(ex.accept)) E(`${tag}: accept не массив`);
    }
    if (ex.type === "build") {
      if (!Array.isArray(ex.words) || !ex.words.length) E(`${tag}: нет words`);
      else {
        const norm = (s) => s.toLowerCase().replace(/[^a-z' ]/g, "").trim();
        const a = norm(ex.words.join(" ")).split(/\s+/).sort().join(" ");
        const b = norm(ex.answer).split(/\s+/).sort().join(" ");
        if (a !== b) E(`${tag}: words не совпадают с ответом («${a}» vs «${b}»)`);
      }
    }
    if (ex.type === "listen") {
      if (!ex.audio) E(`${tag}: нет audio`);
      if (!ex.options.includes(ex.answer)) E(`${tag}: ответа нет среди вариантов`);
      if (!AUDIO["listen." + ex.id]) W(`${tag}: нет файла аудирования`);
    }
    if (!AUDIO["answer." + ex.id]) W(`${tag}: нет аудио правильного ответа`);
    const key = ex.prompt || "";
    if (prompts.has(key)) W(`${l.id}: повторяется формулировка «${key}»`);
    prompts.add(key);
  });
});

C.modules.forEach((m) => {
  if (!levelIds.has(m.level)) E(`${m.id}: неизвестный уровень`);
  if (m.type === "checkpoint") {
    (m.sourceModules || []).forEach((id) => { if (!moduleIds.has(id)) E(`${m.id}: неизвестный sourceModule ${id}`); });
    if (!(m.sourceModules || []).length) E(`${m.id}: нет sourceModules`);
  } else {
    const n = C.lessons.filter((l) => l.module === m.id).length;
    if (!n) E(`${m.id}: модуль без уроков`);
  }
});

C.vocabulary.forEach((w) => {
  if (!w.word || !w.translation) E(`${w.id}: нет word/translation`);
  if (!w.transcription) W(`${w.id}: нет транскрипции`);
  if (!w.example || !w.exampleRu) E(`${w.id}: нет примера`);
  if (!levelIds.has(w.level)) E(`${w.id}: уровень ${w.level}`);
  if (!w.category) E(`${w.id}: нет категории`);
  if (!AUDIO["word." + w.id]) W(`${w.id}: нет аудио слова`);
  const norm = (s) => s.toLowerCase().replace(/[^a-z' ]/g, "").trim();
  if (w.example && !norm(w.example).includes(norm(w.word))) W(`${w.id}: слово не встречается в примере — режим пропуска будет недоступен`);
});

const translations = new Map();
C.vocabulary.forEach((w) => {
  if (translations.has(w.translation)) W(`Слова ${translations.get(w.translation)} и ${w.id} имеют одинаковый перевод «${w.translation}»`);
  translations.set(w.translation, w.id);
});

C.readings.forEach((t) => {
  if (!Array.isArray(t.paragraphs) || !t.paragraphs.length) E(`${t.id}: нет текста`);
  (t.glossary || []).forEach((id) => { if (!vocabIds.has(id)) E(`${t.id}: неизвестное слово в глоссарии ${id}`); });
  if (!Array.isArray(t.questions) || t.questions.length !== 4) E(`${t.id}: ожидалось 4 вопроса`);
  (t.questions || []).forEach((q) => {
    if (!q.options.includes(q.answer)) E(`${t.id}/${q.id}: ответа нет среди вариантов`);
    if (!q.explain) E(`${t.id}/${q.id}: нет объяснения`);
    if (new Set(q.options).size !== q.options.length) E(`${t.id}/${q.id}: повторяющиеся варианты`);
  });
});

const placeLevels = {};
C.placement.forEach((q) => {
  placeLevels[q.level] = (placeLevels[q.level] || 0) + 1;
  if (!q.options.includes(q.answer)) E(`${q.id}: ответа нет среди вариантов`);
});
["a1", "a2", "b1", "b2", "c1", "c2"].forEach((level) => {
  if (placeLevels[level] !== 4) E(`Тест: на уровне ${level} ${placeLevels[level] || 0} вопросов вместо 4`);
});

const usedVocab = new Set();
C.lessons.forEach((l) => (l.vocab || []).forEach((id) => usedVocab.add(id)));
C.vocabulary.forEach((w) => { if (!usedVocab.has(w.id)) W(`Слово ${w.id} не привязано ни к одному уроку`); });

Object.keys(AUDIO).forEach((id) => {
  if (!fs.existsSync(path.join(root, AUDIO[id]))) E(`Аудио ${id}: файл ${AUDIO[id]} не найден`);
});
if (Object.keys(AUDIO).length < 280) W(`В манифесте только ${Object.keys(AUDIO).length} аудиофайлов`);

console.log(`Уровни: ${C.levels.length}; модули: ${C.modules.length}; уроки: ${C.lessons.length}; упражнения: ${exerciseIds.size}; слова: ${C.vocabulary.length}; тексты: ${C.readings.length}; тест: ${C.placement.length}; аудио: ${Object.keys(AUDIO).length}`);
if (warnings.length) {
  console.log("\nПредупреждения:");
  warnings.forEach((w) => console.log("  ! " + w));
}
if (errors.length) {
  console.log("\nОшибки:");
  errors.forEach((e) => console.log("  x " + e));
  process.exit(1);
}
console.log("\nСтруктура контента корректна.");
