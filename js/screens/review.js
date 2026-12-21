/* Верста — интервальное повторение и работа над ошибками */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var BOX_LABELS = ["Новое", "Завтра", "Через 2 дня", "Через 4 дня", "Через неделю", "Через 2 недели", "Через месяц"];

  function resumeCard(kind, session) {
    if (!session) return null;
    var title = kind === "mistakes" ? "Незаконченный разбор ошибок" : kind === "grammar" ? "Незаконченное повторение грамматики" : "Незаконченное повторение";
    var pageTitle = kind === "mistakes" ? "Разбор ошибок" : kind === "grammar" ? "Повторение грамматики" : "Повторение";
    return el("div", { class: "resume-note" },
      el("span", { class: "resume-icon", html: icon("clock") }),
      el("div", {},
        el("b", { text: title }),
        el("p", { class: "small", text: "Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." })
      ),
      el("button", {
        type: "button", class: "btn btn-secondary btn-sm",
        onclick: function () { V.app.show(renderSession(session, true), pageTitle); }
      }, "Продолжить"),
      el("button", {
        type: "button", class: "btn btn-ghost btn-sm",
        onclick: function () { V.session.clear(session); V.app.renderNow(); }
      }, "Сбросить")
    );
  }

  function boxChart() {
    var counts = V.store.srsBoxCounts();
    var total = counts.reduce(function (a, b) { return a + b; }, 0);
    var max = Math.max.apply(null, counts) || 1;
    var card = el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Коробки повторения" }),
      el("p", { class: "small muted", text: total ? "Чем дальше коробка, тем реже слово возвращается." : "Слова появятся после первого урока." }),
      el("div", { class: "box-chart" })
    );
    counts.forEach(function (n, i) {
      card.lastChild.appendChild(el("div", { class: "box-row" },
        el("span", { class: "box-label", text: BOX_LABELS[i] }),
        el("span", { class: "box-bar" }, el("i", { style: { width: Math.round(n / max * 100) + "%" } })),
        el("span", { class: "box-count", text: String(n) })
      ));
    });
    return card;
  }

  function mistakePreview() {
    var state = V.store.get();
    var items = Object.keys(state.mistakes).map(function (id) {
      return { id: id, ex: V.course.exerciseById(id), state: state.mistakes[id] };
    }).filter(function (x) { return x.ex; });
    items.sort(function (a, b) { return a.state.last < b.state.last ? 1 : -1; });
    var card = el("section", { class: "card card-pad review-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Работа над ошибками" }),
          el("div", { class: "card-title", text: items.length ? items.length + " " + U.plural(items.length, "задание", "задания", "заданий") : "Ошибок нет" })
        ),
        el("span", { class: "card-icon", html: icon("lightbulb") })
      )
    );
    if (!items.length) {
      card.appendChild(el("p", { class: "card-text", text: "Ошибки из уроков будут собираться здесь. Правильный ответ в этом режиме убирает задание из списка." }));
    } else {
      var list = el("div", { class: "mistake-preview-list" });
      items.slice(0, 4).forEach(function (x) {
        var lessonId = x.ex.id.split("-e")[0];
        list.appendChild(el("div", { class: "mistake-preview" },
          el("span", { class: "mistake-preview-count", text: "×" + x.state.count }),
          el("span", { class: "mistake-preview-body" },
            el("b", { text: x.ex.prompt }),
            el("small", { text: (V.course.lessonById(lessonId) || {}).title || "Задание" })
          )
        ));
      });
      card.appendChild(list);
      card.appendChild(el("p", { class: "card-note", text: "Ошибки войдут в общий план на сегодня." }));
    }
    return card;
  }

  function grammarCard() {
    var due = V.store.grammarDueCount();
    var state = V.store.get();
    var known = Object.keys(state.exercises).filter(function (id) {
      var ex = state.exercises[id];
      return ex && ex.box >= 3 && !!V.course.exerciseById(id);
    }).length;
    return el("section", { class: "card card-pad review-card" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Правила" }),
          el("div", { class: "card-title", text: due ? due + " " + U.plural(due, "задание пора повторить", "задания пора повторить", "заданий пора повторить") : "Всё повторено" })
        ),
        el("span", { class: "card-icon", html: icon("layers") })
      ),
      el("p", { class: "card-text", text: due ? "Задания возвращаются через 1, 2, 4, 7, 15 и 30 дней — так же, как слова. Они войдут в план на сегодня." : "Пройдите урок или тренировку — задания начнут возвращаться по расписанию." }),
      known ? el("p", { class: "card-note", text: "Закреплено заданий: " + known + "." }) : null
    );
  }

  function render() {
    var state = V.store.get();
    var due = V.store.dueCount();
    var grammarDue = V.store.grammarDueCount();
    var mistakesCount = Object.keys(state.mistakes).filter(function (id) { return !!V.course.exerciseById(id); }).length;
    var dueTotal = due + grammarDue;
    var total = V.store.srsCount();
    var known = V.store.srsKnown();
    var nextDue = V.store.nextDueText();
    var plan = V.planner ? V.planner.buildPlan() : null;
    var planHas = !!(plan && plan.items && plan.items.length);
    var savedReview = V.session.load("review", "review");
    var savedMistakes = V.session.load("mistakes", "mistakes");
    var savedGrammar = V.session.load("grammar", "grammar");

    var root = el("div", { class: "review-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Память",
      title: "Повторение",
      sub: "Слова и задания возвращаются через 1, 2, 4, 7, 15 и 30 дней. Ошибка сбрасывает в начало, правильный ответ двигает дальше.",
      actions: el("a", { class: "btn btn-secondary", href: "#/dictionary" }, "Словарь", el("span", { html: icon("arrow-right") }))
    }));

    if (savedReview) root.appendChild(resumeCard("review", savedReview));
    if (savedGrammar) root.appendChild(resumeCard("grammar", savedGrammar));
    if (savedMistakes) root.appendChild(resumeCard("mistakes", savedMistakes));

    root.appendChild(el("div", { class: "review-stats" },
      V.ui.statTile("Пора повторить", dueTotal, nextDue ? "Ближайшее: " + U.formatDate(nextDue) : "Всё повторено", "repeat"),
      V.ui.statTile("Можно начать сегодня", V.store.newLimitRemaining ? V.store.newLimitRemaining() : 0, "до 5 новых слов в день", "spark"),
      V.ui.statTile("Знакомо", known, "Уверенно узнаёте", "check"),
      V.ui.statTile("Всего в повторении", total, "Включая знакомые", "book")
    ));

    var grid = el("div", { class: "review-layout" });
    var main = el("div", { class: "review-main" });

    var breakdownParts = [];
    if (due > 0) breakdownParts.push(due + " " + U.plural(due, "слово", "слова", "слов"));
    if (grammarDue > 0) breakdownParts.push(grammarDue + " " + U.plural(grammarDue, "правило", "правила", "правил"));
    if (mistakesCount > 0) breakdownParts.push(mistakesCount + " " + U.plural(mistakesCount, "ошибка", "ошибки", "ошибок"));

    var dueCard = el("section", { class: "card card-pad review-due" },
      el("div", { class: "due-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Занятие на сегодня" }),
          el("div", { class: "due-number", text: String(dueTotal) }),
          el("p", { class: "due-label", text: dueTotal ? U.plural(dueTotal, "задание пора повторить", "задания пора повторить", "заданий пора повторить") : (planHas ? "Повторение закрыто, в плане новые слова" : "На сегодня всё повторено") })
        ),
        el("span", { class: "due-icon", html: icon("repeat") })
      ),
      dueTotal && breakdownParts.length ? el("p", { class: "due-breakdown", text: breakdownParts.join(" · ") }) : null,
      el("p", { class: "card-text", text: dueTotal ? "Слова, правила, прошлые ошибки и новые слова соберутся в один план на сегодня." : planHas ? "Сегодня в плане новые слова и задания — начните занятие." : nextDue ? "Следующее слово вернётся " + U.formatDate(nextDue) + ". Можно потренироваться заранее." : "Добавьте слова из уроков или словаря." }),
      el("div", { class: "due-actions" },
        el("button", {
          type: "button", class: "btn btn-primary btn-lg", disabled: planHas ? null : true,
          onclick: function () { V.screens.practice.startToday(); }
        }, "Начать по плану", el("span", { html: icon("arrow-right") }))
      )
    );
    main.appendChild(dueCard);

    main.appendChild(grammarCard());

    if (mistakesCount) main.appendChild(mistakePreview());

    main.appendChild(el("details", { class: "card card-pad review-how" },
      el("summary", { class: "dash-more-summary" },
        el("span", { class: "card-kicker", text: "Как это работает" }),
        el("span", { class: "dash-more-icon", html: icon("chevron-down") })
      ),
      el("div", { class: "how-grid" },
        el("div", {}, el("b", { text: "1. Ответили верно" }), el("p", { class: "small muted", text: "Слово переходит в следующую коробку и возвращается позже." })),
        el("div", {}, el("b", { text: "2. Ошиблись" }), el("p", { class: "small muted", text: "Слово возвращается в начало — завтра." })),
        el("div", {}, el("b", { text: "3. Несколько подходов" }), el("p", { class: "small muted", text: "Слово считается знакомым после третьей коробки и верного воспроизведения." }))
      )
    ));

    var aside = el("aside", { class: "review-aside" });
    aside.appendChild(boxChart());
    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Где взять слова" }),
      el("p", { class: "small muted", text: "Слова из уроков и словаря попадают в очередь и постепенно входят в план — до 5 новых слов в день." }),
      el("a", { class: "btn btn-secondary btn-block", href: "#/dictionary" }, "Открыть словарь")
    ));

    grid.appendChild(main);
    grid.appendChild(aside);
    root.appendChild(grid);
    return root;
  }

  function renderSession(session, resumed) {
    var isMistakes = session.kind === "mistakes";
    var isGrammar = session.kind === "grammar";
    if (typeof session.meta.startXp !== "number") session.meta.startXp = V.store.get().xp;
    V.session.save(session);
    var resolved = {};
    var page = el("div", { class: "review-session" });    if (resumed) {
      page.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {}, el("b", { text: "Продолжаем" }), el("p", { class: "small", text: "Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." }))
      ));
    }
    var mount = el("div", { class: "runner-mount" });
    page.appendChild(mount);

    V.runner.start({
      session: session,
      mount: mount,
      context: {
        kind: session.kind,
        title: isMistakes ? "Работа над ошибками" : isGrammar ? "Повторение грамматики" : "Повторение слов",
        allowHints: false,
        onFirstAnswer: function (res, item) {
          if (isMistakes || isGrammar) {
            V.store.recordAnswer({ exerciseId: item.id, lessonId: null, skill: item.skill, correct: res.ok });
            if (res.ok) { V.store.resolveMistake(item.id); resolved[item.id] = true; }
            else if (isGrammar) V.store.addMistake(item.id, res.given);
          } else {
            V.store.recordReview(item.wordId, res.ok, { mode: item.mode || item.type });
            if (res.ok) resolved[item.wordId] = true;
          }
        },
        onRetrySuccess: function (res, item) {
          if (isMistakes || isGrammar) { V.store.resolveMistake(item.id); resolved[item.id] = true; }
        },
        onExit: function () {
          V.session.save(session);
          V.ui.confirm({
            title: isMistakes ? "Выйти из разбора?" : isGrammar ? "Выйти из повторения грамматики?" : "Выйти из повторения?",
            body: "Ответы сохранятся. Можно продолжить позже с этого же вопроса.",
            confirmLabel: "Выйти",
            cancelLabel: "Остаться"
          }).then(function (ok) { if (ok) V.app.renderNow(); });
        },
        onFinish: function (finished) {
          var xpGain = V.store.get().xp - session.meta.startXp;
          var percent = V.session.percent(finished);
          if (!isMistakes) {
            if (isGrammar) V.store.logPractice(percent, xpGain, "Повторение грамматики");
            else V.store.logReview(percent, V.session.correctCount(finished), V.session.scorableTotal ? V.session.scorableTotal(finished) : finished.items.length, xpGain);
          }
          V.achievements.sync();
          V.app.show(isMistakes ? renderMistakeSummary(finished, resolved, xpGain) : isGrammar ? renderGrammarSummary(finished, xpGain) : renderReviewSummary(finished, xpGain), "Итог повторения");
        }
      }
    });
    return page;
  }

  function renderReviewSummary(session, xpGain) {
    var percent = V.session.percent(session);
    var correct = V.session.correctCount(session);
    var total = V.session.scorableTotal ? V.session.scorableTotal(session) : session.items.length;
    var due = V.store.dueCount();
    var nextDue = V.store.nextDueText();
    var page = el("div", { class: "result-page" });
    page.appendChild(el("section", { class: "result-hero card is-passed" },
      V.ui.ring(percent, correct + "/" + total, "верно", { size: 132, label: "Результат повторения" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: "Повторение слов" }),
        el("h1", { text: due ? "Подход завершён" : "Очередь на сегодня закрыта" }),
        el("p", { class: "result-sub", text: due ? "Осталось " + due + " " + U.plural(due, "слово", "слова", "слов") + " — они войдут в следующий план." : nextDue ? "Следующее слово вернётся " + U.formatDate(nextDue) + "." : "Слов в повторении пока нет." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + xpGain + " опыта", "accent", "spark"),
          V.ui.badge(correct + " из " + total + " верно", "success", "check")
        )
      )
    ));
    var actions = el("div", { class: "result-actions" });
    actions.appendChild(el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: function () { V.app.renderNow(); } }, "К повторению", el("span", { html: icon("arrow-right") })));
    actions.appendChild(el("a", { class: "btn btn-secondary", href: "#/dictionary" }, "В словарь"));
    page.appendChild(actions);
    return page;
  }

  function renderGrammarSummary(session, xpGain) {
    var percent = V.session.percent(session);
    var correct = V.session.correctCount(session);
    var due = V.store.grammarDueCount();
    var page = el("div", { class: "result-page" });
    page.appendChild(el("section", { class: "result-hero card is-passed" },
      V.ui.ring(percent, correct + "/" + session.items.length, "верно", { size: 132, label: "Результат повторения грамматики" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: "Повторение грамматики" }),
        el("h1", { text: due ? "Подход завершён" : "Задания на сегодня закрыты" }),
        el("p", { class: "result-sub", text: due ? "Осталось " + due + " " + U.plural(due, "задание", "задания", "заданий") + " — они войдут в следующий план." : "Следующее задание вернётся позже — по расписанию." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + xpGain + " опыта", "accent", "spark"),
          V.ui.badge(correct + " из " + session.items.length + " верно", "success", "check")
        )
      )
    ));
    var actions = el("div", { class: "result-actions" });
    actions.appendChild(el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: function () { V.app.renderNow(); } }, "К повторению", el("span", { html: icon("arrow-right") })));
    actions.appendChild(el("a", { class: "btn btn-secondary", href: "#/stats" }, "К статистике"));
    page.appendChild(actions);
    return page;
  }

  function renderMistakeSummary(session, resolved, xpGain) {
    var done = Object.keys(resolved).length;
    var left = Object.keys(V.store.get().mistakes).length;
    var page = el("div", { class: "result-page" });
    page.appendChild(el("section", { class: "result-hero card " + (left ? "is-failed" : "is-passed") },
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: "Работа над ошибками" }),
        el("h1", { text: left ? "Часть ошибок осталась" : "Ошибки разобраны" }),
        el("p", { class: "result-sub", text: done ? "Снято с повтора: " + done + ". Осталось: " + left + "." : "Пока ни одно задание не снято — они вернутся в следующий план." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + xpGain + " опыта", "accent", "spark"),
          V.ui.badge("Снято: " + done, done ? "success" : "neutral", "check")
        )
      )
    ));
    var actions = el("div", { class: "result-actions" });
    actions.appendChild(el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: function () { V.app.renderNow(); } }, "К повторению", el("span", { html: icon("arrow-right") })));
    page.appendChild(actions);
    return page;
  }

  V.screens = V.screens || {};
  V.screens.review = { render: render };
})();
