/* Верста — интервальное повторение и работа над ошибками */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var BOX_LABELS = ["Новые", "1 день", "2 дня", "4 дня", "7 дней", "15 дней", "30 дней"];

  function resumeCard(kind, session) {
    if (!session) return null;
    return el("div", { class: "resume-note" },
      el("span", { class: "resume-icon", html: icon("clock") }),
      el("div", {},
        el("b", { text: kind === "mistakes" ? "Незаконченный разбор ошибок" : "Незаконченное повторение" }),
        el("p", { class: "small", text: "Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." })
      ),
      el("button", {
        type: "button", class: "btn btn-secondary btn-sm",
        onclick: function () { V.app.show(renderSession(session, true), kind === "mistakes" ? "Разбор ошибок" : "Повторение"); }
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
      card.appendChild(el("div", { class: "card-foot" },
        el("button", {
          type: "button", class: "btn btn-primary btn-block",
          onclick: function () {
            var session = V.session.buildMistakes(items.map(function (x) { return x.id; }));
            if (!session.items.length) { V.ui.toast("Задания не найдены.", "error"); return; }
            V.session.save(session);
            V.app.show(renderSession(session, false), "Разбор ошибок");
          }
        }, "Разобрать ошибки", el("span", { html: icon("arrow-right") }))
      ));
    }
    return card;
  }

  function render() {
    var state = V.store.get();
    var due = V.store.dueCount();
    var newCount = V.store.newWordsCount();
    var total = V.store.srsCount();
    var known = V.store.srsKnown();
    var nextDue = V.store.nextDueText();
    var savedReview = V.session.load("review", "review");
    var savedMistakes = V.session.load("mistakes", "mistakes");
    var mistakesCount = Object.keys(state.mistakes).filter(function (id) { return !!V.course.exerciseById(id); }).length;

    var root = el("div", { class: "review-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Память",
      title: "Повторение",
      sub: "Слова возвращаются через 1, 2, 4, 7, 15 и 30 дней. Ошибка сбрасывает слово в начало, правильный ответ двигает дальше.",
      actions: el("a", { class: "btn btn-secondary", href: "#/dictionary" }, "Словарь", el("span", { html: icon("arrow-right") }))
    }));

    if (savedReview) root.appendChild(resumeCard("review", savedReview));
    if (savedMistakes) root.appendChild(resumeCard("mistakes", savedMistakes));

    root.appendChild(el("div", { class: "review-stats" },
      V.ui.statTile("Пора повторить", due, nextDue ? "Ближайшее: " + U.formatDate(nextDue) : "Очередь пуста", "repeat"),
      V.ui.statTile("Новые слова", newCount, "Ещё не в повторении", "spark"),
      V.ui.statTile("Знакомо", known, "Коробка 3 и дальше", "check"),
      V.ui.statTile("Всего в словаре", total, "Слов в очереди", "book")
    ));

    var grid = el("div", { class: "review-layout" });
    var main = el("div", { class: "review-main" });

    var dueCard = el("section", { class: "card card-pad review-due" },
      el("div", { class: "due-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Очередь" }),
          el("div", { class: "due-number", text: String(due) }),
          el("p", { class: "due-label", text: due ? U.plural(due, "слово пора повторить", "слова пора повторить", "слов пора повторить") : "Слов к повторению нет" })
        ),
        el("span", { class: "due-icon", html: icon("repeat") })
      ),
      el("p", { class: "card-text", text: due ? "Сессия — до 10 слов. Отвечайте честно: от этого зависит, когда слово вернётся." : nextDue ? "Следующее слово вернётся " + U.formatDate(nextDue) + ". Можно потренироваться заранее." : "Добавьте слова из уроков или словаря." }),
      el("div", { class: "due-actions" },
        el("button", {
          type: "button", class: "btn btn-primary btn-lg", disabled: due ? null : true,
          onclick: startDue
        }, "Повторить слова", el("span", { html: icon("arrow-right") })),
        el("button", {
          type: "button", class: "btn btn-secondary", disabled: newCount ? null : true,
          onclick: startNew
        }, "Учить новые"),
        el("button", {
          type: "button", class: "btn btn-ghost", disabled: total ? null : true,
          onclick: startAll
        }, "Свободная тренировка")
      )
    );
    main.appendChild(dueCard);

    main.appendChild(mistakePreview());

    main.appendChild(el("section", { class: "card card-pad review-how" },
      el("p", { class: "card-kicker", text: "Как это работает" }),
      el("div", { class: "how-grid" },
        el("div", {}, el("b", { text: "1. Ответили верно" }), el("p", { class: "small muted", text: "Слово переходит в следующую коробку и возвращается позже." })),
        el("div", {}, el("b", { text: "2. Ошиблись" }), el("p", { class: "small muted", text: "Слово возвращается в начало — завтра." })),
        el("div", {}, el("b", { text: "3. Несколько подходов" }), el("p", { class: "small muted", text: "Слово считается знакомым после третьей коробки." }))
      )
    ));

    var aside = el("aside", { class: "review-aside" });
    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Ваш прогресс" }),
      el("div", { class: "review-side-stats" },
        el("div", {}, el("b", { text: total }), el("small", { text: "слов в очереди" })),
        el("div", {}, el("b", { text: known }), el("small", { text: "знакомы" })),
        el("div", {}, el("b", { text: mistakesCount }), el("small", { text: "ошибок в работе" }))
      )
    ));
    aside.appendChild(boxChart());
    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Где взять слова" }),
      el("p", { class: "small muted", text: "Слова добавляются после уроков. Можно открыть словарь и добавить их вручную." }),
      el("a", { class: "btn btn-secondary btn-block", href: "#/dictionary" }, "Открыть словарь")
    ));

    grid.appendChild(main);
    grid.appendChild(aside);
    root.appendChild(grid);
    return root;

    function startDue() {
      var ids = V.store.dueWords().slice(0, 10);
      var words = ids.map(function (id) { return V.course.vocabById(id); }).filter(Boolean);
      if (!words.length) { V.ui.toast("К повторению пока нет слов.", "info"); return; }
      var session = V.session.buildReview(words);
      V.session.save(session);
      V.app.show(renderSession(session, false), "Повторение слов");
    }

    function startNew() {
      var ids = V.course.vocabulary.filter(function (w) { return !state.srs[w.id]; }).slice(0, 10).map(function (w) { return w.id; });
      if (!ids.length) { V.ui.toast("Все слова уже в повторении.", "info"); return; }
      V.store.addWords(ids);
      var words = ids.map(function (id) { return V.course.vocabById(id); }).filter(Boolean);
      var session = V.session.buildReview(words);
      V.session.save(session);
      V.app.show(renderSession(session, false), "Новые слова");
    }

    function startAll() {
      var ids = U.sample(Object.keys(state.srs), 10);
      var words = ids.map(function (id) { return V.course.vocabById(id); }).filter(Boolean);
      if (!words.length) { V.ui.toast("В повторении пока нет слов.", "info"); return; }
      var session = V.session.buildReview(words);
      V.session.save(session);
      V.app.show(renderSession(session, false), "Свободная тренировка");
    }
  }

  function renderSession(session, resumed) {
    var isMistakes = session.kind === "mistakes";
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
        title: isMistakes ? "Работа над ошибками" : "Повторение слов",
        allowHints: false,
        onFirstAnswer: function (res, item) {
          if (isMistakes) {
            V.store.recordAnswer({ exerciseId: item.id, lessonId: null, skill: item.skill, correct: res.ok });
            if (res.ok) { V.store.resolveMistake(item.id); resolved[item.id] = true; }
          } else {
            V.store.recordReview(item.wordId, res.ok);
            if (res.ok) resolved[item.wordId] = true;
          }
        },
        onRetrySuccess: function (res, item) {
          if (isMistakes) { V.store.resolveMistake(item.id); resolved[item.id] = true; }
        },
        onExit: function () {
          V.session.save(session);
          V.ui.confirm({
            title: isMistakes ? "Выйти из разбора?" : "Выйти из повторения?",
            body: "Ответы сохранятся. Можно продолжить позже с этого же вопроса.",
            confirmLabel: "Выйти",
            cancelLabel: "Остаться"
          }).then(function (ok) { if (ok) V.app.renderNow(); });
        },
        onFinish: function (finished) {
          var xpGain = V.store.get().xp - session.meta.startXp;
          var percent = V.session.percent(finished);
          if (!isMistakes) V.store.logReview(percent, V.session.correctCount(finished), finished.items.length, xpGain);
          V.achievements.sync();
          V.app.show(isMistakes ? renderMistakeSummary(finished, resolved, xpGain) : renderReviewSummary(finished, xpGain), "Итог повторения");
        }
      }
    });
    return page;
  }

  function renderReviewSummary(session, xpGain) {
    var percent = V.session.percent(session);
    var correct = V.session.correctCount(session);
    var due = V.store.dueCount();
    var nextDue = V.store.nextDueText();
    var page = el("div", { class: "result-page" });
    page.appendChild(el("section", { class: "result-hero card is-passed" },
      V.ui.ring(percent, correct + "/" + session.items.length, "верно", { size: 132, label: "Результат повторения" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: "Повторение слов" }),
        el("h1", { text: due ? "Подход завершён" : "Очередь на сегодня закрыта" }),
        el("p", { class: "result-sub", text: due ? "Осталось " + due + " " + U.plural(due, "слово", "слова", "слов") + ". Можно сделать ещё один подход." : nextDue ? "Следующее слово вернётся " + U.formatDate(nextDue) + "." : "Слов в повторении пока нет." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + xpGain + " опыта", "accent", "spark"),
          V.ui.badge(correct + " из " + session.items.length + " верно", "success", "check")
        )
      )
    ));
    var actions = el("div", { class: "result-actions" });
    if (due) {
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () {
          var words = V.store.dueWords().slice(0, 10).map(function (id) { return V.course.vocabById(id); }).filter(Boolean);
          var s = V.session.buildReview(words);
          V.session.save(s);
          V.app.show(renderSession(s, false), "Повторение слов");
        }
      }, "Ещё подход", el("span", { html: icon("repeat") })));
    }
    actions.appendChild(el("button", { type: "button", class: "btn btn-secondary", onclick: function () { V.app.renderNow(); } }, "К повторению"));
    actions.appendChild(el("a", { class: "btn btn-ghost", href: "#/dictionary" }, "В словарь"));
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
        el("p", { class: "result-sub", text: done ? "Снято с повтора: " + done + ". Осталось: " + left + "." : "Пока ни одно задание не снято. Можно попробовать снова." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + xpGain + " опыта", "accent", "spark"),
          V.ui.badge("Снято: " + done, done ? "success" : "neutral", "check")
        )
      )
    ));
    var actions = el("div", { class: "result-actions" });
    if (left) {
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-primary",
        onclick: function () {
          var ids = Object.keys(V.store.get().mistakes);
          var s = V.session.buildMistakes(ids);
          V.session.save(s);
          V.app.show(renderSession(s, false), "Разбор ошибок");
        }
      }, "Разобрать оставшиеся", el("span", { html: icon("arrow-right") })));
    }
    actions.appendChild(el("button", { type: "button", class: "btn btn-secondary", onclick: function () { V.app.renderNow(); } }, "К повторению"));
    page.appendChild(actions);
    return page;
  }

  V.screens = V.screens || {};
  V.screens.review = { render: render };
})();
