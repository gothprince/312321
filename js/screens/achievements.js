/* Верста — достижения */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function render() {
    var list = V.achievements.list();
    var done = list.filter(function (a) { return a.done; }).length;
    var total = list.length;
    var percent = Math.round(done / total * 100);
    var root = el("div", { class: "ach-page" });

    root.appendChild(V.ui.pageHeader({
      kicker: "Мотивация",
      title: "Достижения",
      sub: "Только за реальные действия: уроки, слова, повторения и серии дней. Ничего не выдаётся за просмотр страницы.",
      actions: el("a", { class: "btn btn-secondary", href: "#/stats" }, "Статистика", el("span", { html: icon("chart") }))
    }));

    root.appendChild(el("div", { class: "ach-summary card card-pad" },
      el("div", { class: "ach-summary-text" },
        el("p", { class: "card-kicker", text: "Открыто" }),
        el("div", { class: "ach-summary-count", text: done + " из " + total }),
        el("p", { class: "small muted", text: done ? "Следующая цель — впереди. Прогресс считается автоматически." : "Первое достижение откроется после первого урока." })
      ),
      el("div", { class: "ach-summary-bar" },
        V.ui.progress(percent, { size: "lg", label: "Открыто достижений" }),
        el("span", { class: "small muted", text: percent + "%" })
      )
    ));

    var grid = el("div", { class: "ach-grid" });
    list.forEach(function (a) {
      var card = el("article", { class: "ach-card card" + (a.done ? " is-done" : "") },
        el("div", { class: "ach-card-top" },
          el("span", { class: "ach-icon", html: icon(a.icon) }),
          el("div", { class: "ach-card-title" },
            el("span", { class: "ach-tier", text: a.tier }),
            el("h3", { text: a.title })
          ),
          a.done ? el("span", { class: "ach-check", html: icon("check") }) : el("span", { class: "ach-lock", html: icon("lock") })
        ),
        el("p", { class: "ach-desc", text: a.desc }),
        el("div", { class: "ach-progress" },
          V.ui.progress(a.percent, { size: "sm", label: a.title }),
          el("span", { class: "ach-progress-text", text: a.progress })
        ),
        el("div", { class: "ach-card-foot" },
          a.done ? el("span", { class: "ach-date", text: "Открыто " + U.formatDate(a.date) }) : el("span", { class: "ach-date muted", text: "Ещё не открыто" })
        )
      );
      grid.appendChild(card);
    });
    root.appendChild(grid);
    return root;
  }

  V.screens = V.screens || {};
  V.screens.achievements = { render: render };
})();
