/* Верста — входной тест на уровень */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function recommend(results) {
    var counts = { a1: 0, a2: 0, b1: 0, b2: 0, c1: 0, c2: 0 };
    results.forEach(function (r) {
      var q = V.course.placement.filter(function (x) { return x.id === r.exerciseId; })[0];
      if (q && r.ok) counts[q.level] += 1;
    });
    var order = ["a1", "a2", "b1", "b2", "c1", "c2"];
    var level = "a1";
    order.forEach(function (id) {
      if (counts[id] >= 2) level = id;
    });
    return { level: level, counts: counts, score: Math.round(results.filter(function (r) { return r.ok; }).length / results.length * 100) };
  }

  function renderIntro() {
    var state = V.store.get();
    var saved = V.session.load("placement", "placement");
    var last = state.profile.placement;
    var root = el("div", { class: "placement-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Диагностика",
      title: "Проверка уровня",
      sub: "18 вопросов по грамматике и лексике за 2–11 классы. Без подсказок и без влияния на статистику. Это ориентир, а не экзамен.",
      actions: el("a", { class: "btn btn-secondary", href: "#/" }, "На главную")
    }));

    if (saved) {
      root.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {}, el("b", { text: "Тест не закончен" }), el("p", { class: "small", text: "Вы на вопросе " + (saved.index + 1) + " из " + saved.items.length + "." })),
        el("button", { type: "button", class: "btn btn-secondary btn-sm", onclick: function () { V.app.show(renderSession(saved, true), "Проверка уровня"); } }, "Продолжить"),
        el("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: function () { V.session.clear(saved); V.app.renderNow(); } }, "Сбросить")
      ));
    }

    var card = el("section", { class: "placement-intro card card-pad" },
      el("div", { class: "placement-intro-icon", html: icon("target") }),
      el("div", {},
        el("h2", { text: "Как проходит тест" }),
        el("ul", { class: "placement-list" },
          el("li", { text: "18 вопросов: по три на каждый уровень от A1 до C2." }),
          el("li", { text: "Ответы не показываются сразу — чтобы не подсказывать следующие." }),
          el("li", { text: "Результат — рекомендация уровня, а не оценка." }),
          el("li", { text: "Тест не начисляет опыт и не меняет статистику." })
        ),
        el("div", { class: "placement-actions" },
          el("button", {
            type: "button", class: "btn btn-primary btn-lg",
            onclick: function () {
              var session = V.session.buildPlacement();
              V.session.save(session);
              V.app.show(renderSession(session, false), "Проверка уровня");
            }
          }, last ? "Пройти заново" : "Начать тест", el("span", { html: icon("arrow-right") })),
          el("span", { class: "small muted", text: "Около 3–5 минут" })
        )
      )
    );
    root.appendChild(card);

    if (last) {
      var lvl = V.course.levelById(last.level);
      root.appendChild(el("section", { class: "last-placement card card-pad" },
        el("div", { class: "card-head" },
          el("div", {}, el("p", { class: "card-kicker", text: "Прошлый результат" }), el("div", { class: "card-title", text: last.score + "% · рекомендация " + (lvl ? lvl.code : "") })),
          V.ui.badge(U.formatDate(last.date), "neutral")
        ),
        el("p", { class: "card-text", text: lvl ? lvl.desc : "" }),
        el("p", { class: "small muted", text: "Уровень можно изменить в настройках в любой момент." })
      ));
    }
    return root;
  }

  function renderSession(session, resumed) {
    var page = el("div", { class: "placement-session" });
    if (resumed) {
      page.appendChild(el("div", { class: "resume-note" },
        el("span", { class: "resume-icon", html: icon("clock") }),
        el("div", {}, el("b", { text: "Продолжаем тест" }), el("p", { class: "small", text: "Вы на вопросе " + (session.index + 1) + " из " + session.items.length + "." }))
      ));
    }
    var mount = el("div", { class: "runner-mount" });
    page.appendChild(mount);
    V.runner.start({
      session: session,
      mount: mount,
      context: {
        kind: "placement",
        title: "Проверка уровня",
        allowHints: false,
        noFeedback: true,
        onExit: function () {
          V.ui.confirm({
            title: "Прервать тест?",
            body: "Ответы сохранятся, тест можно продолжить позже. На статистику он не влияет.",
            confirmLabel: "Выйти",
            cancelLabel: "Продолжить"
          }).then(function (ok) {
            if (!ok) return;
            V.session.save(session);
            location.hash = "#/";
          });
        },
        onFinish: function (finished) {
          var rec = recommend(finished.results);
          V.store.savePlacement({ level: rec.level, score: rec.score });
          if (V.mastery) V.mastery.setPrior(rec.level, rec.score);
          V.achievements.sync();
          V.app.show(renderResult(finished, rec), "Результат теста");
        }
      }
    });
    return page;
  }

  function renderResult(session, rec) {
    var level = V.course.levelById(rec.level);
    var wrong = session.results.filter(function (r) { return !r.ok; });
    var topics = [];
    wrong.forEach(function (r) {
      var q = V.course.placement.filter(function (x) { return x.id === r.exerciseId; })[0];
      if (q && topics.indexOf(q.topic) < 0) topics.push(q.topic);
    });
    var page = el("div", { class: "placement-result" });
    page.appendChild(el("section", { class: "result-hero card is-passed" },
      V.ui.ring(rec.score, rec.score + "%", "ответов", { size: 132, label: "Результат теста" }),
      el("div", { class: "result-hero-text" },
        el("p", { class: "page-kicker", text: "Проверка уровня" }),
        el("h1", { text: "Рекомендуем " + (V.course.levelLabel(level) ? "классы " + V.course.levelLabel(level) : "") + " · " + level.title }),
        el("p", { class: "result-sub", text: "Вы ответили верно на " + (session.results.length - wrong.length) + " из " + session.results.length + ". Это ориентир по грамматике и лексике, а не полная оценка языка." }),
        el("div", { class: "result-badges" },
          V.ui.badge(level.grade ? "Классы " + level.grade : level.cefr, "primary"),
          V.ui.badge("Можно изменить уровень", "outline")
        )
      )
    ));

    var breakdown = el("section", { class: "card card-pad placement-breakdown" },
      el("div", { class: "card-head" },
        el("div", {}, el("p", { class: "card-kicker", text: "По уровням" }), el("div", { class: "card-title", text: "Где вы уверены" }))
      )
    );
    V.course.levels.forEach(function (l) {
      var asked = session.results.filter(function (r) {
        var q = V.course.placement.filter(function (x) { return x.id === r.exerciseId; })[0];
        return q && q.level === l.id;
      }).length;
      var got = rec.counts[l.id] || 0;
      var total = asked || 0;
      breakdown.appendChild(el("div", { class: "placement-level-row" },
        el("span", { class: "level-stat-code", text: l.code }),
        el("span", { class: "placement-level-body" },
          el("span", { class: "level-stat-head" }, el("b", { text: l.title }), el("small", { text: got + " из " + total })),
          V.ui.progress(total ? Math.round(got / total * 100) : 0, { size: "sm", label: l.code })
        )
      ));
    });
    page.appendChild(breakdown);

    if (topics.length) {
      page.appendChild(el("section", { class: "card card-pad placement-topics" },
        el("p", { class: "card-kicker", text: "Стоит повторить" }),
        el("div", { class: "chips" },
          topics.map(function (t) { return V.ui.badge(t, "neutral"); })
        ),
        el("p", { class: "small muted", text: "Эти темы встретились в вопросах с ошибкой. Их можно найти в курсе." })
      ));
    }

    var actions = el("div", { class: "result-actions" },
      el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () {
          V.store.setProfile({ level: rec.level });
          V.achievements.sync();
          location.hash = "#/course/" + rec.level;
        }
      }, "Начать на классы " + V.course.levelLabel(level), el("span", { html: icon("arrow-right") })),
      el("a", { class: "btn btn-secondary", href: "#/" }, "Оставить текущий уровень"),
      el("button", {
        type: "button", class: "btn btn-ghost",
        onclick: function () {
          var s = V.session.buildPlacement();
          V.session.save(s);
          V.app.show(renderSession(s, false), "Проверка уровня");
        }
      }, "Пройти заново")
    );
    page.appendChild(actions);
    page.appendChild(el("p", { class: "stats-note", text: "Тест не изменил ваш прогресс и статистику. Уровень можно поменять в настройках." }));
    return page;
  }

  V.screens = V.screens || {};
  V.screens.placement = { render: renderIntro };
})();
