/* Верста — поиск по курсу */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var index = null;
  var currentModal = null;

  var PAGES = [
    { title: "Карта курса", sub: "Все классы и уроки", href: "#/course", icon: "map" },
    { title: "Повторение", sub: "Слова и грамматика по расписанию", href: "#/review", icon: "repeat" },
    { title: "Подбор темы", sub: "Три вопроса — рекомендация", href: "#/diagnose", icon: "target" },
    { title: "Словарь", sub: "Слова с транскрипцией и примерами", href: "#/dictionary", icon: "book" },
    { title: "Карточки", sub: "Быстрое запоминание слов", href: "#/cards", icon: "layers" },
    { title: "Собери пары", sub: "Игра: слово ↔ перевод на время", href: "#/match", icon: "shuffle" },
    { title: "Чтение", sub: "Тексты с разбором слов", href: "#/reading", icon: "read" },
    { title: "Программа Spotlight", sub: "Модули учебника 2–11", href: "#/spotlight", icon: "graduation" },
    { title: "Статистика", sub: "Ответы, навыки, уроки", href: "#/stats", icon: "chart" },
    { title: "Карта знаний", sub: "Сильные и слабые темы", href: "#/knowledge", icon: "target" },
    { title: "Достижения", sub: "17 целей курса", href: "#/achievements", icon: "medal" },
    { title: "Настройки", sub: "Тема, звук, данные", href: "#/settings", icon: "settings" }
  ];

  function buildIndex() {
    var out = [];
    PAGES.forEach(function (p) {
      out.push({ kind: "Раздел", title: p.title, sub: p.sub, href: p.href, icon: p.icon });
    });
    (V.course.lessons || []).forEach(function (lesson) {
      var level = V.course.levelById(lesson.level);
      out.push({
        kind: "Урок", title: lesson.title,
        sub: "Классы " + (level ? V.course.levelLabel(level) : "") + " · " + (lesson.subtitle || "") + " · " + (lesson.goal || ""),
        href: "#/lesson/" + lesson.id, icon: "book"
      });
    });
    (V.course.topics || []).forEach(function (topic) {
      var level = V.course.levelById(topic.level);
      out.push({
        kind: "Тема", title: topic.title,
        sub: "Классы " + (level ? V.course.levelLabel(level) : "") + " · " + (topic.desc || ""),
        href: "#/lesson/" + topic.lessonId, icon: "layers"
      });
    });
    (V.course.vocabulary || []).forEach(function (w) {
      out.push({
        kind: "Слово", title: w.word,
        sub: w.translation + " · " + w.transcription + (w.ru ? " [" + w.ru + "]" : ""),
        wordId: w.id, icon: "sound"
      });
    });
    (V.course.readings || []).forEach(function (r) {
      var level = V.course.levelById(r.level);
      out.push({
        kind: "Текст", title: r.title,
        sub: "Классы " + (level ? V.course.levelLabel(level) : "") + " · " + (r.topic || "чтение"),
        href: "#/reading/" + r.id, icon: "read"
      });
    });
    (V.course.modules || []).forEach(function (mod) {
      if (mod.type !== "module") return;
      out.push({
        kind: "Модуль", title: mod.number + " " + mod.title,
        sub: mod.desc || "",
        href: "#/spotlight", icon: "graduation"
      });
    });
    return out;
  }

  function ensureIndex() {
    if (!index) index = buildIndex();
    return index;
  }

  function search(query) {
    var q = String(query || "").trim().toLowerCase();
    var list = ensureIndex();
    if (!q) return list.filter(function (item) { return item.kind === "Раздел"; }).slice(0, 7);
    var found = [];
    list.forEach(function (item) {
      var title = item.title.toLowerCase();
      var sub = String(item.sub || "").toLowerCase();
      var score = -1;
      if (title === q) score = 0;
      else if (title.indexOf(q) === 0) score = 1;
      else if (title.indexOf(q) > 0) score = 2;
      else if (sub.indexOf(q) >= 0) score = 3;
      if (score >= 0) found.push({ item: item, score: score });
    });
    found.sort(function (a, b) {
      if (a.score !== b.score) return a.score - b.score;
      return a.item.title.localeCompare(b.item.title, "ru");
    });
    return found.slice(0, 14).map(function (x) { return x.item; });
  }

  function openWord(wordId) {
    try { window.sessionStorage.setItem("versta.wordTarget", wordId); } catch (e) {}
    if (location.hash === "#/dictionary") V.app.renderNow();
    else location.hash = "#/dictionary";
  }

  function open() {
    if (currentModal) { currentModal.close(); }
    if (V.ui.closeModals) V.ui.closeModals();
    ensureIndex();
    var input = el("input", {
      type: "search", class: "input search-input", autocomplete: "off",
      placeholder: "Урок, тема, слово, текст…", "aria-label": "Поиск по курсу"
    });
    var list = el("div", { class: "search-results", role: "listbox", "aria-label": "Результаты поиска" });
    var hint = el("p", { class: "search-hint", text: "↑ ↓ — выбор, Enter — открыть, Esc — закрыть" });
    var body = el("div", { class: "search-modal" }, input, hint, list);
    var active = 0;
    var results = [];

    function draw() {
      results = search(input.value);
      active = 0;
      U.clear(list);
      if (!results.length) {
        list.appendChild(V.ui.emptyState("Ничего не найдено", "Попробуйте другое слово или откройте карту курса.", el("a", { class: "btn btn-secondary", href: "#/course" }, "Карта курса")));
        return;
      }
      results.forEach(function (item, i) {
        var row = el("button", {
          type: "button", class: "search-result" + (i === 0 ? " is-active" : ""), role: "option",
          "aria-selected": i === 0 ? "true" : "false",
          onclick: function () { choose(item); }
        },
          el("span", { class: "search-result-icon", html: icon(item.icon || "search") }),
          el("span", { class: "search-result-body" },
            el("b", { text: item.title }),
            el("small", { text: item.sub || "" })
          ),
          el("span", { class: "search-kind", text: item.kind })
        );
        row.addEventListener("mousemove", function () { setActive(i); });
        list.appendChild(row);
      });
    }

    function setActive(i) {
      var nodes = list.querySelectorAll(".search-result");
      if (!nodes.length) return;
      active = Math.max(0, Math.min(i, nodes.length - 1));
      for (var k = 0; k < nodes.length; k++) {
        nodes[k].classList.toggle("is-active", k === active);
        nodes[k].setAttribute("aria-selected", k === active ? "true" : "false");
      }
    }

    function choose(item) {
      if (!item) return;
      if (currentModal) currentModal.close();
      if (item.wordId) { openWord(item.wordId); return; }
      location.hash = item.href || "#/";
    }

    input.addEventListener("input", draw);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
      else if (e.key === "Enter") { e.preventDefault(); choose(results[active]); }
    });

    currentModal = V.ui.modal({
      title: "Поиск",
      subtitle: "Уроки, темы, слова и тексты — с любого экрана",
      size: "lg",
      body: body,
      actions: [{ label: "Закрыть", kind: "secondary" }],
      onClose: function () { currentModal = null; }
    });
    draw();
    setTimeout(function () { input.focus({ preventScroll: true }); }, 30);
  }

  V.search = { open: open, index: ensureIndex };
})();
