/* Верста — смешанная тренировка */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var SKILLS = [
    { id: "", label: "Все навыки" },
    { id: "grammar", label: "Грамматика" },
    { id: "listening", label: "Аудирование" }
  ];

  function skillLabel(id) {
    for (var i = 0; i < SKILLS.length; i++) {
      if (SKILLS[i].id === id) return SKILLS[i].label;
    }
    return "Все навыки";
  }

  function inLevelGroup(lessonLevel, group) {
    return group === "c1-c2" ? (lessonLevel === "c1" || lessonLevel === "c2") : lessonLevel === group;
  }

  function openLessons(level, skill) {
    return V.course.lessons.filter(function (lesson) {
      if (!V.store.isLessonUnlocked(lesson.id)) return false;
      if (level && !inLevelGroup(lesson.level, level)) return false;
      return (lesson.exercises || []).some(function (ex) {
        return !skill || ex.skill === skill;
      });
    });
  }

  function poolFor(level, skill) {
    var out = [];
    var seen = {};
    V.course.lessons.forEach(function (lesson) {
      if (!V.store.isLessonUnlocked(lesson.id)) return;
      if (level && !inLevelGroup(lesson.level, level)) return;
      (lesson.exercises || []).forEach(function (ex) {
        if (!ex || !ex.id || seen[ex.id]) return;
        if (skill && ex.skill !== skill) return;
        seen[ex.id] = true;
        out.push(ex);
      });
    });
    return out;
  }

  function skillCounts(level) {
    var counts = { grammar: 0, listening: 0 };
    poolFor(level, "").forEach(function (ex) {
      counts[ex.skill] = (counts[ex.skill] || 0) + 1;
    });
    return counts;
  }

  function badgeForMeta(meta) {
    var parts = [];
    if (meta && meta.level) {
      if (meta.level === "c1-c2") {
        parts.push("Классы 11+ · C1–C2");
      } else {
        var level = V.course.levelById(meta.level);
        if (level) parts.push("Классы " + V.course.levelLabel(level));
      }
    }
    if (meta && meta.topicTitle) parts.push(meta.topicTitle);
    else if (meta && meta.skill) parts.push(skillLabel(meta.skill));
    return parts.join(" · ");
  }

  function makeSession(level, skill) {
    var pool = poolFor(level, skill);
    if (!pool.length) {
      V.ui.toast("По этому фильтру пока нет доступных заданий.", "info");
      return null;
    }
    var picked = U.sample(pool, Math.min(10, pool.length));
    var session = V.session.buildPractice(picked, {
      level: level || "",
      skill: skill || "",
      startXp: V.store.get().xp
    });
    V.session.save(session);
    return session;
  }

  function startFromMeta(level, skill) {
    var session = makeSession(level, skill);
    if (session) V.app.show(renderSession(session, false), "Смешанная тренировка");
  }

  function startMix() {
    var state = V.store.get();
    var dueIds = U.shuffle(V.store.dueWords());
    var freshIds = [];
    if (V.store.pickNewWords && V.store.promoteWords) {
      freshIds = V.store.promoteWords(V.store.pickNewWords(2));
    }
    var wordIds = dueIds.slice(0, 2).concat(freshIds);
    if (wordIds.length < 3) wordIds = wordIds.concat(Object.keys(state.srs));
    wordIds = wordIds.filter(function (id, i) { return wordIds.indexOf(id) === i; }).slice(0, 3);
    var words = wordIds.map(function (id) { return V.course.vocabById(id); }).filter(Boolean);

    var exercises = [];
    var seen = {};
    function addExercise(ex) {
      if (!ex || seen[ex.id] || exercises.length >= 3) return;
      seen[ex.id] = true;
      exercises.push(ex);
    }
    V.store.dueExercises().forEach(function (id) { addExercise(V.course.exerciseById(id)); });
    if (exercises.length < 3) {
      V.store.weakLessons(4).forEach(function (w) {
        if (exercises.length >= 3) return;
        addExercise(U.sample(w.lesson.exercises || [], 1)[0]);
      });
    }
    if (exercises.length < 3) {
      U.shuffle(poolFor("", "")).forEach(function (ex) {
        if (exercises.length < 3) addExercise(ex);
      });
    }

    if (!words.length && !exercises.length) {
      V.ui.toast("Пока нет материала для пятиминутки. Начните урок.", "info");
      return;
    }

    V.session.clearKind("mix", "mix");
    var session = V.session.buildMix(words, exercises);
    session.meta.startXp = V.store.get().xp;
    session.meta.mix = true;
    V.session.save(session);
    if (location.hash === "#/mix") V.app.renderNow();
    else location.hash = "#/mix";
  }

  function renderMix() {
    var session = V.session.load("mix", "mix");
    if (!session) {
      return el("div", { class: "review-page" },
        V.ui.pageHeader({
          kicker: "Практика",
          title: "Пятиминутка",
          sub: "Шесть коротких заданий: слова к повторению и грамматика. Собирается автоматически по вашему прогрессу."
        }),
        el("section", { class: "card card-pad" },
          el("p", { class: "card-text", text: "Сейчас нет незаконченной пятиминутки. Соберём новую?" }),
          el("div", { class: "card-foot" },
            el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: startMix }, "Начать пятиминутку", el("span", { html: icon("arrow-right") })),
            el("a", { class: "btn btn-ghost", href: "#/" }, "На главную")
          )
        )
      );
    }
    return renderSession(session, session.index > 0);
  }

  function startPlan(plan) {
    if (!plan || !plan.items || !plan.items.length) {
      V.ui.toast("План пока пуст.", "info");
      return;
    }
    var wordIds = [], newIds = [], exIds = [];
    plan.items.forEach(function (it) {
      if (it.kind === "words") wordIds = wordIds.concat(it.refIds || []);
      else if (it.kind === "new") newIds = newIds.concat(it.refIds || []);
      else if (it.kind === "drill" || it.kind === "rules" || it.kind === "extra" || it.kind === "lesson-start" || it.kind === "diagnostic") exIds = exIds.concat(it.refIds || []);
    });
    if (newIds.length && V.store.promoteWords) {
      wordIds = wordIds.concat(V.store.promoteWords(newIds));
    }
    wordIds = wordIds.filter(function (id, i) { return wordIds.indexOf(id) === i; });
    var words = wordIds.map(function (id) { return V.course.vocabById(id); }).filter(Boolean);
    var exercises = exIds.map(function (id) { return V.course.exerciseById(id); }).filter(Boolean);
    if (!words.length && !exercises.length) {
      V.ui.toast("В плане только новый урок — откройте его на главной.", "info");
      return;
    }
    V.session.clearKind("mix", "mix");
    var session = V.session.buildMix(words, exercises);
    session.meta.startXp = V.store.get().xp;
    session.meta.plan = true;
    session.meta.title = "План на сегодня";
    V.session.save(session);
    V.app.show(renderSession(session, false), "План на сегодня");
  }

  /* Единая точка входа в сегодняшний план: используется на главной и на странице повторения. */
  function startToday() {
    var plan = V.planner ? V.planner.buildPlan() : null;
    if (!plan || !plan.items || !plan.items.length) {
      V.ui.toast("На сегодня план выполнен.", "info");
      return;
    }
    var retentionItem = null;
    plan.items.forEach(function (it) { if (it.kind === "retention" && !retentionItem) retentionItem = it; });
    if (retentionItem) { startRetention(retentionItem.nodeId); return; }
    var actionable = plan.items.filter(function (it) { return it.kind !== "lesson"; });
    if (!actionable.length) {
      var lessonItem = null;
      plan.items.forEach(function (it) { if (it.kind === "lesson" && !lessonItem) lessonItem = it; });
      if (lessonItem) V.app.go("#/lesson/" + lessonItem.lessonId);
      return;
    }
    startPlan(plan);
  }

  function startRetention(nodeId) {
    var node = V.knowledge ? V.knowledge.nodeById(nodeId) : null;
    var lesson = node ? V.course.lessonById(node.lessonId) : null;
    if (!lesson) {
      V.ui.toast("Не удалось собрать проверку темы.", "info");
      return;
    }
    var due = {};
    V.store.dueExercises().forEach(function (id) { due[id] = true; });
    var pool = (lesson.exercises || []).filter(function (ex) { return !due[ex.id]; });
    if (pool.length < 3) pool = (lesson.exercises || []).slice();

    var byKind = { form: [], meaning: [], use: [] };
    pool.forEach(function (ex) {
      var kind = Array.isArray(ex.assesses) && ex.assesses[0]
        ? ex.assesses[0]
        : ((ex.type === "translate" || ex.type === "build" || ex.type === "fix") ? "use" : "form");
      if (byKind[kind] && byKind[kind].length < 2) byKind[kind].push(ex);
    });
    var picked = [];
    ["form", "meaning", "use"].forEach(function (k) {
      byKind[k].forEach(function (ex) { if (picked.length < 5 && picked.indexOf(ex) < 0) picked.push(ex); });
    });
    pool.forEach(function (ex) { if (picked.length < 5 && picked.indexOf(ex) < 0) picked.push(ex); });

    var session = V.session.buildPractice(picked, {
      retentionNode: nodeId,
      startXp: V.store.get().xp,
      topicTitle: node.title
    });
    V.session.save(session);
    V.app.show(renderSession(session, false), "Проверка темы: " + node.title);
  }

  function startTopic(topic) {    var lesson = topic && V.course.lessonById(topic.lessonId);
    if (!lesson || !(lesson.exercises || []).length) {
      V.ui.toast("Для этой темы пока нет заданий.", "info");
      return;
    }
    var saved = V.session.load("practice", "practice");
    var launch = function () {
      var picked = U.sample(lesson.exercises, Math.min(10, lesson.exercises.length));
      var session = V.session.buildPractice(picked, {
        level: topic.level,
        skill: "",
        topicId: topic.id,
        topicTitle: topic.title,
        startXp: V.store.get().xp
      });
      V.session.save(session);
      V.app.show(renderSession(session, false), "Тренировка по теме");
    };
    if (saved) {
      V.ui.confirm({
        title: "Начать тренировку по теме?",
        body: "Незаконченная тренировка будет заменена. Прогресс уроков и словаря не изменится.",
        confirmLabel: "Начать",
        cancelLabel: "Остаться"
      }).then(function (ok) {
        if (!ok) return;
        V.session.clear(saved);
        launch();
      });
      return;
    }
    launch();
  }

  function restartSession(session) {
    if (session.meta.daily) { V.app.go("#/review"); return; }
    if (session.meta.plan) { V.app.go("#/"); return; }
    if (session.kind === "mix" || session.meta.mix) { startMix(); return; }
    if (session.meta.topicId) {
      var topics = V.course.topics || [];
      for (var i = 0; i < topics.length; i++) {
        if (topics[i].id === session.meta.topicId) { startTopic(topics[i]); return; }
      }
    }
    startFromMeta(session.meta.level, session.meta.skill);
  }

  function render() {
    var saved = V.session.load("practice", "practice");
    var selectedLevel = "";
    var selectedSkill = "";
    var root = el("div", { class: "review-page training-page" });

    root.appendChild(V.ui.pageHeader({
      kicker: "Практика",
      title: "Смешанная тренировка",
      sub: "Случайные задания из уже открытых уроков. Можно выбрать уровень и навык; результат не влияет на зачёт уроков.",
      actions: el("a", { class: "btn btn-secondary", href: "#/course" }, "К карте курса")
    }));

    if (saved) {
      var metaText = badgeForMeta(saved.meta);
      root.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {},
          el("b", { text: "Незаконченная тренировка" }),
          el("p", { class: "small", text: (metaText ? metaText + " · " : "") + "Вы на вопросе " + (saved.index + 1) + " из " + saved.items.length + "." })
        ),
        el("button", {
          type: "button", class: "btn btn-secondary btn-sm",
          onclick: function () { V.app.show(renderSession(saved, true), "Смешанная тренировка"); }
        }, "Продолжить"),
        el("button", {
          type: "button", class: "btn btn-ghost btn-sm",
          onclick: function () { V.session.clear(saved); V.app.renderNow(); }
        }, "Сбросить")
      ));
    }

    var allPool = poolFor("", "");
    var allLessons = openLessons("", "");
    root.appendChild(el("div", { class: "review-stats" },
      V.ui.statTile("Доступно заданий", allPool.length, "Из открытых уроков", "layers"),
      V.ui.statTile("Уроков в пуле", allLessons.length, "Можно смешивать", "map"),
      V.ui.statTile("Формат", "до 10", "Заданий за подход", "target"),
      V.ui.statTile("Зачёт", "нет", "Тренировка не меняет mastery", "info")
    ));

    var layout = el("div", { class: "review-layout" });
    var main = el("div", { class: "review-main" });

    var levelSelect = el("select", { class: "select", "aria-label": "Уровень тренировки" });
    levelSelect.appendChild(el("option", { value: "", text: "Все открытые" }));
    var lvlOpts = [];
    V.course.levels.forEach(function (level) {
      var last = lvlOpts[lvlOpts.length - 1];
      if (last && last.group === level.gradeGroup) {
        last.levels.push(level);
      } else {
        lvlOpts.push({ group: level.gradeGroup || level.id, levels: [level] });
      }
    });
    lvlOpts.forEach(function (group) {
      var first = group.levels[0];
      var open = group.levels.some(function (l) { return V.store.isLevelOpen(l.id); });
      var opt = el("option", {
        value: group.group,
        text: "Классы " + V.course.levelLabel(first) + (group.levels.length > 1 ? " · C1–C2" : " · " + first.title) + (open ? "" : " (закрыт)")
      });
      if (!open) opt.disabled = true;
      levelSelect.appendChild(opt);
    });

    var skillSelect = el("select", { class: "select", "aria-label": "Навык тренировки" });
    SKILLS.forEach(function (skill) {
      skillSelect.appendChild(el("option", { value: skill.id, text: skill.label }));
    });

    var summary = el("p", { class: "small muted" });
    var startBtn = el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: start }, "Начать тренировку");

    levelSelect.addEventListener("change", function () {
      selectedLevel = levelSelect.value;
      refresh();
    });
    skillSelect.addEventListener("change", function () {
      selectedSkill = skillSelect.value;
      refresh();
    });

    var filters = el("section", { class: "card card-pad" },
      el("div", { class: "card-head" },
        el("div", {},
          el("p", { class: "card-kicker", text: "Настройка" }),
          el("div", { class: "card-title", text: "Соберите тренировку" })
        ),
        el("span", { class: "card-icon", html: icon("shuffle") })
      ),
      el("div", { class: "training-filters" },
        V.ui.field("Уровень", levelSelect, "Показываются только открытые уроки."),
        V.ui.field("Навык", skillSelect, "Можно тренировать всё подряд или один навык.")
      ),
      summary,
      el("div", { class: "card-foot" }, startBtn)
    );
    main.appendChild(filters);

    var how = el("section", { class: "card card-pad" },
      el("p", { class: "card-kicker", text: "Как это работает" }),
      el("div", { class: "how-grid" },
        el("div", {}, el("b", { text: "1. Выберите фильтры" }), el("p", { class: "small muted", text: "Уровень и навык. Чем шире выбор, тем разнообразнее микс." })),
        el("div", {}, el("b", { text: "2. Решите 10 заданий" }), el("p", { class: "small muted", text: "Порядок случайный, подсказки доступны. Это тренировка, а не экзамен." })),
        el("div", {}, el("b", { text: "3. Разберите ошибки" }), el("p", { class: "small muted", text: "Неверные задания попадут в работу над ошибками." }))
      ),
      el("p", { class: "card-note", text: "Результат не засчитывает урок и не меняет mastery. Но ответы учитываются в статистике, XP и серии." })
    );
    main.appendChild(how);

    layout.appendChild(main);

    var aside = el("div", { class: "review-aside" });
    var balance = skillCounts("");
    var max = Math.max(balance.grammar || 0, balance.listening || 0, 1);
    var balanceCard = el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Баланс навыков" }),
      el("p", { class: "small muted", text: "Сколько заданий доступно по каждому навыку." }),
      el("div", { class: "box-chart" })
    );
    [
      ["grammar", "Грамматика", balance.grammar],
      ["listening", "Аудирование", balance.listening]
    ].forEach(function (row) {
      balanceCard.lastChild.appendChild(el("div", { class: "box-row" },
        el("span", { class: "box-label", text: row[1] }),
        el("span", { class: "box-bar" }, el("i", { style: { width: Math.round(row[2] / max * 100) + "%" } })),
        el("span", { class: "box-count", text: String(row[2]) })
      ));
    });
    aside.appendChild(balanceCard);

    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Совет" }),
      el("p", { class: "small muted", text: "Если хочется закрепить тему, выберите уровень и «Грамматику». Если нужен другой ритм — оставьте все навыки." })
    ));

    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Другая практика" }),
      el("p", { class: "small muted", text: "Слова возвращаются по интервалам, а ошибки можно разобрать отдельно." }),
      el("a", { class: "btn btn-secondary btn-block", href: "#/review" }, "К повторению")
    ));

    layout.appendChild(aside);
    root.appendChild(layout);

    refresh();

    return root;

    function refresh() {
      var pool = poolFor(selectedLevel, selectedSkill);
      var lessons = openLessons(selectedLevel, selectedSkill);
      if (pool.length) {
        summary.textContent = "Доступно " + pool.length + " " + U.plural(pool.length, "задание", "задания", "заданий") +
          ". Уроков в пуле: " + lessons.length + ". В подход войдёт до 10.";
        startBtn.disabled = false;
        startBtn.textContent = "Начать тренировку";
      } else {
        summary.textContent = "По этому фильтру нет доступных заданий. Откройте уроки или выберите другой уровень.";
        startBtn.disabled = true;
        startBtn.textContent = "Нет заданий";
      }
    }

    function start() {
      if (saved) {
        V.ui.confirm({
          title: "Начать новую тренировку?",
          body: "Незаконченная тренировка будет заменена. Текущий прогресс уроков и словаря не изменится.",
          confirmLabel: "Начать новую",
          cancelLabel: "Остаться"
        }).then(function (ok) {
          if (!ok) return;
          V.session.clear(saved);
          startFromMeta(selectedLevel, selectedSkill);
        });
        return;
      }
      startFromMeta(selectedLevel, selectedSkill);
    }
  }

  function renderSession(session, resumed) {
    if (typeof session.meta.startXp !== "number") session.meta.startXp = V.store.get().xp;
    V.session.save(session);
    var page = el("div", { class: "review-page training-session" });
    if (resumed) {
      page.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {},
          el("b", { text: "Продолжаем тренировку" }),
          el("p", { class: "small", text: "Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." })
        )
      ));
    }
    var metaText = badgeForMeta(session.meta);
    if (metaText) {
      page.appendChild(el("p", { class: "small muted", text: metaText + " · подсказки доступны · результат не влияет на зачёт уроков" }));
    }
    var mount = el("div", { class: "runner-mount" });
    page.appendChild(mount);

    V.runner.start({
      session: session,
      mount: mount,
      context: {
        kind: session.kind,
        title: session.meta.title || (session.meta.daily ? "Повторить сегодня" : (session.kind === "mix" ? "Пятиминутка" : (session.meta.topicTitle || "Смешанная тренировка"))),
        allowHints: true,
        onFirstAnswer: function (res, item) {
          if (item.wordId) {
            V.store.recordReview(item.wordId, res.ok, { mode: item.mode || item.type });
            if (V.mastery) V.mastery.recordItem(item, res);
            return;
          }
          V.store.recordAnswer({
            exerciseId: item.id,
            lessonId: null,
            skill: item.skill,
            correct: res.ok
          });
          if (V.mastery) V.mastery.recordItem(item, res);
          if (res.ok) V.store.resolveMistake(item.id);
          else V.store.addMistake(item.id, res.given);
        },
        onExit: function () {
          var leave = function () {
            V.session.save(session);
            location.hash = session.kind === "mix" ? "#/" : "#/practice";
          };
          if (!session.results.length) { leave(); return; }
          V.ui.confirm({
            title: "Выйти из тренировки?",
            body: "Ответы сохранятся. Можно продолжить с этого же вопроса.",
            confirmLabel: "Выйти",
            cancelLabel: "Остаться"
          }).then(function (ok) { if (ok) leave(); });
        },
        onFinish: function (finished) { finishSession(finished); }
      }
    });

    return page;
  }

  function finishSession(session) {
    var percent = V.session.percent(session);
    var correct = V.session.correctCount(session);
    if (session.meta && session.meta.retentionNode && V.mastery) {
      var counts = {};
      session.items.forEach(function (item) {
        var kind = Array.isArray(item.assesses) && item.assesses[0] ? item.assesses[0] : null;
        if (kind) counts[kind] = { n: 0, ok: 0 };
      });
      session.results.forEach(function (r) {
        var item = null;
        for (var i = 0; i < session.items.length; i++) {
          if (session.items[i].id === r.exerciseId) { item = session.items[i]; break; }
        }
        var kind = item && Array.isArray(item.assesses) ? item.assesses[0] : null;
        if (!kind || !counts[kind]) return;
        counts[kind].n += 1;
        if (r.ok) counts[kind].ok += 1;
      });
      var dirs = {};
      Object.keys(counts).forEach(function (k) {
        if (counts[k].n) dirs[k] = Math.round(counts[k].ok / counts[k].n * 100);
      });
      V.mastery.recordRetention(session.meta.retentionNode, percent, dirs);
    }
    var startXp = typeof session.meta.startXp === "number" ? session.meta.startXp : V.store.get().xp;
    var xpGain = V.store.get().xp - startXp;
    var title = session.meta.title || (session.meta.daily ? "Повторить сегодня" : (session.meta.mix ? "Пятиминутка" : (session.meta.topicTitle ? "Тренировка: " + session.meta.topicTitle : "")));
    V.store.logPractice(percent, xpGain, title);
    V.achievements.sync();
    V.app.show(renderResult(session, {
      percent: percent,
      correct: correct,
      total: V.session.scorableTotal ? V.session.scorableTotal(session) : session.items.length,
      xpGain: xpGain
    }), session.kind === "mix" ? (session.meta.plan ? "Итог занятия" : "Итог пятиминутки") : "Итог тренировки");
  }

  function renderResult(session, data) {
    var wrong = session.results.filter(function (r) { return !r.ok; });
    var isPlan = !!(session.meta && session.meta.plan);
    var mix = (session.kind === "mix" || session.meta.mix) && !isPlan;
    var page = el("div", { class: "result-page" });
    page.appendChild(el("section", { class: "result-hero card is-passed" },
      V.ui.ring(data.percent, data.percent + "%", "результат", { size: 132, label: "Результат тренировки" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: isPlan ? "План на сегодня" : (mix ? "Пятиминутка" : (session.meta.topicTitle || "Смешанная тренировка")) }),
        el("h1", { text: isPlan ? "Занятие завершено" : (mix ? "Пятиминутка завершена" : "Тренировка завершена") }),
        el("p", { class: "result-sub", text: data.correct + " из " + data.total + " верно. Результат не влияет на зачёт уроков, но ответы уже в статистике." }),
        el("div", { class: "result-badges" },
          V.ui.badge("+" + data.xpGain + " опыта", "accent", "spark"),
          V.ui.badge(data.correct + " из " + data.total + " верно", "success", "check"),
          wrong.length ? V.ui.badge(wrong.length + " " + U.plural(wrong.length, "ошибка", "ошибки", "ошибок") + " в разборе", "neutral", "lightbulb") : null
        )
      ),
      el("div", { class: "result-stats" },
        el("div", {}, el("b", { text: data.correct }), el("small", { text: "верных" })),
        el("div", {}, el("b", { text: data.total - data.correct }), el("small", { text: "ошибок" })),
        el("div", {}, el("b", { text: "+" + data.xpGain }), el("small", { text: "опыта" }))
      )
    ));

    if (wrong.length) {
      var review = el("section", { class: "result-review card card-pad" },
        el("div", { class: "card-head" },
          el("div", {},
            el("p", { class: "card-kicker", text: "Разбор" }),
            el("div", { class: "card-title", text: wrong.length + " " + U.plural(wrong.length, "ошибка", "ошибки", "ошибок") })
          )
        ),
        el("div", { class: "result-wrong-list" })
      );
      wrong.forEach(function (r) {
        var ex = V.course.exerciseById(r.exerciseId);
        if (!ex) return;
        review.lastChild.appendChild(el("div", { class: "result-wrong" },
          el("p", { class: "result-wrong-prompt", text: ex.prompt }),
          el("p", { class: "result-wrong-given" }, el("span", { text: "Ваш ответ: " }), el("span", { text: r.given || "—" })),
          el("p", { class: "result-wrong-answer" }, el("span", { text: "Верно: " }), el("span", { lang: "en", text: ex.answer })),
          el("p", { class: "result-wrong-why", text: ex.explain })
        ));
      });
      page.appendChild(review);
    }

    var actions = el("section", { class: "result-actions" });
    if (isPlan) {
      actions.appendChild(el("a", { class: "btn btn-primary btn-lg", href: "#/" }, "На главную"));
      actions.appendChild(el("a", { class: "btn btn-secondary", href: "#/review" }, "К повторению"));
    } else {
      actions.appendChild(el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () { restartSession(session); }
      }, mix ? "Ещё пятиминутка" : "Ещё тренировка", el("span", { html: icon("repeat") })));
      actions.appendChild(mix
        ? el("a", { class: "btn btn-secondary", href: "#/" }, "На главную")
        : el("a", { class: "btn btn-secondary", href: "#/practice" }, "К настройкам"));
      actions.appendChild(el("a", { class: "btn btn-ghost", href: "#/review" }, "К повторению"));
    }
    page.appendChild(actions);
    return page;
  }

  V.screens = V.screens || {};
  V.screens.practice = { render: render, renderSession: renderSession, renderMix: renderMix, startTopic: startTopic, startMix: startMix, startPlan: startPlan, startRetention: startRetention, startToday: startToday };
})();
