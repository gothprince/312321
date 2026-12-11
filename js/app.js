/* Верста — маршрутизация и оболочка */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;

  var moreModal = null;

  function parts() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    return raw.split("/").filter(Boolean);
  }

  function navFor(p) {
    if (!p.length) return "home";
    if (p[0] === "lesson" || p[0] === "checkpoint" || p[0] === "placement") return "course";
    if (p[0] === "reading") return "reading";
    if (p[0] === "review") return "review";
    if (p[0] === "dictionary") return "dictionary";
    if (p[0] === "stats") return "stats";
    if (p[0] === "achievements") return "achievements";
    if (p[0] === "settings") return "settings";
    if (p[0] === "course") return "course";
    return "";
  }

  function titleFor(p, override) {
    if (override) return override;
    if (!p.length) return "Обзор";
    var map = {
      start: "Настройка", placement: "Проверка уровня", course: "Карта курса",
      lesson: "Урок", checkpoint: "Проверка", review: "Повторение",
      dictionary: "Словарь", reading: "Чтение", stats: "Статистика",
      achievements: "Достижения", settings: "Настройки"
    };
    return map[p[0]] || "Верста";
  }

  function updateChrome(pageTitle) {
    var p = parts();
    var state = V.store.get();
    var nav = navFor(p);

    var navNodes = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < navNodes.length; i++) {
      if (navNodes[i].getAttribute("data-nav") === nav) navNodes[i].setAttribute("aria-current", "page");
      else navNodes[i].removeAttribute("aria-current");
    }
    var moreBtn = document.getElementById("moreBtn");
    if (moreBtn) {
      if (["reading", "stats", "achievements", "settings"].indexOf(nav) >= 0) moreBtn.setAttribute("aria-current", "page");
      else moreBtn.removeAttribute("aria-current");
    }

    var crumb = document.getElementById("crumb");
    if (crumb) crumb.textContent = titleFor(p, pageTitle);
    document.title = "Верста — " + titleFor(p, pageTitle);

    var streak = V.store.streak();
    var li = V.store.levelInfo();
    var sv = document.getElementById("streakValue");
    if (sv) sv.textContent = String(streak.current);
    var xv = document.getElementById("xpValue");
    if (xv) xv.textContent = String(state.xp);
    var lv = document.getElementById("levelValue");
    if (lv) lv.textContent = String(li.level);
    var streakChip = document.getElementById("streakChip");
    if (streakChip) streakChip.title = "Дней подряд: " + streak.current + ". Лучшая серия: " + streak.best + ".";

    var due = V.store.dueCount();
    var navDue = document.getElementById("navDue");
    var tabDue = document.getElementById("tabDue");
    [navDue, tabDue].forEach(function (badge) {
      if (!badge) return;
      if (due > 0) { badge.hidden = false; badge.textContent = String(due); }
      else badge.hidden = true;
    });

    if (state.profile.onboarded) {
      var levelId = V.store.currentLevel();
      var level = V.course.levelById(levelId) || V.course.levels[0];
      var lp = V.store.levelProgress(level.id);
      var code = document.getElementById("routeLevelCode");
      var title = document.getElementById("routeLevelTitle");
      var bar = document.getElementById("routeBar");
      var sub = document.getElementById("routeSub");
      if (code) code.textContent = level.code;
      if (title) title.textContent = level.title;
      if (bar) bar.style.width = lp.percent + "%";
      if (sub) sub.textContent = lp.done + " из " + lp.total + " уроков";
    }
  }

  function errorPage(err) {
    var box = el("div", { class: "page-error" },
      el("section", { class: "card card-pad error-card" },
        el("span", { class: "error-icon", html: U.icon("info") }),
        el("h1", { text: "Страница не открылась" }),
        el("p", { class: "muted", text: "Проверьте консоль браузера. Прогресс не пострадал: данные сохраняются отдельно от интерфейса." }),
        el("div", { class: "inline" },
          el("button", { type: "button", class: "btn btn-primary", onclick: function () { location.reload(); } }, "Перезагрузить"),
          el("a", { class: "btn btn-secondary", href: "#/" }, "На главную")
        )
      )
    );
    if (err && window.console) console.error(err);
    return box;
  }

  function notFound() {
    return el("div", { class: "page-error" },
      el("section", { class: "card card-pad error-card" },
        el("span", { class: "error-icon", html: U.icon("map") }),
        el("h1", { text: "Такой страницы нет" }),
        el("p", { class: "muted", text: "Возможно, ссылка устарела. Вернитесь к карте курса или на главную." }),
        el("div", { class: "inline" },
          el("a", { class: "btn btn-primary", href: "#/" }, "На главную"),
          el("a", { class: "btn btn-secondary", href: "#/course" }, "К карте курса")
        )
      )
    );
  }

  function show(node, pageTitle) {
    var view = document.getElementById("view");
    if (!view) return;
    U.clear(view);
    view.appendChild(node);
    updateChrome(pageTitle);
    window.scrollTo(0, 0);
    try { view.focus({ preventScroll: true }); } catch (e) {}
  }

  function renderRoute() {
    var p = parts();
    var state = V.store.get();

    if (!state.profile.onboarded) {
      if (p[0] !== "start") { location.hash = "#/start"; return; }
    } else if (p[0] === "start") {
      location.hash = "#/";
      return;
    }

    var node;
    try {
      if (!p.length) node = V.screens.dashboard.render();
      else if (p[0] === "start") node = V.screens.onboarding.render();
      else if (p[0] === "placement") node = V.screens.placement.render();
      else if (p[0] === "course") node = V.screens.course.render({ level: p[1] });
      else if (p[0] === "lesson") node = V.screens.lesson.render({ id: p[1] });
      else if (p[0] === "checkpoint") node = V.screens.lesson.render({ checkpointId: p[1] });
      else if (p[0] === "review") node = V.screens.review.render();
      else if (p[0] === "dictionary") node = V.screens.dictionary.render();
      else if (p[0] === "reading") node = V.screens.reading.render({ id: p[1] });
      else if (p[0] === "stats") node = V.screens.stats.render();
      else if (p[0] === "achievements") node = V.screens.achievements.render();
      else if (p[0] === "settings") node = V.screens.settings.render();
      else node = notFound();
    } catch (err) {
      node = errorPage(err);
    }
    show(node);
  }

  function applySettings() {
    var motion = V.store.get().settings.motion;
    if (motion === "reduced") document.documentElement.setAttribute("data-motion", "reduced");
    else document.documentElement.removeAttribute("data-motion");
  }

  function openMore() {
    if (moreModal) return;
    var links = [
      ["#/reading", "Чтение", "read"],
      ["#/stats", "Статистика", "chart"],
      ["#/achievements", "Достижения", "medal"],
      ["#/settings", "Настройки", "settings"]
    ];
    var body = el("div", { class: "sheet-list" },
      links.map(function (l) {
        return el("a", {
          class: "nav-item", href: l[0],
          onclick: function () { if (moreModal) moreModal.close(); }
        }, el("span", { html: U.icon(l[2]) }), el("span", { text: l[1] }));
      })
    );
    moreModal = V.ui.modal({
      title: "Ещё",
      body: body,
      actions: [{ label: "Закрыть", kind: "secondary" }],
      onClose: function () { moreModal = null; }
    });
  }

  function boot() {
    applySettings();
    V.achievements.sync();
    var info = V.store.storageInfo();
    if (info.loadError) V.ui.toast(info.loadError, "error", 7000);
    if (!info.available) V.ui.toast("Браузер не разрешает сохранять данные. Прогресс будет доступен только до закрытия вкладки.", "error", 7000);

    var moreBtn = document.getElementById("moreBtn");
    if (moreBtn) moreBtn.addEventListener("click", openMore);

    window.addEventListener("hashchange", function () {
      if (moreModal) { moreModal.close(); moreModal = null; }
      renderRoute();
    });

    window.addEventListener("storage", function (e) {
      if (e.key === V.store.KEY) {
        V.ui.toast("Прогресс изменён в другой вкладке. Перезагрузите страницу, чтобы увидеть актуальные данные.", "info", 5000);
      }
    });

    renderRoute();
  }

  V.app = {
    show: show,
    renderNow: renderRoute,
    go: function (hash) { location.hash = hash; },
    applySettings: applySettings,
    updateChrome: updateChrome
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
