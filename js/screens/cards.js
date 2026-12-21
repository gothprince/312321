/* Верста — флеш-карточки слов */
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

  function buildDeck(mode) {
    var all = V.course.vocabulary || [];
    if (mode === "due") {
      var ids = V.store.dueWords();
      return shuffle(all.filter(function (w) { return ids.indexOf(w.id) >= 0; }));
    }
    if (mode === "new") {
      var srs = V.store.get().srs;
      return shuffle(all.filter(function (w) { return !srs[w.id]; }));
    }
    return shuffle(all);
  }

  function render() {
    var state = V.store.get();
    var root = el("div", { class: "cards-page" });
    var mode = V.store.dueCount() ? "due" : "all";
    var deck = buildDeck(mode);
    var index = 0;
    var flipped = false;
    var known = 0;
    var unknown = 0;
    var limitShown = false;

    root.appendChild(V.ui.pageHeader({
      kicker: "Слова",
      title: "Карточки",
      sub: "Смотрите слово, вспоминайте перевод и отмечайте: знаю или ещё учить. Отметки сразу попадают в интервальное повторение.",
      actions: el("a", { class: "btn btn-secondary", href: "#/dictionary" }, "Словарь")
    }));

    var modeBox = el("div", { class: "seg", role: "group", "aria-label": "Набор карточек" });
    [["due", "К повторению"], ["new", "Новые"], ["all", "Все слова"]].forEach(function (pair) {
      var btn = el("button", {
        type: "button", "aria-pressed": pair[0] === mode ? "true" : "false",
        onclick: function () {
          mode = pair[0];
          Array.prototype.forEach.call(modeBox.children, function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          restart();
        }
      }, pair[1]);
      modeBox.appendChild(btn);
    });
    root.appendChild(el("div", { class: "cards-toolbar" }, modeBox));

    var stage = el("div", { class: "cards-stage" });
    root.appendChild(stage);

    function restart() {
      deck = buildDeck(mode);
      index = 0;
      known = 0;
      unknown = 0;
      flipped = false;
      draw();
    }

    function draw() {
      U.clear(stage);
      if (!deck.length) {
        stage.appendChild(V.ui.emptyState(
          mode === "due" ? "На сегодня всё" : "Пока нет слов",
          mode === "due" ? "Слова на повторение закончились. Загляните в «Новые» или в словарь." : "Добавьте слова из уроков или словаря.",
          el("a", { class: "btn btn-primary", href: "#/dictionary" }, "Открыть словарь")
        ));
        return;
      }
      if (index >= deck.length) { drawFinish(); return; }

      var w = deck[index];
      var card = el("section", { class: "flashcard" + (flipped ? " is-flipped" : "") },
        el("div", { class: "flashcard-top" },
          el("span", { class: "small muted", text: "Карточка " + (index + 1) + " из " + deck.length }),
          w.ru ? V.ui.badge("[" + w.ru + "]", "neutral") : null
        ),
        el("div", { class: "flashcard-word", lang: "en", text: w.word }),
        el("div", { class: "flashcard-ipa" },
          el("span", { class: "ipa", text: w.transcription }),
          w.ru ? el("span", { class: "ipa-ru", text: " [" + w.ru + "]" }) : null
        ),
        flipped ? el("div", { class: "flashcard-back" },
          el("div", { class: "flashcard-translation", text: w.translation }),
          el("div", { class: "flashcard-example" },
            el("p", { lang: "en", text: w.example }),
            el("p", { class: "muted", text: w.exampleRu })
          ),
          el("div", { class: "flashcard-actions" },
            V.ui.badge("Классы " + (V.course.levelLabel(V.course.levelById(w.level)) || ""), "outline"),
            V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать " + w.word })
          )
        ) : el("p", { class: "flashcard-hint", text: "Вспомните перевод и нажмите «Показать»." }),
        el("div", { class: "flashcard-foot" },
          !flipped
            ? el("button", { type: "button", class: "btn btn-primary btn-lg", onclick: flip }, "Показать перевод")
            : el("div", { class: "flashcard-answers" },
                el("button", { type: "button", class: "btn btn-danger", onclick: function () { answer(false); } }, "Не знаю"),
                el("button", { type: "button", class: "btn btn-primary", onclick: function () { answer(true); } }, "Знаю")
              )
        ),
        el("p", { class: "flashcard-swipe-hint", text: "Свайп: ← не знаю · → знаю" })
      );
      stage.appendChild(card);
      attachSwipe(card);
      var bar = V.ui.progress(Math.round(index / deck.length * 100), { size: "sm", label: "Прогресс карточек" });
      stage.appendChild(el("div", { class: "cards-progress" }, bar));
    }

    function flip() { flipped = true; draw(); }

    function attachSwipe(node) {
      var startX = null;
      var startY = null;
      var deltaX = 0;
      node.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        deltaX = 0;
        node.classList.add("is-dragging");
      });
      node.addEventListener("touchmove", function (e) {
        if (startX == null) return;
        var dx = e.touches[0].clientX - startX;
        var dy = e.touches[0].clientY - startY;
        if (Math.abs(dy) > Math.abs(dx)) {
          node.classList.remove("is-dragging");
          startX = null;
          return;
        }
        if (e.cancelable) e.preventDefault();
        deltaX = dx;
        node.style.transform = "translateX(" + (dx * 0.4) + "px) rotate(" + (dx * 0.02) + "deg)";
      });
      node.addEventListener("touchend", function () {
        node.classList.remove("is-dragging");
        node.style.transform = "";
        if (startX == null) return;
        var dx = deltaX;
        startX = null;
        deltaX = 0;
        if (Math.abs(dx) > 70 && flipped && index < deck.length) {
          answer(dx > 0);
        }
      });
    }

    function answer(ok) {
      var w = deck[index];
      if (!V.store.get().srs[w.id]) {
        V.store.addWords([w.id]);
        var promoted = V.store.promoteWords ? V.store.promoteWords([w.id]) : [];
        if (!promoted.length) {
          index++;
          flipped = false;
          if (!limitShown) {
            limitShown = true;
            V.ui.toast("На сегодня новых слов достаточно — 5. Слово осталось в очереди.", "info");
          }
          draw();
          return;
        }
      }
      V.store.recordReview(w.id, ok, { mode: "cards" });
      if (ok) known++; else unknown++;
      index++;
      flipped = false;
      draw();
    }

    function drawFinish() {
      var total = known + unknown;
      var percent = total ? Math.round(known / total * 100) : 0;
      stage.appendChild(el("section", { class: "card card-pad cards-finish" },
        V.ui.ring(percent, percent + "%", "знаю", { size: 132, label: "Результат карточек" }),
        el("div", {},
          el("p", { class: "page-kicker", text: "Колода пройдена" }),
          el("h2", { text: known + " из " + total + " на «знаю»" }),
          el("p", { class: "muted", text: "Слова с «не знаю» вернутся завтра. Остальные — по интервалам." }),
          el("div", { class: "inline" },
            el("button", { type: "button", class: "btn btn-primary", onclick: restart }, "Ещё раз"),
            el("a", { class: "btn btn-secondary", href: "#/review" }, "К повторению")
          )
        )
      ));
    }

    document.addEventListener("keydown", function onKey(e) {
      if (!document.body.contains(stage)) { document.removeEventListener("keydown", onKey); return; }
      if (document.querySelector(".modal-overlay")) return;
      if (e.key === " " || e.key === "Enter") {
        if (!flipped && index < deck.length) { e.preventDefault(); flip(); }
      } else if (flipped && e.key === "1") { answer(false); }
      else if (flipped && e.key === "2") { answer(true); }
    });

    restart();
    return root;
  }

  V.screens = V.screens || {};
  V.screens.cards = { render: render };
})();
