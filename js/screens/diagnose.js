/* Верста — подбор темы по опросу */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var QUESTIONS = [
    {
      id: "goal",
      title: "Что хотите сделать по-английски?",
      hint: "Выберите главное. Это не тест — правильного ответа нет.",
      options: [
        { label: "Рассказать о себе", hint: "I am…, he is…, my friend…", topics: ["pronouns-to-be"], weight: 2 },
        { label: "Сказать о прошлом", hint: "yesterday, last week, was/were, did", topics: ["past-simple", "past-continuous"], weight: 2 },
        { label: "Задать вопрос", hint: "Do you…? Is she…? Where…?", topics: ["questions-negatives", "present-simple"], weight: 2 },
        { label: "Говорить о планах", hint: "going to, will, tomorrow", topics: ["future-plans"], weight: 2 },
        { label: "Сравнить людей и вещи", hint: "better, more interesting, than", topics: ["comparatives"], weight: 2 },
        { label: "Рассказать об опыте", hint: "have been, just, already, yet", topics: ["present-perfect"], weight: 2 },
        { label: "Понять пассив", hint: "was built, is used, be + V3", topics: ["passive"], weight: 2 },
        { label: "Передавать чужие слова", hint: "She said…, he told me…", topics: ["reported-speech"], weight: 2 },
        { label: "Нереальные условия", hint: "if + would, would have", topics: ["conditionals-2-3"], weight: 2 },
        { label: "Герундий или инфинитив", hint: "suggest doing / decide to do", topics: ["gerund-infinitive"], weight: 2 },
        { label: "Строить догадки", hint: "must be, might have, can't have", topics: ["modals-deduction"], weight: 2 },
        { label: "Рассказывать о прошлом точно", hint: "had done, had been doing", topics: ["narrative-tenses"], weight: 2 },
        { label: "Выделять и смягчать мысль", hint: "It was…, What… is, seems to", topics: ["cleft-sentences", "hedging", "inversion"], weight: 2 },
        { label: "Свободная точная речь", hint: "C1–C2: стиль и нюансы", topics: ["mixed-conditionals", "subjunctive", "ellipsis"], weight: 2 },
        { label: "Не знаю", hint: "Подберём базу по последним результатам", topics: [], weight: 0 }
      ]
    },
    {
      id: "pain",
      title: "Что даётся труднее всего?",
      hint: "Выберите один пункт. Это не тест — можно пропустить.",
      options: [
        { label: "Глагол to be", hint: "am / is / are: I am, she is", topics: ["pronouns-to-be"], weight: 3 },
        { label: "Артикли и множественное число", hint: "a / an / the, -s / -es", topics: ["articles-plural"], weight: 3 },
        { label: "Вопросы и отрицания", hint: "Do you…? She doesn't…", topics: ["questions-negatives"], weight: 3 },
        { label: "Прошедшее время", hint: "was / were, did, неправильные глаголы", topics: ["past-simple", "past-continuous"], weight: 3 },
        { label: "Present Perfect", hint: "have / has + третья форма", topics: ["present-perfect", "perfect-vs-past"], weight: 3 },
        { label: "Будущее", hint: "will и going to", topics: ["future-plans"], weight: 3 },
        { label: "Должен, обязан, совет", hint: "must, have to, should", topics: ["modals"], weight: 3 },
        { label: "Пассивный залог", hint: "was built, is used", topics: ["passive"], weight: 3 },
        { label: "Герундий или инфинитив", hint: "doing или to do", topics: ["gerund-infinitive"], weight: 3 },
        { label: "Придаточные предложения", hint: "who, which, whose", topics: ["relative-clauses"], weight: 3 },
        { label: "Догадки и выводы", hint: "must be, might have", topics: ["modals-deduction"], weight: 3 },
        { label: "Инверсия и акцент", hint: "never, hardly, not only", topics: ["inversion"], weight: 3 },
        { label: "Сослагательное наклонение", hint: "I insist that…, would appreciate", topics: ["subjunctive", "register-formality"], weight: 3 },
        { label: "Сложно выбрать", hint: "Подберу тему по последним результатам", topics: [], weight: 0 }
      ]
    },
    {
      id: "format",
      title: "Как комфортнее начать?",
      hint: "Это повлияет только на порядок кнопок.",
      options: [
        { label: "Сначала объяснение", hint: "Теория, примеры, потом задания", format: "study" },
        { label: "Сразу практика", hint: "Попробовать задания с подсказками", format: "practice" },
        { label: "Не важно", hint: "Покажу оба варианта", format: "study" }
      ]
    }
  ];

  var BASE_TOPICS = ["pronouns-to-be", "articles-plural", "present-simple"];

  function topicById(id) {
    var topics = V.course.topics || [];
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].id === id) return topics[i];
    }
    return null;
  }

  function topicForLesson(lessonId) {
    var topics = V.course.topics || [];
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].lessonId === lessonId) return topics[i];
    }
    return null;
  }

  function levelCode(id) {
    var level = V.course.levelById(id);
    return level ? V.course.levelLabel(level) : "";
  }

  function recommend(answers) {
    var scores = {};
    var reasons = {};
    var order = {};

    (V.course.topics || []).forEach(function (topic, index) { order[topic.id] = index; });

    function add(id, weight, reason) {
      if (!topicById(id)) return;
      scores[id] = (scores[id] || 0) + weight;
      if (reason && !reasons[id]) reasons[id] = reason;
    }

    ["goal", "pain"].forEach(function (key) {
      var answer = answers[key];
      if (!answer || !answer.topics) return;
      answer.topics.forEach(function (id) {
        add(id, answer.weight || 1, answer.label);
      });
    });

    V.store.weakLessons(4).forEach(function (item) {
      var topic = topicForLesson(item.lesson.id);
      if (topic) add(topic.id, 4, "Последняя попытка " + item.state.last + "%");
    });

    var list = (V.course.topics || []).map(function (topic) {
      return {
        topic: topic,
        score: scores[topic.id] || 0,
        reason: reasons[topic.id] || ""
      };
    }).filter(function (item) {
      return item.score > 0;
    });

    list.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return order[a.topic.id] - order[b.topic.id];
    });

    if (!list.length) {
      BASE_TOPICS.forEach(function (id) {
        var topic = topicById(id);
        if (topic) list.push({ topic: topic, score: 0, reason: "Базовый старт" });
      });
    }

    return {
      items: list.slice(0, 3),
      format: answers.format && answers.format.format ? answers.format.format : "study",
      labels: ["goal", "pain"].map(function (key) {
        var answer = answers[key];
        return answer && answer.topics && answer.topics.length ? answer.label : "";
      }).filter(Boolean)
    };
  }

  function render() {
    var state = { step: 0, answers: {}, result: null };

    function draw() {
      V.app.show(page(), "Подбор темы");
    }

    function page() {
      return state.result ? resultPage() : questionPage();
    }

    function choose(question, option) {
      state.answers[question.id] = option;
      advance();
    }

    function skip() {
      delete state.answers[QUESTIONS[state.step].id];
      advance();
    }

    function advance() {
      if (state.step < QUESTIONS.length - 1) {
        state.step += 1;
        draw();
        return;
      }
      state.result = recommend(state.answers);
      draw();
    }

    function restart() {
      state.step = 0;
      state.answers = {};
      state.result = null;
      draw();
    }

    function questionPage() {
      var question = QUESTIONS[state.step];
      var root = el("div", { class: "diag-page" });
      root.appendChild(V.ui.pageHeader({
        kicker: "Подбор темы",
        title: "Что подтянуть?",
        sub: "Ответьте на три вопроса — покажем конкретную тему и объясним, почему она подходит. Подбор идёт по всем темам A1–B2 и не зависит от вашего текущего уровня. Это опрос, а не экзамен.",
        actions: el("a", { class: "btn btn-secondary", href: "#/topics" }, "Все темы")
      }));

      var saved = state.step === 0 ? V.session.load("practice", "practice") : null;
      if (saved) {
        var savedTitle = saved.meta && saved.meta.topicTitle ? saved.meta.topicTitle : "Смешанная тренировка";
        root.appendChild(el("div", { class: "resume-note" },
          el("span", { class: "resume-icon", html: icon("clock") }),
          el("div", {},
            el("b", { text: "Есть незаконченная тренировка" }),
            el("p", { class: "small", text: savedTitle + " · вопрос " + (saved.index + 1) + " из " + saved.items.length + "." })
          ),
          el("a", { class: "btn btn-secondary btn-sm", href: "#/practice" }, "Продолжить")
        ));
      }

      root.appendChild(el("div", { class: "diag-progress" },
        V.ui.progress(Math.round(state.step / QUESTIONS.length * 100), { label: "Прогресс подбора" })
      ));

      var card = el("section", { class: "card card-pad diag-card" },
        el("p", { class: "card-kicker", text: "Вопрос " + (state.step + 1) + " из " + QUESTIONS.length }),
        el("h2", { class: "diag-title", text: question.title }),
        el("p", { class: "diag-hint", text: question.hint })
      );

      var choices = el("div", { class: "diag-choices" });
      question.options.forEach(function (option) {
        choices.appendChild(el("button", {
          type: "button", class: "diag-choice",
          onclick: function () { choose(question, option); }
        },
          el("b", { text: option.label }),
          option.hint ? el("span", { text: option.hint }) : null
        ));
      });
      card.appendChild(choices);

      var actions = el("div", { class: "diag-actions" });
      if (state.step > 0) {
        actions.appendChild(el("button", {
          type: "button", class: "btn btn-ghost",
          onclick: function () { state.step -= 1; draw(); }
        }, "Назад"));
      } else {
        actions.appendChild(el("span"));
      }
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-ghost btn-sm",
        onclick: skip
      }, "Пропустить"));
      card.appendChild(actions);
      root.appendChild(card);

      root.appendChild(el("p", { class: "diag-note", text: "Можно выбрать «Не знаю» — тогда подберём тему по последним результатам или с базы." }));
      return root;
    }

    function resultPage() {
      var top = state.result.items[0];
      if (!top) return questionPage();
      var topic = top.topic;
      var isPractice = state.result.format === "practice";
      var why = state.result.labels.slice();
      if (top.reason && top.reason.indexOf("Последняя") === 0) why.push(top.reason);
      var whyText = why.length
        ? "Почему: " + why.map(function (item) { return "«" + item + "»"; }).join("; ") + "."
        : "Почему: это базовый старт для дальнейших тем.";
      var root = el("div", { class: "diag-page" });
      root.appendChild(V.ui.pageHeader({
        kicker: "Результат подбора",
        title: "Вам подойдёт",
        sub: "Рекомендация собрана из ваших ответов и последних результатов. Она не зависит от текущего уровня профиля: можно сразу начать с теории или практики.",
        actions: el("a", { class: "btn btn-secondary", href: "#/topics" }, "Все темы")
      }));

      var card = el("section", { class: "card card-pad diag-result" },
        el("div", { class: "diag-result-head" },
          V.ui.badge(levelCode(topic.level), "primary"),
          top.reason && top.reason.indexOf("Последняя") === 0 ? V.ui.badge("По последним ответам", "accent", "target") : null
        ),
        el("h2", { class: "diag-result-title", text: topic.title }),
        el("p", { class: "diag-result-desc", text: topic.desc }),
        el("div", { class: "topic-tags" },
          (topic.tags || []).map(function (tag) { return V.ui.badge(tag, "neutral"); })
        ),
        el("p", { class: "diag-reason", text: whyText }),
        el("div", { class: "diag-result-actions" },
          isPractice
            ? el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: function () { V.screens.practice.startTopic(topic); } }, "Тренировать", el("span", { html: icon("arrow-right") }))
            : el("a", { class: "btn btn-primary btn-lg", href: "#/lesson/" + topic.lessonId }, "Изучить тему", el("span", { html: icon("arrow-right") })),
          isPractice
            ? el("a", { class: "btn btn-secondary", href: "#/lesson/" + topic.lessonId }, "Сначала теория")
            : el("button", { type: "button", class: "btn btn-secondary", onclick: function () { V.screens.practice.startTopic(topic); } }, "Сразу тренировка"),
          el("button", { type: "button", class: "btn btn-ghost", onclick: restart }, "Пройти заново")
        )
      );
      root.appendChild(card);

      if (state.result.items.length > 1) {
        var alt = el("section", { class: "card card-pad diag-alt" },
          el("p", { class: "card-kicker", text: "Другие варианты" }),
          el("div", { class: "diag-alt-list" })
        );
        state.result.items.slice(1).forEach(function (item) {
          var t = item.topic;
          alt.lastChild.appendChild(el("div", { class: "diag-alt-row" },
            el("div", { class: "diag-alt-body" },
              el("div", { class: "inline" }, V.ui.badge(levelCode(t.level), "primary"), el("b", { text: t.title })),
              el("small", { text: item.reason || t.desc })
            ),
            el("div", { class: "diag-alt-actions" },
              el("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: function () { V.screens.practice.startTopic(t); } }, "Тренировать"),
              el("a", { class: "btn btn-ghost btn-sm", href: "#/lesson/" + t.lessonId }, "Открыть")
            )
          ));
        });
        root.appendChild(alt);
      }

      root.appendChild(el("p", { class: "diag-note", text: "Это рекомендация, а не диагноз. Темы охватывают классы со 2 по 11 и выше. Если тема не подошла — пройдите опрос заново или откройте все темы." }));
      return root;
    }

    return page();
  }

  V.screens = V.screens || {};
  V.screens.diagnose = { render: render };
})();
