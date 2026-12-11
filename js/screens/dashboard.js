/* Верста — главная панель */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function greeting(name) {
    var h = new Date().getHours();
    var word = h < 5 ? "Доброй ночи" : h < 12 ? "Доброе утро" : h < 18 ? "Добрый день" : "Добрый вечер";
    return name ? word + ", " + name : word;
  }

  function stepHref(step) {
    if (!step) return "#/course";
    if (step.kind === "lesson") return "#/lesson/" + step.lesson.id;
    if (step.kind === "checkpoint") return "#/checkpoint/" + step.module.id;
    if (step.kind === "review") return "#/review";
    return "#/start";
  }

  function stepTitle(step) {
    if (!step) return "Карта курса";
    if (step.kind === "lesson") return step.lesson.title;
    if (step.kind === "checkpoint") return step.module.title;
    if (step.kind === "review") return "Повторение слов";
    return "Настроить обучение";
  }

  function stepSub(step) {
    if (!step) return "";
    if (step.kind === "lesson") return step.lesson.goal;
    if (step.kind === "checkpoint") return "10 заданий по уровню, без подсказок. Порог — 70%.";
    if (step.kind === "review") {
      var due = V.store.dueCount();
      return due ? due + " " + U.plural(due, "слово ждёт", "слова ждут", "слов ждут") + " повторения." : "Пора закрепить слова из уроков.";
    }
    return "";
  }

  function stepCta(step) {
    if (!step) return "К карте курса";
    if (step.kind === "lesson") {
      var st = V.store.lessonState(step.lesson.id);
      return st && st.attempts ? "Продолжить урок" : "Начать урок";
    }
    if (step.kind === "checkpoint") return "Пройти проверку";
    if (step.kind === "review") return "К повторению";
    return "Настроить";
  }

  function iconForType(type) {
    if (type === "checkpoint") return "flag";
    if (type === "reading") return "read";
    if (type === "review") return "repeat";
    return "check";
  }

  function historyHref(h) {
    if (h.type === "lesson") return "#/lesson/" + h.id;
    if (h.type === "checkpoint") return "#/checkpoint/" + h.id;
    if (h.type === "reading") return "#/reading/" + h.id;
    return "#/review";
  }

  function render() {
    var state = V.store.get();
    var step = V.store.nextStep();
    var levelId = step && step.levelId ? step.levelId : V.store.currentLevel();
    var level = V.course.levelById(levelId) || V.course.levels[0];
    var lp = V.store.levelProgress(level.id);
    var goal = V.store.goalProgress();
    var streak = V.store.streak();
    var due = V.store.dueCount();
    var newWords = V.store.newWordsCount();
    var weak = V.store.weakLessons(3);
    var history = state.history.slice(-4).reverse();
    var ach = V.achievements.list();
    var doneAch = ach.filter(function (a) { return a.done; });
    var course = V.store.courseProgress();
    var today = V.store.todayActivity();
    var headSub;
    if (today.answered > 0) {
      headSub = "Сегодня " + today.answered + " " + U.plural(today.answered, "упражнение", "упражнения", "упражнений") + ". " +
        (goal.met ? "Цель дня выполнена." : "До цели — " + Math.max(0, goal.goal - goal.done) + ".");
    } else if (streak.current > 1) {
      headSub = "Серия — " + streak.current + " " + U.plural(streak.current, "день", "дня", "дней") + ". Продолжайте в том же ритме.";
    } else {
      headSub = "Один короткий урок сегодня — уже шаг вперёд.";
    }

    var root = el("div", { class: "dash" });

    root.appendChild(el("header", { class: "dash-head" },
      el("div", {},
        el("p", { class: "dash-date", text: U.todayLabel() }),
        el("h1", { text: greeting(state.profile.name) }),
        el("p", { class: "page-sub", text: headSub })
      ),
      el("div", { class: "dash-head-actions" },
        el("a", { class: "btn btn-secondary", href: "#/course" }, "Карта курса", el("span", { html: icon("arrow-right") }))
      )
    ));

    var hero = el("section", { class: "dash-hero card" });
    var heroMain = el("div", { class: "dash-hero-main" },
      el("div", { class: "hero-tags" },
        V.ui.badge(level.code + " · " + level.title, "primary", "map"),
        V.ui.badge(level.cefr, "outline"),
        state.profile.placement ? V.ui.badge("Тест уровня пройден", "neutral", "target") : null
      ),
      el("p", { class: "page-kicker", text: step.kind === "review" ? "Поддержка" : "Следующий шаг" }),
      el("h2", { class: "hero-title", text: stepTitle(step) }),
      el("p", { class: "hero-sub", text: stepSub(step) }),
      el("div", { class: "hero-actions" },
        el("a", { class: "btn btn-primary btn-lg", href: stepHref(step) }, stepCta(step), el("span", { html: icon("arrow-right") })),
        step.kind === "lesson" ? el("a", { class: "btn btn-ghost", href: "#/course" }, "Все уроки") : null
      ),
      el("div", { class: "hero-progress" },
        el("div", { class: "hero-progress-top" },
          el("span", { text: "Уровень " + level.code }),
          el("span", { class: "muted", text: lp.done + " из " + lp.total + " уроков" })
        ),
        V.ui.progress(lp.percent, { label: "Прогресс уровня " + level.code })
      )
    );
    var heroGoal = el("div", { class: "dash-hero-goal" },
      V.ui.ring(goal.percent, Math.min(goal.done, goal.goal), "из " + goal.goal),
      el("div", { class: "goal-caption" },
        el("b", { text: goal.met ? "Цель дня выполнена" : "Цель дня" }),
        el("small", { text: goal.met ? (goal.done > goal.goal ? "Сегодня: " + goal.done + " упражнений" : "Можно отдохнуть или повторить слова") : "Упражнений сегодня" })
      )
    );
    hero.appendChild(heroMain);
    hero.appendChild(heroGoal);
    root.appendChild(hero);

    var stats = el("div", { class: "dash-stats" },
      V.ui.statTile("Дней подряд", streak.current, "Лучшая серия: " + streak.best, "spark"),
      V.ui.statTile("Уроков пройдено", course.done, "Из " + course.total + " в курсе", "check"),
      V.ui.statTile("Слов в повторении", V.store.srsCount(), V.store.srsKnown() + " уже знакомы", "book"),
      V.ui.statTile("Точность ответов", V.store.accuracy() + "%", "За всё время", "target")
    );
    root.appendChild(stats);

    var grid = el("div", { class: "dash-grid" });

    // review
    var reviewCard = el("section", { class: "card card-pad dash-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Повторение" }),
          el("div", { class: "card-title", text: due ? due + " " + U.plural(due, "слово", "слова", "слов") + " " + U.plural(due, "ждёт", "ждут", "ждут") : "На сегодня всё" })
        ),
        el("span", { class: "card-icon", html: icon("repeat") })
      ),
      el("p", { class: "card-text", text: due ? "Эти слова пора вернуть в память. Сессия займёт несколько минут." : newWords ? "Новых слов в словаре: " + newWords + ". Можно добавить их в повторение." : "Слова появятся после первого урока." }),
      el("div", { class: "card-foot" },
        el("a", { class: "btn " + (due ? "btn-primary" : "btn-secondary") + " btn-block", href: "#/review" }, due ? "Повторить слова" : "Открыть повторение")
      )
    );
    grid.appendChild(reviewCard);

    // weak
    var weakCard = el("section", { class: "card card-pad dash-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Слабые места" }),
          el("div", { class: "card-title", text: weak.length ? "Стоит вернуться" : "Пока ровно" })
        ),
        el("span", { class: "card-icon", html: icon("target") })
      )
    );
    if (weak.length) {
      var list = el("div", { class: "weak-list" });
      weak.forEach(function (w) {
        list.appendChild(el("a", { class: "weak-row", href: "#/lesson/" + w.lesson.id },
          el("span", { class: "weak-percent", text: w.state.last + "%" }),
          el("span", { class: "weak-body" },
            el("b", { text: w.lesson.title }),
            el("small", { text: "Последняя попытка · " + w.state.lastCorrect + " из " + w.state.lastTotal })
          ),
          el("span", { class: "weak-arrow", html: icon("arrow-right") })
        ));
      });
      weakCard.appendChild(list);
      weakCard.appendChild(el("p", { class: "card-note", text: "Показаны уроки с последним результатом ниже 70%." }));
    } else {
      weakCard.appendChild(el("p", { class: "card-text", text: course.done ? "Последние результаты не ниже 70%. Хороший момент, чтобы повторить слова." : "Пройдите первый урок — здесь появится анализ по темам." }));
      weakCard.appendChild(el("div", { class: "card-foot" },
        el("a", { class: "btn btn-secondary btn-block", href: "#/stats" }, "Подробная статистика")
      ));
    }
    grid.appendChild(weakCard);

    // recent
    var recentCard = el("section", { class: "card card-pad dash-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Последние занятия" }),
          el("div", { class: "card-title", text: history.length ? "Ваш ритм" : "Пока пусто" })
        ),
        el("span", { class: "card-icon", html: icon("clock") })
      )
    );
    if (history.length) {
      var hlist = el("div", { class: "history-list" });
      history.forEach(function (h) {
        hlist.appendChild(el("a", { class: "history-row", href: historyHref(h) },
          el("span", { class: "history-icon", html: icon(iconForType(h.type)) }),
          el("span", { class: "history-body" },
            el("b", { text: h.title }),
            el("small", { text: U.formatDate(h.date) + " · " + h.percent + "%" })
          ),
          el("span", { class: "history-score", text: h.percent + "%" })
        ));
      });
      recentCard.appendChild(hlist);
    } else {
      recentCard.appendChild(el("p", { class: "card-text", text: "Здесь появятся завершённые уроки, проверки и тексты." }));
      recentCard.appendChild(el("div", { class: "card-foot" },
        el("a", { class: "btn btn-secondary btn-block", href: "#/course" }, "Выбрать первый урок")
      ));
    }
    grid.appendChild(recentCard);

    // achievements
    var achCard = el("section", { class: "card card-pad dash-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Достижения" }),
          el("div", { class: "card-title", text: doneAch.length + " из " + ach.length })
        ),
        el("span", { class: "card-icon", html: icon("medal") })
      )
    );
    if (doneAch.length) {
      var mini = el("div", { class: "ach-mini-list" });
      doneAch.slice(-3).forEach(function (a) {
        mini.appendChild(el("span", { class: "ach-mini" },
          el("span", { class: "ach-mini-icon", html: icon(a.icon) }),
          el("span", { text: a.title })
        ));
      });
      achCard.appendChild(mini);
    } else {
      achCard.appendChild(el("p", { class: "card-text", text: "Первый урок откроет первое достижение." }));
    }
    achCard.appendChild(el("div", { class: "card-foot" },
      el("a", { class: "btn btn-secondary btn-block", href: "#/achievements" }, "Все достижения")
    ));
    grid.appendChild(achCard);

    root.appendChild(grid);

    return root;
  }

  V.screens = V.screens || {};
  V.screens.dashboard = { render: render };
})();
