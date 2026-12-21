/* Верста — карта знаний по темам */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function topicStats(topic) {
    var lesson = V.course.lessonById(topic.lessonId);
    if (!lesson) return { seen: 0, correct: 0, percent: null };
    var state = V.store.get();
    var seen = 0, correct = 0;
    (lesson.exercises || []).forEach(function (ex) {
      var item = state.exercises[ex.id];
      if (!item) return;
      seen += item.seen;
      correct += item.correct;
    });
    return {
      seen: seen,
      correct: correct,
      percent: seen ? Math.round(correct / seen * 100) : null
    };
  }

  function levelClass(percent) {
    if (percent == null) return "is-empty";
    if (percent >= 80) return "is-strong";
    if (percent >= 60) return "is-mid";
    return "is-weak";
  }

  var STATE_LABELS = {
    not_started: "не изучено",
    learning: "изучается",
    practicing: "практикуется",
    consolidating: "закрепляется",
    mastered: "освоено"
  };

  function stateOf(topic) {
    return V.mastery ? V.mastery.getState(topic.id) : "not_started";
  }

  function cell(topic) {
    var st = topicStats(topic);
    var level = V.course.levelById(topic.level);
    var btn = el("button", {
      type: "button", class: "knowledge-cell " + levelClass(st.percent),
      onclick: function () { V.screens.practice.startTopic(topic); }
    },
      el("span", { class: "knowledge-top" },
        el("span", { class: "knowledge-title", text: topic.title }),
        el("span", { class: "knowledge-value", text: st.percent == null ? "—" : st.percent + "%" })
      ),
      el("span", { class: "knowledge-meta", text: st.seen ? st.correct + " из " + st.seen + " ответов" : "Ещё не проходили" }),
      el("span", { class: "knowledge-bar" }, el("i", { style: { width: (st.percent || 0) + "%" } })),
      el("span", { class: "knowledge-foot" },
        el("span", { text: level ? "Классы " + V.course.levelLabel(level) : "" }),
        el("span", { class: "knowledge-state", text: STATE_LABELS[stateOf(topic)] || "" })
      )
    );
    return btn;
  }

  function render() {
    var topics = (V.course.topics || []).slice();
    var stats = topics.map(topicStats);
    var strong = stats.filter(function (s) { return s.percent != null && s.percent >= 80 && s.seen >= 3; }).length;
    var weak = stats.filter(function (s) { return s.percent != null && s.percent < 60; }).length;
    var empty = stats.filter(function (s) { return s.percent == null; }).length;

    var root = el("div", { class: "knowledge-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Прогресс",
      title: "Карта знаний",
      sub: "Тридцать тем курса: точность по первым ответам и число попыток. Нажмите на тему, чтобы сразу потренироваться.",
      actions: el("a", { class: "btn btn-secondary", href: "#/stats" }, "Статистика", el("span", { html: icon("chart") }))
    }));

    root.appendChild(el("div", { class: "stats-top" },
      V.ui.statTile("Тем в курсе", topics.length, "От A1 до C2", "layers"),
      V.ui.statTile("Сильных", strong, "Точность 80% и выше", "check"),
      V.ui.statTile("Требуют внимания", weak, "Точность ниже 60%", "target"),
      V.ui.statTile("Без данных", empty, "Ещё не начинали", "info")
    ));

    var legend = el("div", { class: "knowledge-legend" },
      el("span", { class: "legend-item" }, el("i", { class: "legend-dot is-strong" }), "80% и выше"),
      el("span", { class: "legend-item" }, el("i", { class: "legend-dot is-mid" }), "60–79%"),
      el("span", { class: "legend-item" }, el("i", { class: "legend-dot is-weak" }), "ниже 60%"),
      el("span", { class: "legend-item" }, el("i", { class: "legend-dot is-empty" }), "нет данных")
    );
    root.appendChild(legend);

    if (empty === topics.length) {
      root.appendChild(el("div", { class: "card card-pad knowledge-empty" },
        V.ui.emptyState("Карта пока пустая", "Пройдите первый урок или тренировку — темы начнут заполняться.", el("a", { class: "btn btn-primary", href: "#/course" }, "К карте курса"))
      ));
    }

    V.course.levels.forEach(function (level) {
      var levelTopics = topics.filter(function (t) { return t.level === level.id; });
      if (!levelTopics.length) return;
      var group = el("section", { class: "knowledge-group" },
        el("div", { class: "knowledge-group-head" },
          el("h2", { text: "Классы " + V.course.levelLabel(level) + " · " + level.title }),
          el("small", { text: levelTopics.length + " " + U.plural(levelTopics.length, "тема", "темы", "тем") })
        ),
        el("div", { class: "knowledge-grid" })
      );
      levelTopics.forEach(function (topic) { group.lastChild.appendChild(cell(topic)); });
      root.appendChild(group);
    });

    root.appendChild(el("p", { class: "stats-note", text: "Процент считается по первым ответам на задания темы. Низкий процент — повод открыть теорию и пройти тренировку; высокий — вернуться через неделю." }));
    return root;
  }

  V.screens = V.screens || {};
  V.screens.knowledge = { render: render, topicStats: topicStats };
})();
