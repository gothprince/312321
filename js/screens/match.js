/* Верста — игра «Match»: соедини слово и перевод */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pickPairs(count) {
    var vocab = shuffle(V.course.vocabulary || []);
    var used = {};
    var out = [];
    for (var i = 0; i < vocab.length && out.length < count; i++) {
      var w = vocab[i];
      var key = String(w.translation || "").toLowerCase();
      if (used[key]) continue;
      used[key] = true;
      out.push(w);
    }
    return out;
  }

  function fmt(ms) {
    var s = ms / 1000;
    return s.toFixed(1).replace(".", ",") + " с";
  }

  function render() {
    var root = el("div", { class: "match-page" });
    var stage = el("div", { class: "match-stage" });
    var timerLabel = el("span", { class: "match-timer", text: "0,0 с" });
    var mistakesLabel = el("span", { class: "match-mistakes", text: "0 ошибок" });
    var best = V.store.matchBest();

    root.appendChild(V.ui.pageHeader({
      kicker: "Мини-игра",
      title: "Собери пары",
      sub: "Соедините английское слово с переводом на время. 8 пар — чем быстрее, тем лучше.",
      actions: el("a", { class: "btn btn-secondary", href: "#/cards" }, "Карточки")
    }));
    root.appendChild(el("div", { class: "match-hud" },
      el("div", { class: "inline" }, el("span", { class: "match-hud-label", text: "Время:" }), timerLabel),
      el("div", { class: "inline" }, el("span", { class: "match-hud-label", text: "Ошибки:" }), mistakesLabel),
      el("div", { class: "inline" }, el("span", { class: "match-hud-label", text: "Рекорд:" }),
        el("b", { text: best ? fmt(best * 1000) : "—" }))
    ));
    root.appendChild(stage);

    var pairs = pickPairs(8);
    var leftOrder = shuffle(pairs);
    var rightOrder = shuffle(pairs);
    var matched = {};
    var selected = null; // { side, id }
    var mistakes = 0;
    var startedAt = null;
    var timer = null;

    function startTimer() {
      if (startedAt) return;
      startedAt = Date.now();
      timer = setInterval(function () {
        if (!document.body.contains(root)) { clearInterval(timer); return; }
        timerLabel.textContent = fmt(Date.now() - startedAt);
      }, 100);
    }

    function draw() {
      U.clear(stage);
      var board = el("div", { class: "match-board" });

      leftOrder.forEach(function (w, i) {
        var right = rightOrder[i];
        var row = el("div", { class: "match-row" });
        row.appendChild(el("button", {
          type: "button", class: "match-item" + (matched[w.id] ? " is-matched" : ""),
          disabled: matched[w.id] ? true : null,
          "data-side": "en", "data-id": w.id,
          title: w.word + " — " + w.transcription,
          "aria-label": w.word + ", произношение " + w.transcription,
          onclick: function () { choose("en", w.id, this); }
        },
          el("span", { class: "match-word", lang: "en", text: w.word }),
          el("span", { class: "match-ipa", text: w.transcription })));
        row.appendChild(el("button", {
          type: "button", class: "match-item" + (matched[w.id] ? " is-matched" : ""),
          disabled: matched[w.id] ? true : null,
          "data-side": "ru", "data-id": w.id,
          "data-pair": right ? right.id : "",
          onclick: function () { choose("ru", w.id, this); }
        }, el("span", { class: "match-translation", text: w.translation })));
        board.appendChild(row);
      });

      stage.appendChild(board);
      stage.appendChild(el("p", { class: "small muted match-note", text: "Нажмите слово слева, затем его перевод справа." }));
    }

    function choose(side, id, node) {
      startTimer();
      if (!selected) {
        selected = { side: side, id: id };
        node.classList.add("is-selected");
        return;
      }
      if (selected.side === side) {
        var prev = stage.querySelector('.match-item[data-side="' + side + '"][data-id="' + selected.id + '"]');
        if (prev) prev.classList.remove("is-selected");
        if (selected.id === id) { selected = null; return; }
        selected = { side: side, id: id };
        node.classList.add("is-selected");
        return;
      }
      var other = stage.querySelector('.match-item[data-side="' + selected.side + '"][data-id="' + selected.id + '"]');
      if (selected.id === id) {
        matched[id] = true;
        if (other) other.classList.add("is-matched");
        node.classList.add("is-matched");
        if (other) other.disabled = true;
        node.disabled = true;
        var w = V.course.vocabById(id);
        if (w && V.audio.has("word." + id)) V.audio.play("word." + id, { text: w.word });
        selected = null;
        if (Object.keys(matched).length === pairs.length) finish();
      } else {
        mistakes += 1;
        mistakesLabel.textContent = mistakes + " " + U.plural(mistakes, "ошибка", "ошибки", "ошибок");
        if (other) other.classList.add("is-wrong");
        node.classList.add("is-wrong");
        var wrong = [other, node];
        setTimeout(function () {
          wrong.forEach(function (n) { if (n) n.classList.remove("is-wrong"); });
        }, 520);
        if (other) other.classList.remove("is-selected");
        selected = null;
      }
    }

    function finish() {
      clearInterval(timer);
      var seconds = Math.round((Date.now() - startedAt) / 100) / 10;
      var res = V.store.setMatchBest(seconds);
      U.clear(stage);
      stage.appendChild(el("section", { class: "card card-pad match-finish" },
        el("div", { class: "match-finish-time" },
          el("b", { text: seconds.toFixed(1).replace(".", ",") + " с" }),
          el("small", { text: "ваше время" })
        ),
        el("div", {},
          el("p", { class: "page-kicker", text: "Все пары найдены" }),
          el("h2", { text: res.best ? "Новый рекорд!" : "Готово" }),
          el("p", { class: "muted", text: "Ошибок: " + mistakes + ". " + (res.best ? "Лучшее время сохранено." : "Лучшее время: " + fmt(res.seconds * 1000) + ".") }),
          el("div", { class: "inline" },
            el("button", { type: "button", class: "btn btn-primary", onclick: function () { V.app.renderNow(); } }, "Ещё раз"),
            el("a", { class: "btn btn-secondary", href: "#/cards" }, "К карточкам")
          )
        )
      ));
    }

    draw();
    return root;
  }

  V.screens = V.screens || {};
  V.screens.match = { render: render };
})();
