/* Верста — программа учебника Spotlight по классам */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function topicById(id) {
    var list = V.course.topics || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function moduleCard(mod, grade) {
    var card = el("article", { class: "card card-pad topic-card" });
    card.appendChild(el("div", { class: "topic-card-top" },
      V.ui.badge(mod.n ? "Модуль " + mod.n : "Вводный", "primary"),
      V.ui.badge("Spotlight " + grade, "neutral")
    ));
    card.appendChild(el("h2", { class: "topic-title", text: mod.title }));
    card.appendChild(el("p", { class: "topic-desc" },
      el("b", { text: "Грамматика: " }), mod.grammar
    ));
    card.appendChild(el("p", { class: "topic-desc" },
      el("b", { text: "Лексика: " }), mod.vocab
    ));

    var links = (mod.topics || []).map(function (id) { return topicById(id); }).filter(Boolean);
    if (links.length) {
      var tags = el("div", { class: "topic-tags" });
      links.forEach(function (t) {
        tags.appendChild(el("a", { class: "btn btn-ghost btn-sm", href: "#/lesson/" + t.lessonId, title: t.desc }, t.title));
      });
      card.appendChild(tags);
    } else {
      card.appendChild(el("p", { class: "small muted", text: "Тема появится на сайте позже." }));
    }

    if (links.length) {
      card.appendChild(el("div", { class: "topic-actions" },
        el("a", { class: "btn btn-primary btn-sm", href: "#/lesson/" + links[0].lessonId },
          "Открыть тему", el("span", { html: icon("arrow-right") }))
      ));
    }
    return card;
  }

  function render() {
    var grades = window.VERSTA_SPOTLIGHT || [];
    var state = V.store.get();
    var selected = state.settings.grade || 5;
    var root = el("div", { class: "topics-page" });

    root.appendChild(V.ui.pageHeader({
      kicker: "Школьная программа",
      title: "Spotlight",
      sub: "Модули учебника «Английский в фокусе» со 2 по 11 класс и темы сайта, которые закрывают их грамматику.",
      actions: el("a", { class: "btn btn-secondary", href: "#/topics" }, "Все темы сайта")
    }));

    var seg = el("div", { class: "seg", role: "group", "aria-label": "Класс" });
    grades.forEach(function (g) {
      var btn = el("button", {
        type: "button", "aria-pressed": g.grade === selected ? "true" : "false",
        onclick: function () {
          V.store.setGrade(g.grade);
          Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          draw(g.grade);
        }
      }, g.grade + " класс");
      seg.appendChild(btn);
    });
    root.appendChild(el("div", { class: "topics-filter-row" }, seg));

    var info = el("div", { class: "card card-pad", style: { marginBottom: "14px" } });
    var grid = el("div", { class: "topics-grid" });
    root.appendChild(info);
    root.appendChild(grid);

    function draw(grade) {
      var g = null;
      grades.forEach(function (x) { if (x.grade === grade) g = x; });
      if (!g) return;
      U.clear(info);
      info.appendChild(el("div", { class: "topic-card-top" },
        V.ui.badge("Spotlight " + g.grade, "primary"),
        V.ui.badge(g.modules.length + " модулей", "neutral")
      ));
      info.appendChild(el("h2", { class: "topic-title", text: g.book + " · " + g.grade + " класс" }));
      info.appendChild(el("p", { class: "topic-desc", text: g.authors }));
      info.appendChild(el("p", { class: "small muted", text: "Названия модулей — по учебнику. Грамматика и лексика подобраны по программе; кнопки ведут на темы сайта, которые закрывают модуль." }));

      U.clear(grid);
      g.modules.forEach(function (mod) { grid.appendChild(moduleCard(mod, g.grade)); });
    }

    draw(selected);
    return root;
  }

  V.screens = V.screens || {};
  V.screens.spotlight = { render: render };
})();
