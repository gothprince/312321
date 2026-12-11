/* Верста — словарь */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var filters = { q: "", level: "all", status: "all", category: "all", limit: 18 };

  function statusOf(wordId) {
    var item = V.store.get().srs[wordId];
    if (!item) return { key: "new", label: "не в повторении", kind: "neutral" };
    if (item.box <= 1) return { key: "learning", label: "учится", kind: "accent" };
    if (item.box <= 3) return { key: "known", label: "знакомо", kind: "primary" };
    return { key: "strong", label: "закреплено", kind: "success" };
  }

  function matches(w) {
    if (filters.level !== "all" && w.level !== filters.level) return false;
    if (filters.category !== "all" && w.category !== filters.category) return false;
    var st = statusOf(w.id);
    if (filters.status === "new" && st.key !== "new") return false;
    if (filters.status === "learning" && st.key !== "learning") return false;
    if (filters.status === "known" && !(st.key === "known" || st.key === "strong")) return false;
    var q = filters.q.trim().toLowerCase();
    if (q) {
      var hay = (w.word + " " + w.translation + " " + w.example + " " + w.exampleRu + " " + w.category + " " + w.pos).toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function addWord(id, silent) {
    var added = V.store.addWords([id]);
    if (added) {
      if (!silent) V.ui.toast("Слово добавлено в повторение.", "success");
    } else if (!silent) {
      V.ui.toast("Слово уже в повторении.", "info");
    }
    return added;
  }

  function wordModal(w, onAdd) {
    var st = statusOf(w.id);
    var item = V.store.get().srs[w.id];
    var body = el("div", { class: "word-modal" },
      el("div", { class: "word-modal-head" },
        el("div", {},
          el("div", { class: "word-modal-word", lang: "en", text: w.word }),
          el("div", { class: "word-modal-ipa ipa", text: w.transcription }),
          el("div", { class: "muted small", text: w.pos })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word })
      ),
      el("div", { class: "word-modal-translation", text: w.translation }),
      w.note ? el("p", { class: "word-modal-note", text: w.note }) : null,
      el("div", { class: "word-modal-example" },
        el("p", { lang: "en", text: w.example }),
        el("p", { class: "muted", text: w.exampleRu })
      ),
      el("div", { class: "word-modal-meta" },
        V.ui.badge("Уровень " + (V.course.levelById(w.level) || {}).code, "outline"),
        V.ui.badge(w.category, "neutral"),
        V.ui.badge(st.label, st.kind)
      ),
      item ? el("p", { class: "small muted", text: "Повторение: коробка " + item.box + " из 6, следующая дата — " + U.formatDate(item.due) + "." }) : null
    );
    var actions = [{ label: "Закрыть", kind: "secondary" }];
    if (!item) {
      actions.unshift({
        label: "В повторение", kind: "primary",
        onClick: function () { addWord(w.id); if (onAdd) onAdd(); }
      });
    } else {
      actions.unshift({
        label: "К повторению", kind: "primary",
        onClick: function () { location.hash = "#/review"; }
      });
    }
    return V.ui.modal({ title: "Слово", subtitle: w.category, body: body, actions: actions, size: "lg" });
  }

  function wordCard(w, onAdd) {
    var st = statusOf(w.id);
    var card = el("article", { class: "dict-card" },
      el("div", { class: "dict-card-head" },
        el("button", {
          type: "button", class: "dict-word-btn",
          onclick: function () { wordModal(w, onAdd); },
          "aria-label": "Открыть слово " + w.word
        },
          el("span", { class: "dict-word", lang: "en", text: w.word }),
          el("span", { class: "dict-ipa ipa", text: w.transcription })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word })
      ),
      el("p", { class: "dict-translation", text: w.translation }),
      el("p", { class: "dict-example", lang: "en", text: w.example }),
      el("div", { class: "dict-card-foot" },
        V.ui.badge(st.label, st.kind),
        st.key === "new" ? el("button", {
          type: "button", class: "btn btn-ghost btn-sm",
          onclick: function () { addWord(w.id); if (onAdd) onAdd(); }
        }, "В повторение") : el("a", { class: "btn btn-ghost btn-sm", href: "#/review" }, "Повторить")
      )
    );
    return card;
  }

  function render() {
    var all = V.course.vocabulary;
    var root = el("div", { class: "dict-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Лексика",
      title: "Словарь",
      sub: "75 слов курса с транскрипцией, примером и озвучкой. Слова из уроков попадают в повторение автоматически.",
      actions: el("button", {
        type: "button", class: "btn btn-secondary",
        onclick: function () {
          var ids = all.filter(function (w) { return matches(w); }).map(function (w) { return w.id; });
          var added = V.store.addWords(ids);
          V.ui.toast(added ? "Добавлено слов: " + added : "Все найденные слова уже в повторении.", added ? "success" : "info");
          redraw();
        }
      }, "Добавить все")
    }));

    var search = el("input", {
      type: "search", class: "input", placeholder: "Например, «hello» или «время»",
      "aria-label": "Поиск по словарю", value: filters.q
    });
    search.addEventListener("input", U.debounce(function () {
      filters.q = search.value;
      filters.limit = 18;
      redraw();
    }, 120));

    var toolbar = el("div", { class: "dict-toolbar card" },
      el("div", { class: "dict-search input-wrap" },
        el("span", { html: icon("search") }),
        search
      ),
      el("div", { class: "dict-filter-row" },
        el("span", { class: "filter-label", text: "Уровень" }),
        el("div", { class: "chips", id: "levelChips" }),
        el("span", { class: "filter-label", text: "Статус" }),
        el("div", { class: "chips", id: "statusChips" }),
        el("label", { class: "dict-category" },
          el("span", { class: "sr-only", text: "Категория" }),
          categorySelect()
        )
      )
    );
    root.appendChild(toolbar);

    var meta = el("div", { class: "dict-meta" });
    var grid = el("div", { class: "dict-grid" });
    var moreWrap = el("div", { class: "dict-more" });
    root.appendChild(meta);
    root.appendChild(grid);
    root.appendChild(moreWrap);

    function categorySelect() {
      var cats = Array.from(new Set(all.map(function (w) { return w.category; }))).sort();
      var sel = el("select", { class: "select", "aria-label": "Категория" },
        el("option", { value: "all" }, "Все темы"),
        cats.map(function (c) { return el("option", { value: c }, c); })
      );
      sel.value = filters.category;
      sel.addEventListener("change", function () { filters.category = sel.value; filters.limit = 18; redraw(); });
      return sel;
    }

    function chips() {
      var levelBox = toolbar.querySelector("#levelChips");
      U.clear(levelBox);
      [["all", "Все"], ["a1", "A1"], ["a2", "A2"], ["b1", "B1"]].forEach(function (pair) {
        levelBox.appendChild(el("button", {
          type: "button", class: "chip", "aria-pressed": filters.level === pair[0] ? "true" : "false",
          onclick: function () { filters.level = pair[0]; filters.limit = 18; redraw(); }
        }, pair[1]));
      });
      var statusBox = toolbar.querySelector("#statusChips");
      U.clear(statusBox);
      [["all", "Все"], ["new", "Не добавлены"], ["learning", "Учатся"], ["known", "Знакомы"]].forEach(function (pair) {
        statusBox.appendChild(el("button", {
          type: "button", class: "chip", "aria-pressed": filters.status === pair[0] ? "true" : "false",
          onclick: function () { filters.status = pair[0]; filters.limit = 18; redraw(); }
        }, pair[1]));
      });
    }

    function redraw() {
      chips();
      var found = all.filter(matches);
      U.clear(meta);
      meta.appendChild(el("p", { class: "small muted", text: "Найдено: " + found.length + " из " + all.length + "." }));
      U.clear(grid);
      if (!found.length) {
        grid.appendChild(V.ui.emptyState("Ничего не найдено", "Измените запрос или сбросьте фильтры.", el("button", {
          type: "button", class: "btn btn-secondary",
          onclick: function () { filters = { q: "", level: "all", status: "all", category: "all", limit: 18 }; V.screens.dictionary.reset(); V.app.renderNow(); }
        }, "Сбросить фильтры")));
      } else {
        found.slice(0, filters.limit).forEach(function (w) { grid.appendChild(wordCard(w, redraw)); });
      }
      U.clear(moreWrap);
      if (found.length > filters.limit) {
        moreWrap.appendChild(el("button", {
          type: "button", class: "btn btn-secondary",
          onclick: function () { filters.limit += 18; redraw(); }
        }, "Показать ещё " + Math.min(18, found.length - filters.limit)));
      }
      var stats = V.store.get();
      var inSrs = Object.keys(stats.srs).length;
      var known = V.store.srsKnown();
      var oldSummary = root.querySelector(".dict-summary");
      if (oldSummary) oldSummary.parentNode.removeChild(oldSummary);
      var summary = el("div", { class: "dict-summary" },
        V.ui.statTile("Всего слов", all.length, "В курсе", "book"),
        V.ui.statTile("В повторении", inSrs, "Добавлены", "repeat"),
        V.ui.statTile("Знакомо", known, "Коробка 3+", "check")
      );
      root.insertBefore(summary, meta);
    }

    redraw();
    return root;
  }

  function reset() {
    filters = { q: "", level: "all", status: "all", category: "all", limit: 18 };
  }

  V.screens = V.screens || {};
  V.screens.dictionary = { render: render, reset: reset };
})();
