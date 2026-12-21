/* Верста — статистика */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var SKILLS = [
    ["grammar", "Грамматика", "Правила и конструкции"],
    ["vocabulary", "Лексика", "Слова и повторение"],
    ["listening", "Аудирование", "Понимание на слух"],
    ["reading", "Чтение", "Понимание текста"]
  ];

  function chart() {
    var days = V.store.lastDays(14);
    var max = Math.max.apply(null, days.map(function (d) { return d.activity.answered; }).concat([1]));
    var total = days.reduce(function (n, d) { return n + d.activity.answered; }, 0);
    var card = el("section", { class: "card card-pad stats-chart-card" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Активность" }), el("div", { class: "card-title", text: "Последние 14 дней" })),
        el("span", { class: "badge badge-neutral", text: total + " упражнений" })
      )
    );
    if (!total) {
      card.appendChild(V.ui.emptyState("Пока нет активности", "Начните урок — здесь появится график по дням.", el("a", { class: "btn btn-primary", href: "#/course" }, "К урокам")));
      return card;
    }
    var wrap = el("div", { class: "bar-chart", role: "img", "aria-label": "Упражнения по дням за 14 дней" });
    days.forEach(function (d) {
      var val = d.activity.answered;
      var height = val ? Math.max(4, Math.round(val / max * 100)) : 0;
      wrap.appendChild(el("div", { class: "bar-col", title: d.date + ": " + val + " упражнений" },
        el("span", { class: "bar-value", text: val ? String(val) : "" }),
        el("span", { class: "bar-track" }, el("i", { style: { height: height + "%" } })),
        el("span", { class: "bar-day", text: d.weekday })
      ));
    });
    card.appendChild(wrap);
    card.appendChild(el("p", { class: "card-note", text: "Высота столбца — число первых ответов за день. Повторные попытки не удваивают нагрузку." }));
    return card;
  }

  function skillsCard() {
    var card = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Направления" }), el("div", { class: "card-title", text: "Точность по навыкам" }))
      ),
      el("div", { class: "skill-list" })
    );
    SKILLS.forEach(function (s) {
      var st = V.store.skillStats(s[0]);
      card.lastChild.appendChild(el("div", { class: "skill-row" },
        el("div", { class: "skill-head" },
          el("span", {}, el("b", { text: s[1] }), el("small", { text: s[2] })),
          el("span", { class: "skill-value", text: st.answered ? st.percent + "%" : "—" })
        ),
        V.ui.progress(st.percent, { size: "sm", label: s[1] }),
        el("div", { class: "skill-meta", text: st.answered ? st.correct + " из " + st.answered + " ответов" : "Пока нет данных" })
      ));
    });
    return card;
  }

  function levelsCard() {
    var card = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Маршрут" }), el("div", { class: "card-title", text: "Уровни" }))
      )
    );
    V.course.levels.forEach(function (level) {
      var lp = V.store.levelProgress(level.id);
      var cp = V.store.checkpointPassed(level.id);
      var open = V.store.isLevelOpen(level.id);
      var status = cp ? V.ui.badge("Проверка пройдена", "success", "check") :
        !open ? V.ui.badge("Закрыт", "neutral", "lock") :
        V.ui.badge(lp.done === lp.total ? "Проверка доступна" : "В процессе", "neutral");
      card.appendChild(el("a", { class: "level-stat-row", href: "#/course/" + level.id },
        el("span", { class: "level-stat-code", text: V.course.levelLabel(level) }),
        el("span", { class: "level-stat-body" },
          el("span", { class: "level-stat-head" },
            el("b", { text: level.title }),
            el("small", { text: lp.done + " / " + lp.total + " уроков" })
          ),
          V.ui.progress(lp.percent, { size: "sm", label: "Прогресс " + V.course.levelLabel(level) }),
          el("span", { class: "level-stat-meta" }, status)
        )
      ));
    });
    return card;
  }

  function weakCard() {
    var weak = V.store.weakLessons(5);
    var card = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Внимание" }), el("div", { class: "card-title", text: "Темы для повторения" }))
      )
    );
    if (!weak.length) {
      card.appendChild(el("p", { class: "card-text", text: V.store.get().totals.answered ? "Последние результаты по урокам не ниже 70%. Это не гарантирует идеального знания — возвращайтесь к словам." : "Данных пока нет. Пройдите урок или проверку." }));
    } else {
      var list = el("div", { class: "weak-list" });
      weak.forEach(function (w) {
        list.appendChild(el("a", { class: "weak-row", href: "#/lesson/" + w.lesson.id },
          el("span", { class: "weak-percent", text: w.state.last + "%" }),
          el("span", { class: "weak-body" }, el("b", { text: w.lesson.title }), el("small", { text: "Последняя попытка · " + w.state.lastCorrect + " из " + w.state.lastTotal })),
          el("span", { class: "weak-arrow", html: icon("arrow-right") })
        ));
      });
      card.appendChild(list);
      card.appendChild(el("p", { class: "card-note", text: "Порог анализа — уроки, где последняя попытка ниже 70%." }));
    }
    return card;
  }

  function lessonsTable() {
    var state = V.store.get();
    var rows = Object.keys(state.lessons).map(function (id) {
      return { lesson: V.course.lessonById(id), st: state.lessons[id] };
    }).filter(function (r) { return r.lesson && r.st.attempts > 0; });
    rows.sort(function (a, b) { return (b.st.lastDate || "") < (a.st.lastDate || "") ? -1 : 1; });
    var card = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Журнал" }), el("div", { class: "card-title", text: "Уроки" }))
      )
    );
    if (!rows.length) {
      card.appendChild(V.ui.emptyState("Журнал пуст", "Пройдите первый урок, чтобы увидеть результаты.", el("a", { class: "btn btn-primary", href: "#/course" }, "К урокам")));
      return card;
    }
    var table = el("div", { class: "stats-table", role: "table", "aria-label": "Результаты уроков" });
    table.appendChild(el("div", { class: "stats-tr stats-thead", role: "row" },
      el("span", { role: "columnheader", text: "Урок" }),
      el("span", { role: "columnheader", text: "Лучший" }),
      el("span", { role: "columnheader", text: "Последний" }),
      el("span", { role: "columnheader", text: "Попытки" })
    ));
    rows.forEach(function (r) {
      table.appendChild(el("a", { class: "stats-tr", href: "#/lesson/" + r.lesson.id, role: "row" },
        el("span", { class: "stats-lesson", role: "cell" }, el("b", { text: r.lesson.title }), el("small", { text: (V.course.levelById(r.lesson.level) || {}).code || "" })),
        el("span", { role: "cell", class: r.st.best >= 70 ? "score-good" : "score-bad", text: r.st.best + "%" }),
        el("span", { role: "cell", text: r.st.last + "%" }),
        el("span", { role: "cell", text: String(r.st.attempts) })
      ));
    });
    card.appendChild(table);
    return card;
  }

  function knowledgeCard() {
    var topics = (V.course.topics || []).map(function (topic) {
      return { topic: topic, stats: V.screens.knowledge.topicStats(topic) };
    });
    var measured = topics.filter(function (x) { return x.stats.percent != null; });
    measured.sort(function (a, b) { return a.stats.percent - b.stats.percent; });
    var weakest = measured.slice(0, 3);
    var card = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "Темы" }), el("div", { class: "card-title", text: "Карта знаний" })),
        el("span", { class: "card-icon", html: icon("target") })
      ),
      el("p", { class: "card-text", text: measured.length ? "Все 30 тем в одной сетке: видно, что закреплено, а что проседает." : "Пройдите первое задание — на карте появятся результаты по темам." })
    );
    if (weakest.length) {
      var list = el("div", { class: "weak-list" });
      weakest.forEach(function (x) {
        list.appendChild(el("a", { class: "weak-row", href: "#/lesson/" + x.topic.lessonId },
          el("span", { class: "weak-percent", text: x.stats.percent + "%" }),
          el("span", { class: "weak-body" },
            el("b", { text: x.topic.title }),
            el("small", { text: x.stats.correct + " из " + x.stats.seen + " ответов" })
          ),
          el("span", { class: "weak-arrow", html: icon("arrow-right") })
        ));
      });
      card.appendChild(list);
    }
    card.appendChild(el("div", { class: "card-foot" },
      el("a", { class: "btn btn-secondary btn-block", href: "#/knowledge" }, "Открыть карту знаний")
    ));
    return card;
  }

  function render() {
    var state = V.store.get();
    var course = V.store.courseProgress();
    var streak = V.store.streak();
    var goal = V.store.goalProgress();
    var root = el("div", { class: "stats-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Прогресс",
      title: "Статистика",
      sub: "Только фактические данные: ответы, уроки, повторения и дни занятий. Это не оценка уровня языка.",
      actions: el("a", { class: "btn btn-secondary", href: "#/achievements" }, "Достижения", el("span", { html: icon("medal") }))
    }));

    root.appendChild(el("div", { class: "stats-top" },
      V.ui.statTile("Уроков пройдено", course.done, "Из " + course.total, "check"),
      V.ui.statTile("Ответов", state.totals.answered, state.totals.correct + " верных", "layers"),
      V.ui.statTile("Точность", V.store.accuracy() + "%", "Первые попытки", "target"),
      V.ui.statTile("Дней занятий", streak.total, "Серия: " + streak.current, "spark")
    ));

    var goalCard = el("section", { class: "card card-pad stats-goal" },
      el("div", { class: "stats-goal-text" },
        el("p", { class: "card-kicker", text: "Цель дня" }),
        el("div", { class: "card-title", text: goal.done + " упражнений сегодня" }),
        el("p", { class: "small muted", text: "Цель — " + goal.goal + ". " + (goal.met ? "Выполнена. Можно остановиться или повторить слова." : "Считаются первые ответы за сегодня.") })
      ),
      V.ui.ring(goal.percent, Math.min(goal.done, goal.goal), "из " + goal.goal, { size: 96, label: "Цель дня" })
    );
    root.appendChild(goalCard);

    var grid = el("div", { class: "stats-grid" });
    grid.appendChild(chart());
    grid.appendChild(skillsCard());
    grid.appendChild(levelsCard());
    grid.appendChild(weakCard());
    grid.appendChild(knowledgeCard());
    root.appendChild(grid);
    root.appendChild(lessonsTable());

    root.appendChild(el("p", { class: "stats-note" },
      "Точность считается по первым ответам на задания. Повторные попытки помогают учиться, но не улучшают этот показатель задним числом."
    ));
    return root;
  }

  V.screens = V.screens || {};
  V.screens.stats = { render: render };
})();
