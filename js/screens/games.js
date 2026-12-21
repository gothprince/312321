/* Верста — все игры в одном месте */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var el = V.util.el;
  var icon = V.util.icon;

  var GAMES = [
    {
      href: "#/cards", title: "Карточки", desc: "Учите слова: смотрите, вспоминайте, свайпайте «знаю / не знаю».", icon: "layers"
    },
    {
      href: "#/match", title: "Собери пары", desc: "На время соединяйте английское слово с переводом.", icon: "shuffle"
    }
  ];

  function render() {
    var root = el("div", { class: "games-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Игры",
      title: "Игры",
      sub: "Тренируйте слова в игровом формате. Отметки сразу попадают в повторение.",
      actions: el("a", { class: "btn btn-secondary", href: "#/review" }, "Повторение", el("span", { html: icon("repeat") }))
    }));

    var grid = el("div", { class: "games-grid" });
    GAMES.forEach(function (g) {
      grid.appendChild(el("a", { class: "game-card", href: g.href },
        el("span", { class: "game-card-icon", html: icon(g.icon) }),
        el("span", { class: "game-card-body" },
          el("b", { text: g.title }),
          el("span", { class: "small muted", text: g.desc })
        ),
        el("span", { class: "game-card-arrow", html: icon("arrow-right") })
      ));
    });
    root.appendChild(grid);
    root.appendChild(el("p", { class: "games-note" }, "Игры пополняют повторение: слова, на которые ответили «не знаю», вернутся завтра в «Повторить сегодня»."));
    return root;
  }

  V.screens = V.screens || {};
  V.screens.games = { render: render };
})();