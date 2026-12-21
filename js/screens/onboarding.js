/* Верста — первый запуск */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var form = { step: 1, name: "", level: "a1", goal: 20, placement: false };

  function render() {
    var state = V.store.get();
    if (state.profile.onboarded) {
      return el("section", { class: "onb-done" },
        el("div", { class: "onb-done-card card card-pad" },
          el("span", { class: "onb-done-mark", html: icon("flag") }),
          el("p", { class: "page-kicker", text: "Профиль готов" }),
          el("h1", { text: "Ваш маршрут уже настроен" }),
          el("p", { class: "muted", text: "Классы " + (V.course.levelLabel(V.course.levelById(state.profile.level)) || "") + ", цель — " + state.settings.goal + " упражнений в день. Продолжайте с главной панели." }),
          el("div", { class: "inline", style: { marginTop: "20px" } },
            el("a", { class: "btn btn-primary", href: "#/" }, "На главную"),
            el("a", { class: "btn btn-secondary", href: "#/settings" }, "Настройки")
          )
        )
      );
    }

    if (!form.name) form.name = state.profile.name || "";
    if (!form.goal) form.goal = state.settings.goal || 20;

    var root = el("section", { class: "onb" });
    var left = el("div", { class: "onb-intro" },
      el("p", { class: "page-kicker", text: "Английский шаг за шагом" }),
      el("h1", { class: "onb-title", text: "Дойдите до цели маленькими шагами" }),
      el("p", { class: "onb-lead", text: "Короткие уроки, объяснение каждой ошибки и повторение слов в нужный день. Без регистрации: прогресс остаётся в этом браузере." }),
      el("ul", { class: "onb-points" },
        el("li", {}, el("span", { class: "onb-point-icon", html: icon("map") }), el("span", {}, el("b", { text: "Понятный маршрут" }), el("small", { text: "A1 → A2 → B1 → B2 → C1 → C2, от простого к сложному" }))),
        el("li", {}, el("span", { class: "onb-point-icon", html: icon("lightbulb") }), el("span", {}, el("b", { text: "Разбор, а не только балл" }), el("small", { text: "После ответа видно правило и причину ошибки" }))),
        el("li", {}, el("span", { class: "onb-point-icon", html: icon("repeat") }), el("span", {}, el("b", { text: "Память работает" }), el("small", { text: "Слова возвращаются по интервалам" })))
      ),
      el("div", { class: "onb-route", "aria-hidden": "true" },
        el("span", { class: "onb-route-line" }),
        V.course.levels.map(function (level) {
          var current = !form.placement && form.level === level.id;
          return el("span", { class: "onb-route-stop" + (current ? " is-current" : "") }, V.course.levelLabel(level));
        })
      )
    );

    var card = el("div", { class: "onb-card card" });
    card.appendChild(stepper());
    var body = el("div", { class: "onb-body" });
    card.appendChild(body);

    if (form.step === 1) body.appendChild(stepOne());
    else if (form.step === 2) body.appendChild(stepTwo());
    else body.appendChild(stepThree());

    root.appendChild(left);
    root.appendChild(card);

    function draw() {
      var next = render();
      var view = document.getElementById("view");
      if (view) { U.clear(view); view.appendChild(next); }
    }

    function stepper() {
      var steps = [["1", "Знакомство"], ["2", "Уровень"], ["3", "Цель"]];
      var wrap = el("div", { class: "onb-steps", "aria-label": "Шаги настройки" });
      steps.forEach(function (s, i) {
        var n = i + 1;
        wrap.appendChild(el("div", {
          class: "onb-step " + (n < form.step ? "is-done" : n === form.step ? "is-current" : ""),
          "aria-current": n === form.step ? "step" : null
        },
          el("span", { class: "onb-step-num", text: n < form.step ? "✓" : s[0] }),
          el("span", { class: "onb-step-label", text: s[1] })
        ));
      });
      return wrap;
    }

    function stepOne() {
      var input = el("input", {
        type: "text", class: "input", id: "onbName", maxlength: "40",
        placeholder: "Например, Аня", autocomplete: "given-name", value: form.name
      });
      input.addEventListener("input", function () { form.name = input.value; });
      var box = el("div", {},
        el("h2", { text: "Как вас называть?" }),
        el("p", { class: "muted", text: "Имя необязательно. Оно нужно только для приветствия на главной." }),
        el("div", { class: "onb-form" }, V.ui.field("Имя", input, "До 40 символов")),
        el("div", { class: "onb-actions" },
          el("span", { class: "onb-note", text: "Данные не отправляются на сервер." }),
          el("button", { type: "button", class: "btn btn-primary", onclick: function () { form.step = 2; draw(); } }, "Дальше", el("span", { html: icon("arrow-right") }))
        )
      );
      return box;
    }

    function stepTwo() {
      var box = el("div", {},
        el("h2", { text: "С какого класса начать?" }),
        el("p", { class: "muted", text: "Выберите класс или пройдите короткий тест. Потом всё можно поменять в настройках." }),
        el("div", { class: "level-choice", role: "group", "aria-label": "Выбор уровня" })
      );
      V.course.levels.forEach(function (level) {
        var active = !form.placement && form.level === level.id;
        var btn = el("button", {
          type: "button", class: "level-choice-card" + (active ? " is-selected" : ""),
          "aria-pressed": active ? "true" : "false",
          onclick: function () { form.level = level.id; form.placement = false; draw(); }
        },
          el("span", { class: "level-choice-code", text: V.course.levelLabel(level) }),
          el("span", { class: "level-choice-body" },
            el("b", { text: V.course.levelGroupLabel(level) + " · " + level.title }),
            el("small", { text: level.grade ? "Классы " + level.grade : level.cefr }),
            el("span", { class: "level-choice-desc", text: level.desc })
          ),
          active ? el("span", { class: "level-choice-check", html: icon("check") }) : null
        );
        box.lastChild.appendChild(btn);
      });
      var testActive = form.placement;
      box.lastChild.appendChild(el("button", {
        type: "button", class: "level-choice-card level-choice-test" + (testActive ? " is-selected" : ""),
        "aria-pressed": testActive ? "true" : "false",
        onclick: function () { form.placement = true; form.level = "a1"; draw(); }
      },
        el("span", { class: "level-choice-code", html: icon("target") }),
        el("span", { class: "level-choice-body" },
          el("b", { text: "Не знаю" }),
          el("small", { text: "12 вопросов" }),
          el("span", { class: "level-choice-desc", text: "Короткий тест подскажет ориентир. Это не экзамен." })
        ),
        testActive ? el("span", { class: "level-choice-check", html: icon("check") }) : null
      ));

      box.appendChild(el("div", { class: "onb-actions" },
        el("button", { type: "button", class: "btn btn-ghost", onclick: function () { form.step = 1; draw(); } }, "Назад"),
        el("button", {
          type: "button", class: "btn btn-primary",
          onclick: function () { form.step = 3; draw(); }
        }, "Дальше", el("span", { html: icon("arrow-right") }))
      ));
      return box;
    }

    function stepThree() {
      var goals = [
        [10, "Спокойный старт", "около 5 минут"],
        [20, "Каждый день", "около 10 минут"],
        [30, "Серьёзный настрой", "около 15 минут"],
        [50, "Интенсив", "около 25 минут"]
      ];
      var box = el("div", {},
        el("h2", { text: "Цель на день" }),
        el("p", { class: "muted", text: "Считаем упражнения, а не минуты: так прогресс честнее. Цель можно изменить в любой момент." }),
        el("div", { class: "goal-choice", role: "group", "aria-label": "Дневная цель" })
      );
      goals.forEach(function (g) {
        box.lastChild.appendChild(el("button", {
          type: "button", class: "goal-choice-card" + (form.goal === g[0] ? " is-selected" : ""),
          "aria-pressed": form.goal === g[0] ? "true" : "false",
          onclick: function () { form.goal = g[0]; draw(); }
        },
          el("b", { text: g[0] + " упражнений" }),
          el("span", { text: g[1] }),
          el("small", { text: g[2] })
        ));
      });

      var level = V.course.levelById(form.level);
      box.appendChild(el("div", { class: "onb-summary" },
        el("div", { class: "inline" },
          V.ui.badge(form.placement ? "Уровень по тесту" : (level ? "Классы " + V.course.levelLabel(level) + " · " + level.title : "A1"), "primary", "map"),
          V.ui.badge(form.goal + " упражнений в день", "neutral", "target")
        ),
        el("p", { class: "small muted", text: form.placement ? "Сначала 12 вопросов без подсказок. После теста покажем ориентир и откроем подходящий уровень." : "Первый урок уже открыт. Дальше уроки открываются по мере прохождения." })
      ));

      box.appendChild(el("div", { class: "onb-actions" },
        el("button", { type: "button", class: "btn btn-ghost", onclick: function () { form.step = 2; draw(); } }, "Назад"),
        el("button", {
          type: "button", class: "btn btn-primary btn-lg",
          onclick: finish
        }, form.placement ? "Пройти тест" : "Начать обучение", el("span", { html: icon("arrow-right") }))
      ));
      return box;
    }

    function finish() {
      V.store.completeOnboarding({
        name: form.name.trim(),
        level: form.level,
        goal: form.goal
      });
      V.achievements.sync();
      if (form.placement) location.hash = "#/placement";
      else location.hash = "#/";
    }

    return root;
  }

  V.screens = V.screens || {};
  V.screens.onboarding = { render: render };
})();
