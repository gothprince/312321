/* Верста — карта курса */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function statusLabel(status) {
    if (status === "done") return "Пройден";
    if (status === "current") return "Сейчас";
    if (status === "locked") return "Закрыт";
    return "Доступен";
  }

  function lockReason(lesson) {
    var level = V.course.levelById(lesson.level);
    if (!V.store.isLevelOpen(lesson.level)) {
      var idx = V.course.levelIndex(lesson.level);
      var prev = V.course.levels[idx - 1];
      return "Сначала пройдите проверку " + (prev ? prev.code : "предыдущего уровня") + ".";
    }
    var mod = V.course.moduleById(lesson.module);
    if (!V.store.isModuleOpen(mod)) {
      var mods = V.course.modulesOfLevel(lesson.level).filter(function (m) { return m.type !== "checkpoint"; });
      var i = mods.map(function (m) { return m.id; }).indexOf(lesson.module);
      return i > 0 ? "Сначала завершите уроки модуля «" + mods[i - 1].title + "»." : "Модуль пока закрыт.";
    }
    var list = V.course.lessonsOfModule(lesson.module);
    var n = list.map(function (l) { return l.id; }).indexOf(lesson.id);
    return n > 0 ? "Сначала завершите урок «" + list[n - 1].title + "»." : "Урок пока закрыт.";
  }

  function levelTabs(active) {
    var nav = el("nav", { class: "level-tabs", "aria-label": "Уровни курса" });
    var groups = [];
    V.course.levels.forEach(function (level) {
      var last = groups[groups.length - 1];
      if (last && last.group === level.gradeGroup) {
        last.levels.push(level);
      } else {
        groups.push({ group: level.gradeGroup || level.id, levels: [level] });
      }
    });
    groups.forEach(function (group) {
      var first = group.levels[0];
      var last = group.levels[group.levels.length - 1];
      var isActive = group.levels.some(function (l) { return l.id === active; });
      var open = group.levels.some(function (l) { return V.store.isLevelOpen(l.id); });
      var lp = group.levels.reduce(function (acc, l) {
        var p = V.store.levelProgress(l.id);
        acc.done += p.done; acc.total += p.total; return acc;
      }, { done: 0, total: 0 });
      var cfg = group.levels.length > 1 ? first : first;
      nav.appendChild(el("a", {
        class: "level-tab" + (isActive ? " is-active" : "") + (open ? "" : " is-locked"),
        href: "#/course/" + first.id,
        "aria-current": isActive ? "page" : null
      },
        el("span", { class: "level-tab-code", text: group.levels.length > 1 ? V.course.levelLabel(first) : V.course.levelLabel(first) }),
        el("span", { class: "level-tab-body" },
          el("b", { text: group.levels.length > 1 ? "C1–C2" : first.title }),
          el("small", { text: lp.done + " / " + lp.total + " уроков" })
        ),
        !open ? el("span", { class: "level-tab-lock", html: icon("lock") }) : null,
        open && lp.done === lp.total ? el("span", { class: "level-tab-check", html: icon("check") }) : null
      ));
    });
    return nav;
  }

  function lessonRow(lesson) {
    var status = V.store.lessonStatus(lesson.id);
    var st = V.store.lessonState(lesson.id);
    var row;
    var marker = el("span", { class: "lesson-marker marker-" + status },
      status === "done" ? el("span", { html: icon("check") }) :
      status === "locked" ? el("span", { html: icon("lock") }) :
      el("span", { text: String(V.course.lessonNumber(lesson.id)) })
    );
    var body = el("span", { class: "lesson-body" },
      el("span", { class: "lesson-title-line" },
        el("b", { text: lesson.title }),
        status === "current" ? V.ui.badge("Сейчас", "accent") : null
      ),
      el("span", { class: "lesson-sub", text: lesson.subtitle }),
      el("span", { class: "lesson-meta" },
        el("span", { text: "10 заданий" }),
        el("span", { class: "dot" }),
        el("span", { text: "~" + lesson.minutes + " мин" }),
        st && st.attempts ? el("span", { class: "dot" }) : null,
        st && st.attempts ? el("span", { text: "лучший " + st.best + "%" }) : null
      )
    );
    var action = el("span", { class: "lesson-action" },
      status === "done" ? "Повторить" :
      status === "current" ? "Продолжить" :
      status === "locked" ? "" : "Открыть",
      status !== "locked" ? el("span", { html: icon("arrow-right") }) : null
    );

    if (status === "locked") {
      row = el("button", {
        type: "button", class: "lesson-row is-locked", "aria-disabled": "true",
        onclick: function () { V.ui.toast(lockReason(lesson), "info"); }
      }, marker, body, action);
    } else {
      row = el("a", { class: "lesson-row status-" + status, href: "#/lesson/" + lesson.id }, marker, body, action);
    }
    return row;
  }

  function moduleCard(mod) {
    var lessons = V.course.lessonsOfModule(mod.id);
    var done = lessons.filter(function (l) { return V.store.isLessonComplete(l.id); }).length;
    var open = V.store.isModuleOpen(mod);
    var card = el("section", { class: "module-card" + (open ? "" : " is-locked") });
    card.appendChild(el("div", { class: "module-head" },
      el("div", { class: "module-head-main" },
        el("span", { class: "module-number", text: mod.number }),
        el("div", {},
          el("h2", { class: "module-title", text: mod.title }),
          el("p", { class: "module-desc", text: mod.desc })
        )
      ),
      el("div", { class: "module-meta" },
        el("span", { class: "badge " + (done === lessons.length ? "badge-success" : "badge-neutral"), text: done + " / " + lessons.length }),
        el("span", { class: "module-progress" }, V.ui.progress(lessons.length ? Math.round(done / lessons.length * 100) : 0, { size: "sm", label: "Прогресс модуля" }))
      )
    ));
    var list = el("div", { class: "lesson-list" });
    lessons.forEach(function (l) { list.appendChild(lessonRow(l)); });
    card.appendChild(list);
    return card;
  }

  function checkpointCard(mod) {
    var status = V.store.checkpointStatus(mod);
    var st = V.store.get().checkpoints[mod.id];
    var card = el("section", { class: "checkpoint-card status-" + status });
    card.appendChild(el("div", { class: "checkpoint-icon", html: icon(status === "done" ? "check" : "flag") }));
    card.appendChild(el("div", { class: "checkpoint-body" },
      el("div", { class: "inline" },
        el("h2", { class: "checkpoint-title", text: mod.title }),
        V.ui.badge(statusLabel(status), status === "done" ? "success" : status === "locked" ? "neutral" : "accent")
      ),
      el("p", { class: "checkpoint-desc", text: mod.desc }),
      el("p", { class: "checkpoint-meta", text: st && st.attempts ? "Лучший результат: " + st.best + "% · попыток: " + st.attempts : "Без подсказок · порог 70%" })
    ));
    var action;
    if (status === "locked") {
      action = el("button", { type: "button", class: "btn btn-secondary", onclick: function () { V.ui.toast("Сначала завершите все уроки уровня.", "info"); } }, el("span", { html: icon("lock") }), "Закрыто");
    } else {
      action = el("a", {
        class: "btn " + (status === "done" ? "btn-secondary" : "btn-accent"),
        href: "#/checkpoint/" + mod.id
      }, status === "done" ? "Пройти заново" : "Пройти проверку", el("span", { html: icon("arrow-right") }));
    }
    card.appendChild(el("div", { class: "checkpoint-action" }, action));
    return card;
  }

  function levelHead(level) {
    var lp = V.store.levelProgress(level.id);
    var cp = V.course.checkpointOfLevel(level.id);
    var cpDone = cp ? V.store.checkpointPassed(level.id) : false;
    return el("section", { class: "level-head card" },
      el("div", { class: "level-head-main" },
        el("span", { class: "level-big-code", text: V.course.levelLabel(level) }),
        el("div", { class: "level-head-text" },
          el("p", { class: "page-kicker", text: "CEFR · " + level.cefr }),
          el("h2", { text: V.course.levelGroupLabel(level) + " · " + level.title }),
          el("p", { class: "level-desc", text: level.desc })
        )
      ),
      el("div", { class: "level-head-side" },
        V.ui.ring(lp.percent, lp.done + "/" + lp.total, "уроков", { size: 104, label: "Прогресс уровня" }),
        el("div", { class: "level-side-meta" },
          V.ui.badge(cpDone ? "Проверка пройдена" : lp.done === lp.total ? "Можно пройти проверку" : "В процессе", cpDone ? "success" : "neutral", cpDone ? "check" : "clock"),
          el("small", { class: "muted", text: "Урок засчитывается при результате 70% и выше." })
        )
      )
    );
  }

  function canDo(level) {
    return el("section", { class: "can-do card" },
      el("p", { class: "card-kicker", text: "К концу уровня вы сможете" }),
      el("ul", { class: "can-do-list" },
        level.canDo.map(function (item) {
          return el("li", {}, el("span", { class: "can-do-check", html: icon("check") }), el("span", { text: item }));
        })
      )
    );
  }

  function render(params) {
    var active = params && params.level ? params.level : V.store.currentLevel();
    if (!V.course.levelById(active)) active = V.store.currentLevel();
    var level = V.course.levelById(active) || V.course.levels[0];
    var root = el("div", { class: "course" });

    root.appendChild(el("header", { class: "page-head course-head" },
      el("div", { class: "page-head-text" },
        el("p", { class: "page-kicker", text: "Учебный маршрут" }),
        el("h1", { text: "Карта курса" }),
        el("p", { class: "page-sub", text: "Тридцать уроков от начальных классов до 11+. Все уроки открыты: учитесь в удобном порядке, а проверки помогают закрепить уровень." })
      ),
      el("div", { class: "page-actions" },
        el("a", { class: "btn btn-secondary", href: "#/diagnose" }, el("span", { html: icon("target") }), "Подбор темы"),
        el("a", { class: "btn btn-ghost", href: "#/topics" }, "Все темы"),
        el("a", { class: "btn btn-ghost", href: "#/spotlight" }, "Spotlight"),
        el("a", { class: "btn btn-secondary", href: "#/review" }, el("span", { html: icon("repeat") }), "Повторение")
      )
    ));

    root.appendChild(levelTabs(level.id));

    var shownLevels = level.gradeGroup === "c1-c2"
      ? V.course.levels.filter(function (l) { return l.gradeGroup === "c1-c2"; })
      : [level];

    shownLevels.forEach(function (lv) {
      root.appendChild(levelHead(lv));
      root.appendChild(canDo(lv));
      V.course.modulesOfLevel(lv.id).forEach(function (mod) {
        if (mod.type === "checkpoint") root.appendChild(checkpointCard(mod));
        else root.appendChild(moduleCard(mod));
      });
    });

    root.appendChild(el("p", { class: "course-note" },
      "Урок считается завершённым при 70% верных ответов с первой попытки. Ошибки не блокируют обучение: они попадают в раздел повторения. Практика слов и чтение доступны без ограничений."
    ));

    return root;
  }

  V.screens = V.screens || {};
  V.screens.course = { render: render, lockReason: lockReason };
})();
