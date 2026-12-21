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
    if (!step) {
      var totalDue = V.store.dueCount() + V.store.grammarDueCount();
      return totalDue ? "#/review" : "#/course";
    }
    if (step.kind === "lesson") return "#/lesson/" + step.lesson.id;
    if (step.kind === "checkpoint") return "#/checkpoint/" + step.module.id;
    if (step.kind === "review") return "#/review";
    return "#/start";
  }

  function stepTitle(step) {
    if (!step) {
      var totalDue = V.store.dueCount() + V.store.grammarDueCount();
      return totalDue ? "Повторить сегодня" : "Карта курса";
    }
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
    if (!step) {
      var totalDue = V.store.dueCount() + V.store.grammarDueCount();
      return totalDue ? "Повторить сегодня" : "К карте курса";
    }
    if (step.kind === "lesson") {
      var st = V.store.lessonState(step.lesson.id);
      return st && st.attempts ? "Продолжить занятие" : "Начать занятие";
    }
    if (step.kind === "checkpoint") return "Пройти проверку";
    if (step.kind === "review") return "Пора повторить";
    return "Настроить";
  }

  function iconForType(type) {
    if (type === "checkpoint") return "flag";
    if (type === "reading") return "read";
    if (type === "review") return "repeat";
    if (type === "practice") return "shuffle";
    return "check";
  }

  function topicForLesson(lessonId) {
    var topics = V.course.topics || [];
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].lessonId === lessonId) return topics[i];
    }
    return null;
  }

  function wordOfDay() {
    var all = V.course.vocabulary || [];
    if (!all.length) return null;
    var levelId = V.store && V.store.currentLevel ? V.store.currentLevel() : "";
    var list = all.filter(function (w) { return !levelId || w.level === levelId; });
    if (!list.length) list = all;
    var key = U.todayKey();
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 100000;
    return list[h % list.length];
  }

  function historyHref(h) {
    if (h.type === "lesson") return "#/lesson/" + h.id;
    if (h.type === "checkpoint") return "#/checkpoint/" + h.id;
    if (h.type === "reading") return "#/reading/" + h.id;
    if (h.type === "practice") return "#/practice";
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
      )
    ));

    var hero = el("section", { class: "dash-hero card" });
    var heroMain = el("div", { class: "dash-hero-main" },
      el("div", { class: "hero-tags" },
        V.ui.badge(V.course.levelLabel(level) + (level.gradeGroup === "c1-c2" ? " · C1–C2 · " + level.title : " · " + level.title), "primary", "map"),
        V.ui.badge(level.grade ? "Классы " + level.grade : level.cefr, "outline"),
        state.profile.placement ? V.ui.badge("Тест уровня пройден", "neutral", "target") : null
      ),
      el("p", { class: "page-kicker", text: step.kind === "review" ? "Поддержка" : "Следующий шаг" }),
      el("h2", { class: "hero-title", text: stepTitle(step) }),
      el("p", { class: "hero-sub", text: stepSub(step) }),
      el("div", { class: "hero-progress" },
        el("div", { class: "hero-progress-top" },
          el("span", { text: "Уровень " + V.course.levelLabel(level) }),
          el("span", { class: "muted", text: lp.done + " из " + lp.total + " уроков" })
        ),
        V.ui.progress(lp.percent, { label: "Прогресс уровня " + V.course.levelLabel(level) })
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

    var plan = V.planner ? V.planner.buildPlan() : null;
    var planActionable = plan ? plan.items.filter(function (it) { return it.kind !== "lesson"; }) : [];
    if (plan && plan.items.length) {
      var retentionItem = null;
      planActionable.forEach(function (it) { if (it.kind === "retention" && !retentionItem) retentionItem = it; });
      var lessonItem = null;
      plan.items.forEach(function (it) { if (it.kind === "lesson" && !lessonItem) lessonItem = it; });
      var planBtn;
      if (planActionable.length) {
        planBtn = el("button", {
          type: "button", class: "btn btn-primary btn-lg",
          onclick: function () {
            if (retentionItem) V.screens.practice.startRetention(retentionItem.nodeId);
            else V.screens.practice.startPlan(plan);
          }
        }, retentionItem ? "Пройти проверку темы" : "Начать по плану", el("span", { html: icon("arrow-right") }));
      } else if (lessonItem) {
        planBtn = el("a", { class: "btn btn-primary btn-lg", href: "#/lesson/" + lessonItem.lessonId }, "Начать урок", el("span", { html: icon("arrow-right") }));
      }

      var planCard = el("section", { class: "card card-pad plan-card" },
        el("div", { class: "card-head" },
          el("div", {},
            el("p", { class: "card-kicker", text: "План на сегодня" }),
            el("div", { class: "card-title", text: plan.items.length + " " + U.plural(plan.items.length, "блок", "блока", "блоков") + " · " + plan.minutes + " мин" })
          ),
          el("span", { class: "card-icon", html: icon("target") })
        ),
        el("p", { class: "card-text", text: plan.why }),
        el("ul", { class: "plan-list" },
          plan.items.map(function (it) {
            var label = it.title || it.kind;
            var text = it.count > 1 && it.kind !== "lesson" ? it.count + " · " + label : label;
            return el("li", { class: "plan-row" },
              el("span", { class: "plan-dot" }),
              el("span", { class: "plan-text" },
                it.kind === "lesson"
                  ? el("a", { href: "#/lesson/" + it.lessonId, text: text })
                  : el("span", { text: text })
              ),
              el("span", { class: "plan-reason", text: it.reason || "" })
            );
          })
        ),
        planBtn ? el("div", { class: "card-foot" }, planBtn) : null
      );
      root.appendChild(planCard);
    } else if (plan) {
      root.appendChild(el("section", { class: "card card-pad plan-card" },
        el("div", { class: "card-head" },
          el("div", {},
            el("p", { class: "card-kicker", text: "План на сегодня" }),
            el("div", { class: "card-title", text: "На сегодня всё" })
          ),
          el("span", { class: "card-icon", html: icon("check") })
        ),
        el("p", { class: "card-text", text: "План выполнен. Можно отдохнуть или открыть «Учиться»." }),
        el("div", { class: "card-foot" },
          el("a", { class: "btn btn-secondary btn-block", href: "#/course" }, "Перейти к урокам")
        )
      ));
    }

    var stats = el("div", { class: "dash-stats" },
      V.ui.statTile("Дней подряд", streak.current, "Лучшая серия: " + streak.best, "spark"),
      V.ui.statTile("Уроков пройдено", course.done, "Из " + course.total + " в курсе", "check"),
      V.ui.statTile("Слов в повторении", V.store.srsCount(), V.store.srsKnown() + " уже знакомы", "book"),
      V.ui.statTile("Точность ответов", V.store.accuracy() + "%", "За всё время", "target")
    );
    root.appendChild(stats);

    var grid = el("div", { class: "dash-grid" });
    var moreCards = el("div", { class: "dash-grid" });

    // word of the day
    var wod = wordOfDay();
    if (wod) {
      var inSrs = !!V.store.get().srs[wod.id];
      var wodCard = el("section", { class: "card card-pad dash-card word-day" },
        el("div", { class: "card-head" },
          el("div", {},
            el("p", { class: "card-kicker", text: "Слово дня" }),
            el("div", { class: "word-day-word", lang: "en", text: wod.word })
          ),
          V.ui.audioButton("word." + wod.id, wod.word, { ariaLabel: "Прослушать " + wod.word })
        ),
        el("p", { class: "word-day-ipa" },
          el("span", { class: "ipa", text: wod.transcription }),
          wod.ru ? el("span", { class: "ipa-ru", text: " [" + wod.ru + "]", lang: "ru" }) : null
        ),
        el("p", { class: "word-day-translation", text: wod.translation }),
        el("p", { class: "word-day-example", lang: "en", text: wod.example }),
        el("p", { class: "word-day-example-ru", text: wod.exampleRu }),
        el("div", { class: "card-foot" },
          inSrs
            ? el("a", { class: "btn btn-secondary btn-block", href: "#/review" }, "Повторить слово")
            : el("button", {
                type: "button", class: "btn btn-secondary btn-block",
                onclick: function () {
                  var added = V.store.addWords([wod.id]);
                  V.ui.toast(added ? "Слово добавлено в очередь на изучение." : "Слово уже в очереди или в повторении.", added ? "success" : "info");
                  V.app.renderNow();
                }
              }, "В очередь")
        )
      );
      grid.appendChild(wodCard);
    }

    // recommended topic
    var recTopic = null;
    var recByWeak = false;
    if (weak.length) {
      recTopic = topicForLesson(weak[0].lesson.id);
      recByWeak = true;
    }
    if (!recTopic && step && step.kind === "lesson") {
      recTopic = topicForLesson(step.lesson.id);
    }
    if (recTopic) {
      var recLevel = V.course.levelById(recTopic.level);
      var recHref = "#/lesson/" + recTopic.lessonId;
      var recCard = el("section", { class: "card card-pad dash-card rec-card" },
        el("div", { class: "card-head" },
          el("div", {},
            el("p", { class: "card-kicker", text: "Рекомендуем пройти" }),
            el("div", { class: "card-title", text: recTopic.title })
          ),
          el("span", { class: "card-icon", html: icon("target") })
        ),
        el("p", { class: "card-text", text: recByWeak ? "Эта тема недавно вызвала сложность. Стоит повторить." : recTopic.desc }),
        el("div", { class: "card-foot" },
          el("span", { class: "muted small", text: (recLevel ? "Классы " + V.course.levelLabel(recLevel) : "") + " · " + recTopic.desc.replace(/^(.{52}).*$/, "$1…") }),
            el("a", { class: "btn btn-secondary btn-block", href: recHref }, recByWeak ? "Повторить тему" : "Открыть тему")
        )
      );
      moreCards.appendChild(recCard);
    }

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
    moreCards.appendChild(weakCard);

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
    moreCards.appendChild(recentCard);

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
    moreCards.appendChild(achCard);

    root.appendChild(grid);

    var moreWrap = el("details", { class: "dash-more" },
      el("summary", { class: "dash-more-summary" },
        el("span", { text: "Подробнее" }),
        el("span", { class: "dash-more-icon", html: icon("chevron-down") })
      ),
      moreCards
    );
    if (moreCards.children.length) root.appendChild(moreWrap);

    return root;
  }

  V.screens = V.screens || {};
  V.screens.dashboard = { render: render };
})();
