/* Верста — выбор темы */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function topicLesson(topic) {
    return V.course.lessonById(topic.lessonId);
  }

  function topicSearchText(topic) {
    return [topic.title, topic.desc, (topic.tags || []).join(" "), topic.level].join(" ").toLowerCase();
  }

  function topicForLesson(topics, lessonId) {
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].lessonId === lessonId) return topics[i];
    }
    return null;
  }

  function levelCode(id) {
    var level = V.course.levelById(id);
    return level ? V.course.levelLabel(level) : "";
  }

  function render() {
    var topics = V.course.topics || [];
    var saved = V.session.load("practice", "practice");
    var weak = V.store.weakLessons(4);
    var weakMap = {};
    var root = el("div", { class: "review-page topics-page" });

    weak.forEach(function (w) { weakMap[w.lesson.id] = w.state.last; });

    root.appendChild(V.ui.pageHeader({
      kicker: "Ручной выбор",
      title: "Все темы",
      sub: "Если хотите выбрать сами — вот 15 тем с поиском и фильтром по уровню. Если не уверены, начните с подбора: три вопроса подскажут тему.",
      actions: el("div", { class: "inline" },
        el("a", { class: "btn btn-primary", href: "#/diagnose" }, el("span", { html: icon("target") }), "Подобрать тему"),
        el("a", { class: "btn btn-secondary", href: "#/practice" }, el("span", { html: icon("shuffle") }), "Смешанная")
      )
    }));

    if (saved) {
      var savedMeta = saved.meta && saved.meta.topicTitle ? saved.meta.topicTitle : "Смешанная тренировка";
      root.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {},
          el("b", { text: "Незаконченная тренировка" }),
          el("p", { class: "small", text: savedMeta + " · вы на вопросе " + (saved.index + 1) + " из " + saved.items.length + "." })
        ),
        el("a", { class: "btn btn-secondary btn-sm", href: "#/practice" }, "Продолжить")
      ));
    }

    var weakCard = el("section", { class: "card card-pad topics-weak" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "По вашим результатам" }),
          el("div", { class: "card-title", text: weak.length ? "Стоит подтянуть" : "Пока ровно" })
        ),
        el("span", { class: "card-icon", html: icon("target") })
      )
    );
    if (weak.length) {
      var weakList = el("div", { class: "weak-list" });
      weak.forEach(function (w) {
        var topic = topicForLesson(topics, w.lesson.id);
        weakList.appendChild(el("a", { class: "weak-row", href: "#/lesson/" + w.lesson.id },
          el("span", { class: "weak-percent", text: w.state.last + "%" }),
          el("span", { class: "weak-body" },
            el("b", { text: topic ? topic.title : w.lesson.title }),
            el("small", { text: "Последняя попытка · " + w.state.lastCorrect + " из " + w.state.lastTotal })
          ),
          el("span", { class: "weak-arrow", html: icon("arrow-right") })
        ));
      });
      weakCard.appendChild(weakList);
      weakCard.appendChild(el("p", { class: "card-note", text: "Это темы, где последняя попытка была ниже 70%. Можно открыть урок или выбрать тренировку ниже." }));
    } else {
      weakCard.appendChild(el("p", { class: "small muted", text: "Пока нет данных о слабых темах. Выберите любую тему ниже — ошибки сами попадут в работу над ошибками." }));
    }
    root.appendChild(weakCard);

    var selectedLevel = "";
    var query = "";
    var seg = el("div", { class: "seg", role: "group", "aria-label": "Уровень темы" });
    var levelOpts = [];
    V.course.levels.forEach(function (l) {
      var last = levelOpts[levelOpts.length - 1];
      if (last && last.group === l.gradeGroup) {
        last.ids.push(l.id);
      } else {
        levelOpts.push({ group: l.gradeGroup || l.id, ids: [l.id], label: "Классы " + V.course.levelLabel(l) });
      }
    });
    [{ id: "", label: "Все" }].concat(levelOpts).forEach(function (level) {
      var scope = level.id === "" ? "" : (level.group || level.ids[0]);
      var btn = el("button", {
        type: "button", "aria-pressed": scope === selectedLevel ? "true" : "false",
        onclick: function () {
          selectedLevel = scope;
          Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          drawGrid();
        }
      }, level.label);
      seg.appendChild(btn);
    });

    var search = el("input", {
      type: "search", class: "input", placeholder: "Найти: местоимения, plural, past…",
      "aria-label": "Поиск темы"
    });
    search.addEventListener("input", function () {
      query = search.value.trim().toLowerCase();
      drawGrid();
    });

    var toolbar = el("section", { class: "card card-pad topics-toolbar" },
      el("div", { class: "topics-toolbar-top" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Каталог" }),
          el("div", { class: "card-title", text: "Выберите тему" })
        ),
        el("div", { class: "topics-search" }, search)
      ),
      el("div", { class: "topics-filter-row" }, seg)
    );
    root.appendChild(toolbar);

    var count = el("p", { class: "small muted topics-count" });
    root.appendChild(count);
    var grid = el("div", { class: "topics-grid" });
    root.appendChild(grid);

    drawGrid();

    return root;

    function levelMatches(levelFilter, topicLevel) {
      if (!levelFilter) return true;
      if (levelFilter === "c1-c2") return topicLevel === "c1" || topicLevel === "c2";
      return topicLevel === levelFilter;
    }

    function drawGrid() {
      U.clear(grid);
      var list = topics.filter(function (topic) {
        if (!levelMatches(selectedLevel, topic.level)) return false;
        if (query && topicSearchText(topic).indexOf(query) < 0) return false;
        return true;
      });
      count.textContent = "Показано " + list.length + " из " + topics.length + " тем.";
      if (!list.length) {
        grid.appendChild(V.ui.emptyState("Темы не найдены", "Попробуйте другой запрос или выберите «Все».", el("button", {
          type: "button", class: "btn btn-secondary",
          onclick: function () {
            selectedLevel = "";
            query = "";
            search.value = "";
            Array.prototype.forEach.call(seg.children, function (b, i) { b.setAttribute("aria-pressed", i === 0 ? "true" : "false"); });
            drawGrid();
          }
        }, "Сбросить фильтры")));
        return;
      }
      list.forEach(function (topic) {
        var card = topicCard(topic, weakMap[topic.lessonId]);
        if (card) grid.appendChild(card);
      });
    }
  }

  function topicCard(topic, weakPercent) {
    var lesson = topicLesson(topic);
    if (!lesson) return null;
    var st = V.store.lessonState(lesson.id);
    var card = el("article", { class: "card card-pad topic-card" + (weakPercent ? " is-weak" : "") });
    card.appendChild(el("div", { class: "topic-card-top" },
      V.ui.badge(levelCode(topic.level), "primary"),
      st && st.mastered ? V.ui.badge("Пройден", "success", "check") : V.ui.badge("Открыт", "neutral", "play"),
      weakPercent ? V.ui.badge("Слабое место", "accent", "target") : null
    ));
    card.appendChild(el("h2", { class: "topic-title", text: topic.title }));
    card.appendChild(el("p", { class: "topic-desc", text: topic.desc }));
    if (topic.tags && topic.tags.length) {
      card.appendChild(el("div", { class: "topic-tags" },
        topic.tags.map(function (tag) { return V.ui.badge(tag, "neutral"); })
      ));
    }
    card.appendChild(el("div", { class: "topic-actions" },
      el("a", { class: "btn btn-secondary btn-sm", href: "#/lesson/" + lesson.id }, "Изучить"),
      el("button", {
        type: "button", class: "btn btn-primary btn-sm",
        onclick: function () { V.screens.practice.startTopic(topic); }
      }, "Тренировать", el("span", { html: icon("arrow-right") }))
    ));
    return card;
  }

  V.screens = V.screens || {};
  V.screens.topics = { render: render };
})();
