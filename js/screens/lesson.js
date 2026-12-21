/* Верста — урок, проверка и результат */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function levelCode(id) {
    var l = V.course.levelById(id);
    return l ? l.code : "";
  }

  function breadcrumb(levelId, label) {
    var level = V.course.levelById(levelId);
    return el("nav", { class: "breadcrumb", "aria-label": "Путь" },
      el("a", { href: "#/course/" + levelId }, level ? "Классы " + V.course.levelLabel(level) : "Курс"),
      el("span", { class: "breadcrumb-sep", text: "/" }),
      el("span", { text: label })
    );
  }

  function lockedPage(title, text, levelId) {
    return el("div", { class: "lesson-page" },
      breadcrumb(levelId || "a1", title),
      el("section", { class: "locked-page card card-pad" },
        el("span", { class: "locked-page-icon", html: icon("lock") }),
        el("h1", { text: "Пока закрыто" }),
        el("p", { class: "muted", text: text }),
        el("a", { class: "btn btn-primary", href: "#/course/" + (levelId || "") }, "Вернуться к карте", el("span", { html: icon("arrow-right") }))
      )
    );
  }

  function missingPage() {
    return el("div", { class: "lesson-page" },
      el("section", { class: "locked-page card card-pad" },
        el("span", { class: "locked-page-icon", html: icon("info") }),
        el("h1", { text: "Урок не найден" }),
        el("p", { class: "muted", text: "Возможно, ссылка устарела. Откройте карту курса и выберите урок." }),
        el("a", { class: "btn btn-primary", href: "#/course" }, "К карте курса")
      )
    );
  }

  function theoryBlock(block) {
    return el("section", { class: "theory-block" },
      el("h2", { text: block.title }),
      block.text ? el("p", { class: "theory-text", text: block.text }) : null,
      block.formula ? el("div", { class: "formula", text: block.formula }) : null,
      block.bullets && block.bullets.length ? el("ul", { class: "theory-list" },
        block.bullets.map(function (b) { return el("li", { text: b }); })
      ) : null
    );
  }

  function exampleCard(ex, lessonId, index) {
    return el("article", { class: "example-card" },
      el("div", { class: "example-main" },
        el("p", { class: "example-en", lang: "en", text: ex.en }),
        el("p", { class: "example-ru", text: ex.ru }),
        ex.note ? el("p", { class: "example-note", text: ex.note }) : null
      ),
      V.ui.audioButton("example." + lessonId + "." + index, ex.en, { ariaLabel: "Прослушать пример: " + ex.en })
    );
  }

  function mistakeRow(m) {
    return el("div", { class: "mistake-row" },
      el("div", { class: "mistake-line mistake-wrong" },
        el("span", { class: "mistake-label", html: icon("close") + " Неверно" }),
        el("span", { class: "mistake-text", lang: "en", text: m.wrong })
      ),
      el("div", { class: "mistake-line mistake-right" },
        el("span", { class: "mistake-label", html: icon("check") + " Верно" }),
        el("span", { class: "mistake-text", lang: "en", text: m.right })
      ),
      el("p", { class: "mistake-why", text: m.why })
    );
  }

  function vocabAside(lesson) {
    var words = V.course.vocabForLesson(lesson);
    if (!words.length) return null;
    var box = el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Слова урока" }),
      el("div", { class: "lesson-vocab" })
    );
    words.forEach(function (w) {
      box.lastChild.appendChild(el("div", { class: "lesson-vocab-row" },
        el("div", { class: "lesson-vocab-text" },
          el("b", { lang: "en", text: w.word }),
          el("span", { class: "ipa", text: w.transcription }),
          w.ru ? el("span", { class: "ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null,
          el("small", { text: w.translation })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word })
      ));
    });
    return box;
  }

  function renderTheory(lesson) {
    var state = V.store.get();
    var st = V.store.lessonState(lesson.id);
    var level = V.course.levelById(lesson.level);
    var words = V.course.vocabForLesson(lesson);

    var page = el("div", { class: "lesson-page" });
    page.appendChild(breadcrumb(lesson.level, lesson.title));

    var head = el("header", { class: "lesson-head" },
      el("div", { class: "lesson-head-text" },
        el("div", { class: "inline lesson-tags" },
          V.ui.badge("Урок " + V.course.lessonNumber(lesson.id), "neutral"),
          V.ui.badge(level ? "Классы " + V.course.levelLabel(level) + " · " + level.cefr : "", "primary"),
          st && st.mastered ? V.ui.badge("Пройден · " + st.best + "%", "success", "check") : null
        ),
        el("h1", { text: lesson.title }),
        el("p", { class: "lesson-subtitle", text: lesson.subtitle }),
        el("div", { class: "lesson-goal" },
          el("span", { class: "lesson-goal-icon", html: icon("target") }),
          el("div", {}, el("small", { text: "Цель урока" }), el("p", { text: lesson.goal }))
        ),
        el("div", { class: "lesson-meta-row" },
          el("span", { class: "inline" }, el("span", { html: icon("layers") }), "10 заданий"),
          el("span", { class: "inline" }, el("span", { html: icon("clock") }), "~" + lesson.minutes + " мин"),
          el("span", { class: "inline" }, el("span", { html: icon("book") }), words.length + " слов")
        )
      )
    );
    page.appendChild(head);

    var layout = el("div", { class: "lesson-layout" });
    var main = el("div", { class: "lesson-main" });

    var theory = el("section", { class: "theory", id: "rule", tabindex: "-1" });
    lesson.theory.forEach(function (block) { theory.appendChild(theoryBlock(block)); });
    main.appendChild(theory);

    main.appendChild(el("section", { class: "lesson-section" },
      el("div", { class: "section-head" },
        el("h2", { text: "Примеры" }),
        el("p", { class: "muted small", text: "Нажмите на значок звука, чтобы услышать фразу." })
      ),
      el("div", { class: "example-list" },
        lesson.examples.map(function (ex, i) { return exampleCard(ex, lesson.id, i); })
      )
    ));

    main.appendChild(el("section", { class: "lesson-section" },
      el("div", { class: "section-head" }, el("h2", { text: "Частые ошибки" })),
      el("div", { class: "mistake-list" }, lesson.mistakes.map(mistakeRow))
    ));

    var savedLesson = V.session.load("lesson", lesson.id);
    var startBar = el("div", { class: "lesson-start-bar card" },
      el("div", {},
        el("b", { text: savedLesson ? "Продолжить урок" : st && st.mastered ? "Повторить урок" : "Готовы попробовать?" }),
        el("p", { class: "muted small", text: savedLesson ? "Незаконченная практика сохранена — можно вернуться к ней." : "10 заданий: сначала практика с подсказками, затем три проверочных." })
      ),
      el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: primaryAction }, savedLesson ? "Продолжить практику" : st && st.mastered ? "Пройти заново" : "Начать практику", el("span", { html: icon("arrow-right") }))
    );
    main.appendChild(startBar);

    var aside = el("aside", { class: "lesson-aside" });
    var plan = el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "План урока" }),
      el("ol", { class: "lesson-plan" },
        el("li", {}, el("span", { class: "plan-num", text: "1" }), el("span", {}, el("b", { text: "Теория" }), el("small", { text: "Короткое объяснение и примеры" }))),
        el("li", {}, el("span", { class: "plan-num", text: "2" }), el("span", {}, el("b", { text: "Практика" }), el("small", { text: "7 заданий с подсказками" }))),
        el("li", {}, el("span", { class: "plan-num", text: "3" }), el("span", {}, el("b", { text: "Проверка" }), el("small", { text: "3 задания без подсказок" })))
      )
    );
    plan.appendChild(el("button", {
      type: "button", class: "btn btn-primary btn-block aside-cta",
      onclick: primaryAction
    }, savedLesson ? "Продолжить практику" : st && st.mastered ? "Пройти заново" : "Начать практику", el("span", { html: icon("arrow-right") })));
    aside.appendChild(plan);
    var va = vocabAside(lesson);
    if (va) aside.appendChild(va);

    layout.appendChild(main);
    layout.appendChild(aside);
    page.appendChild(layout);

    try {
      if (window.sessionStorage.getItem("versta.ruleTarget") === lesson.id) {
        window.sessionStorage.removeItem("versta.ruleTarget");
        setTimeout(function () {
          var rule = document.getElementById("rule");
          if (rule) {
            var root = document.documentElement;
            var prev = root.style.scrollBehavior;
            root.style.scrollBehavior = "auto";
            window.scrollTo(0, rule.getBoundingClientRect().top + window.scrollY - 76);
            root.style.scrollBehavior = prev;
            try { rule.focus({ preventScroll: true }); } catch (e) {}
          }
        }, 80);
      }
    } catch (e) {}

    function primaryAction() {
      if (savedLesson) {
        V.app.show(renderPractice(lesson, savedLesson, { resumed: true }), lesson.title + " · практика");
        return;
      }
      startPractice();
    }

    function startPractice() {
      V.store.markTheorySeen(lesson.id);
      var words = V.course.vocabForLesson(lesson);
      if (words.length && !V.store.isLessonComplete(lesson.id)) {
        V.app.show(renderWordsPreview(lesson), lesson.title + " · слова");
        return;
      }
      launchPractice(lesson);
    }

    function launchPractice(lessonToStart) {
      var session = V.session.buildLesson(lessonToStart);
      session.meta.startXp = V.store.get().xp;
      V.session.save(session);
      V.app.show(renderPractice(lessonToStart, session, { resumed: false }), lessonToStart.title + " · практика");
    }

    return page;
  }

  function renderWordsPreview(lesson) {
    var words = V.course.vocabForLesson(lesson);
    var level = V.course.levelById(lesson.level);
    var page = el("div", { class: "lesson-page words-preview" });
    page.appendChild(breadcrumb(lesson.level, lesson.title));
    page.appendChild(V.ui.pageHeader({
      kicker: "Сначала слова",
      title: "Слова урока",
      sub: "Это слова, которые встретятся в упражнениях. Послушайте и прочитайте перевод — потом начнём практику.",
      actions: el("span", { class: "small muted", text: words.length + " " + U.plural(words.length, "слово", "слова", "слов") })
    }));

    var list = el("div", { class: "words-preview-list" });
    words.forEach(function (w) {
      list.appendChild(el("div", { class: "words-preview-row" },
        el("div", { class: "words-preview-text" },
          el("b", { lang: "en", text: w.word }),
          el("span", { class: "ipa", text: w.transcription }),
          w.ru ? el("span", { class: "ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null,
          el("span", { class: "words-preview-translation", text: w.translation })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать " + w.word })
      ));
    });
    page.appendChild(list);

    var startWrap = el("div", { class: "words-preview-start" },
      el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () {
        var session2 = V.session.buildLesson(lesson);
        session2.meta.startXp = V.store.get().xp;
        V.session.save(session2);
        V.app.show(renderPractice(lesson, session2, { resumed: false }), lesson.title + " · практика");
      }
      }, "Запомнил, начать", el("span", { html: icon("arrow-right") })),
      el("button", {
        type: "button", class: "btn btn-ghost",
        onclick: function () {
          var target = "#/lesson/" + lesson.id;
          if (location.hash === target) V.app.renderNow();
          else location.hash = target;
        }
      }, "Сначала теория")
    );
    page.appendChild(startWrap);
    return page;
  }

  function renderPractice(lesson, session, opts) {
    var isCheckpoint = session.kind === "checkpoint";
    if (typeof session.meta.startXp !== "number") session.meta.startXp = V.store.get().xp;
    V.session.save(session);
    var page = el("div", { class: "lesson-page practice-page" });
    if (opts && opts.resumed) {
      page.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {},
          el("b", { text: "Продолжаем занятие" }),
          el("p", { class: "small", text: "Ответы сохранены. Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." })
        ),
        el("button", {
          type: "button", class: "btn btn-ghost btn-sm",
          onclick: function () {
            V.ui.confirm({
              title: "Начать урок заново?",
              body: "Текущие ответы этой попытки сбросятся. Ранее сохранённый прогресс останется.",
              confirmLabel: "Начать заново",
              danger: true
            }).then(function (ok) {
              if (!ok) return;
              V.session.clear(session);
              var fresh = isCheckpoint ? V.session.buildCheckpoint(V.course.moduleById(session.id)) : V.session.buildLesson(lesson);
              V.session.save(fresh);
              V.app.show(renderPractice(lesson, fresh, { resumed: false }), (isCheckpoint ? "Проверка" : lesson.title) + " · практика");
            });
          }
        }, "Начать заново")
      ));
    }

    var mount = el("div", { class: "runner-mount" });
    page.appendChild(mount);

    V.runner.start({
      session: session,
      mount: mount,
      context: {
        kind: session.kind,
        title: isCheckpoint ? "Проверка уровня" : lesson.title,
        allowHints: !isCheckpoint,
        onFirstAnswer: function (res, item) {
          V.store.recordAnswer({
            exerciseId: item.id,
            lessonId: isCheckpoint ? null : lesson.id,
            skill: item.skill,
            correct: res.ok
          });
          if (V.mastery) V.mastery.recordItem(item, res);
          if (res.ok) V.store.resolveMistake(item.id);
          else V.store.addMistake(item.id, res.given);
        },
        onRetrySuccess: function (res, item) {
          if (session.kind === "mistakes") V.store.resolveMistake(item.id);
        },
        onExit: function () {
          var finishExit = function () {
            V.session.save(session);
            location.hash = "#/course/" + lesson.level;
          };
          if (!session.results.length) { finishExit(); return; }
          V.ui.confirm({
            title: "Выйти из урока?",
            body: "Ответы сохранятся. Вы сможете продолжить с этого же вопроса.",
            confirmLabel: "Выйти",
            cancelLabel: "Остаться"
          }).then(function (ok) { if (ok) finishExit(); });
        },
        onFinish: function (finished) { finishSession(lesson, finished); }
      }
    });

    return page;
  }

  function finishSession(lesson, session) {
    var percent = V.session.percent(session);
    var correct = V.session.correctCount(session);
    var total = session.items.length;
    var isCheckpoint = session.kind === "checkpoint";
    var startXp = typeof session.meta.startXp === "number" ? session.meta.startXp : V.store.get().xp;
    var outcome;

    if (isCheckpoint) {
      outcome = V.store.completeCheckpoint(lesson.id, { percent: percent, correct: correct, total: total });
    } else {
      outcome = V.store.completeLesson(lesson.id, { percent: percent, correct: correct, total: total });
    }
    var xpGain = V.store.get().xp - startXp;
    var fresh = V.achievements.sync();
    var result = renderResult(lesson, session, {
      percent: percent, correct: correct, total: total,
      xpGain: xpGain, outcome: outcome || {}, fresh: fresh, isCheckpoint: isCheckpoint
    });
    V.app.show(result, "Результат");
  }

  function renderResult(lesson, session, data) {
    var passed = data.percent >= 70;
    var level = V.course.levelById(lesson.level);
    var next = V.store.nextStep();
    var page = el("div", { class: "result-page" });
    page.appendChild(breadcrumb(lesson.level, data.isCheckpoint ? "Проверка" : "Результат"));

    var title = data.isCheckpoint ? (passed ? "Проверка пройдена" : "Проверка не засчитана") : (passed ? "Урок пройден" : "Нужно ещё немного");
    var sub = passed
      ? (data.percent === 100 ? "Ни одной ошибки. Отличная точность." : "Результат засчитан. Ошибки попали в работу над ошибками.")
      : "Для зачёта нужно 70%. Посмотрите разбор и попробуйте снова — материал останется в повторении.";

    var hero = el("section", { class: "result-hero card " + (passed ? "is-passed" : "is-failed") },
      V.ui.ring(data.percent, data.percent + "%", "результат", { size: 132, label: "Результат" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: data.isCheckpoint ? "Проверка уровня " + levelCode(lesson.level) : "Урок " + V.course.lessonNumber(lesson.id) }),
        el("h1", { text: title }),
        el("p", { class: "result-sub", text: sub }),
        el("div", { class: "result-badges" },
          V.ui.badge(data.correct + " из " + data.total + " верно", passed ? "success" : "danger", passed ? "check" : "close"),
          data.outcome && data.outcome.firstMastery ? V.ui.badge("Засчитано впервые", "primary", "flag") : null,
          data.outcome && data.outcome.leveledUp ? V.ui.badge("Новый уровень " + data.outcome.level, "accent", "spark") : null
        )
      ),
      el("div", { class: "result-stats" },
        el("div", {}, el("b", { text: "+" + data.xpGain }), el("small", { text: "опыта" })),
        el("div", {}, el("b", { text: data.correct }), el("small", { text: "верных" })),
        el("div", {}, el("b", { text: data.total - data.correct }), el("small", { text: U.plural(data.total - data.correct, "ошибка", "ошибки", "ошибок") }))
      )
    );
    page.appendChild(hero);

    if (!data.isCheckpoint && data.outcome && data.outcome.newWords) {
      page.appendChild(el("div", { class: "result-note" },
        el("span", { html: icon("repeat") }),
        el("span", { text: "В повторение добавлено " + data.outcome.newWords + " " + U.plural(data.outcome.newWords, "слово", "слова", "слов") + "." })
      ));
    }

    if (data.fresh && data.fresh.length) {
      var achBox = el("section", { class: "result-achievements card card-pad" },
        el("p", { class: "card-kicker", text: "Новое достижение" }),
        el("div", { class: "ach-mini-list" },
          data.fresh.map(function (a) {
            return el("span", { class: "ach-mini" },
              el("span", { class: "ach-mini-icon", html: icon(a.icon) }),
              el("span", { text: a.title })
            );
          })
        )
      );
      page.appendChild(achBox);
    }

    var wrong = session.results.filter(function (r) { return !r.ok; });
    if (wrong.length) {
      var review = el("section", { class: "result-review card card-pad" },
        el("div", { class: "card-head" },
          el("div", {}, el("p", { class: "card-kicker", text: "Разбор" }), el("div", { class: "card-title", text: wrong.length + " " + U.plural(wrong.length, "ошибка", "ошибки", "ошибок") + " в этой попытке" }))
        ),
        el("div", { class: "result-wrong-list" })
      );
      wrong.forEach(function (r) {
        var ex = V.course.exerciseById(r.exerciseId);
        if (!ex) return;
        review.lastChild.appendChild(el("div", { class: "result-wrong" },
          el("p", { class: "result-wrong-prompt", text: ex.prompt }),
          el("p", { class: "result-wrong-given" },
            el("span", { text: "Ваш ответ: " }),
            el("span", { text: r.given || "—" })
          ),
          el("p", { class: "result-wrong-answer" },
            el("span", { text: "Верно: " }),
            el("span", { lang: "en", text: ex.answer })
          ),
          el("p", { class: "result-wrong-why", text: ex.explain })
        ));
      });
      page.appendChild(review);
    }

    var actions = el("section", { class: "result-actions" });
    if (passed) {
      if (next && next.kind === "lesson" && next.lesson.id !== lesson.id) {
        actions.appendChild(el("a", { class: "btn btn-primary btn-lg", href: "#/lesson/" + next.lesson.id },
          "Следующий урок", el("span", { html: icon("arrow-right") })
        ));
        actions.appendChild(el("p", { class: "result-next-title", text: next.lesson.title }));
      } else if (next && next.kind === "checkpoint") {
        actions.appendChild(el("a", { class: "btn btn-accent btn-lg", href: "#/checkpoint/" + next.module.id },
          "Пройти проверку " + levelCode(next.module.level), el("span", { html: icon("arrow-right") })
        ));
      } else if (next && next.kind === "review") {
        actions.appendChild(el("a", { class: "btn btn-primary btn-lg", href: "#/review" }, "К повторению слов", el("span", { html: icon("repeat") })));
      } else {
        actions.appendChild(el("a", { class: "btn btn-primary btn-lg", href: "#/course/" + lesson.level }, "К карте курса"));
      }
    } else {
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () {
          var freshSession;
          if (data.isCheckpoint) freshSession = V.session.buildCheckpoint(V.course.moduleById(lesson.id));
          else freshSession = V.session.buildLesson(lesson);
          V.session.save(freshSession);
          V.app.show(renderPractice(lesson, freshSession, { resumed: false }), (data.isCheckpoint ? "Проверка" : lesson.title) + " · практика");
        }
      }, "Пройти ещё раз", el("span", { html: icon("repeat") })));
    }

    var secondaryHref = data.isCheckpoint ? "#/course/" + lesson.level : "#/lesson/" + lesson.id;
    var secondaryLabel = data.isCheckpoint ? "К карте курса" : "К теории";
    actions.appendChild(el("a", { class: "btn btn-secondary", href: secondaryHref }, secondaryLabel));
    if (passed) {
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-ghost",
        onclick: function () {
          var freshSession = data.isCheckpoint ? V.session.buildCheckpoint(V.course.moduleById(lesson.id)) : V.session.buildLesson(lesson);
          V.session.save(freshSession);
          V.app.show(renderPractice(lesson, freshSession, { resumed: false }), (data.isCheckpoint ? "Проверка" : lesson.title) + " · практика");
        }
      }, "Пройти ещё раз"));
      actions.appendChild(el("a", { class: "btn btn-ghost", href: "#/course/" + lesson.level }, "К карте курса"));
    }
    page.appendChild(actions);

    return page;
  }

  function renderCheckpointIntro(mod) {
    var level = V.course.levelById(mod.level);
    var st = V.store.get().checkpoints[mod.id];
    var page = el("div", { class: "lesson-page checkpoint-page" });
    page.appendChild(breadcrumb(mod.level, mod.title));
    page.appendChild(el("header", { class: "checkpoint-head" },
      el("div", { class: "inline lesson-tags" },
        V.ui.badge("Проверка уровня", "accent", "flag"),
        V.ui.badge(level ? "Классы " + V.course.levelLabel(level) + " · " + level.cefr : "", "primary")
      ),
      el("h1", { text: mod.title }),
      el("p", { class: "lesson-subtitle", text: "Десять заданий из пройденных модулей. Без подсказок. Порог — 70%." })
    ));

    var card = el("section", { class: "checkpoint-info card card-pad" },
      el("div", { class: "checkpoint-info-grid" },
        el("div", {}, el("b", { text: "10" }), el("small", { text: "заданий" })),
        el("div", {}, el("b", { text: "70%" }), el("small", { text: "порог" })),
        el("div", {}, el("b", { text: st && st.attempts ? st.best + "%" : "—" }), el("small", { text: "лучший результат" }))
      ),
      el("p", { class: "muted", text: "Задания выбираются из модулей уровня. Если результат ниже 70%, проверка не засчитывается, но прогресс уроков сохраняется. Можно попробовать снова." })
    );
    page.appendChild(card);

    var list = el("section", { class: "checkpoint-sources card card-pad" },
      el("p", { class: "card-kicker", text: "Что проверяем" }),
      el("div", { class: "checkpoint-source-list" })
    );
    V.course.allLessonsOfLevel(mod.level).forEach(function (lesson) {
      list.lastChild.appendChild(el("div", { class: "checkpoint-source-row" },
        el("span", { class: "checkpoint-source-check " + (V.store.isLessonComplete(lesson.id) ? "is-done" : ""), html: icon(V.store.isLessonComplete(lesson.id) ? "check" : "lock") }),
        el("span", {}, el("b", { text: lesson.title }), el("small", { text: lesson.goal }))
      ));
    });
    page.appendChild(list);

    var start = el("button", {
      type: "button", class: "btn btn-accent btn-lg",
      onclick: function () {
        var session = V.session.buildCheckpoint(mod);
        session.meta.startXp = V.store.get().xp;
        V.session.save(session);
        V.app.show(renderPractice(mod, session, { resumed: false }), mod.title);
      }
    }, st && st.attempts ? "Пройти заново" : "Начать проверку", el("span", { html: icon("arrow-right") }));
    page.appendChild(el("div", { class: "checkpoint-start" }, start));
    return page;
  }

  function render(params) {
    if (params && params.checkpointId) {
      var mod = V.course.moduleById(params.checkpointId);
      if (!mod || mod.type !== "checkpoint") return missingPage();
      if (!V.store.isModuleOpen(mod)) {
        return lockedPage(mod.title, "Проверка откроется, когда все уроки уровня будут завершены на 70% и выше.", mod.level);
      }
      var savedCp = V.session.load("checkpoint", mod.id);
      if (savedCp) return renderPractice(mod, savedCp, { resumed: true });
      return renderCheckpointIntro(mod);
    }

    var lesson = V.course.lessonById(params && params.id);
    if (!lesson) return missingPage();
    if (!V.store.isLessonUnlocked(lesson.id)) {
      var reason = V.screens.course && V.screens.course.lockReason ? V.screens.course.lockReason(lesson) : "Сначала завершите предыдущий урок.";
      return lockedPage(lesson.title, reason, lesson.level);
    }
    var saved = V.session.load("lesson", lesson.id);
    var ruleTarget = null;
    try { ruleTarget = window.sessionStorage.getItem("versta.ruleTarget"); } catch (e) {}
    if (saved && ruleTarget !== lesson.id) return renderPractice(lesson, saved, { resumed: true });
    return renderTheory(lesson);
  }

  V.screens = V.screens || {};
  V.screens.lesson = { render: render };
})();
