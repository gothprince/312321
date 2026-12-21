/* Верста — словарь */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  var filters = { q: "", level: "all", status: "all", category: "all", module: "all", limit: 18 };
  var MODULE_WORDS = null;

  function moduleWordMap() {
    if (MODULE_WORDS) return MODULE_WORDS;
    MODULE_WORDS = {};
    V.course.modules.forEach(function (mod) {
      if (mod.type !== "module") return;
      var set = {};
      V.course.lessonsOfModule(mod.id).forEach(function (lesson) {
        (lesson.vocab || []).forEach(function (id) { set[id] = true; });
      });
      MODULE_WORDS[mod.id] = set;
    });
    return MODULE_WORDS;
  }

  function moduleLabel(mod) {
    var level = V.course.levelById(mod.level);
    return "Классы " + (level ? V.course.levelLabel(level) : "") + " · " + mod.number + ". " + mod.title;
  }

  function statusOf(wordId) {
    var state = V.store.get();
    var item = state.srs[wordId];
    if (!item) {
      if ((state.pending || []).indexOf(wordId) >= 0) return { key: "pending", label: "в очереди", kind: "neutral" };
      return { key: "new", label: "не в повторении", kind: "neutral" };
    }
    if (item.box <= 1) return { key: "learning", label: "учится", kind: "accent" };
    if (item.box >= 3 && item.produced) return { key: "known", label: "знакомо", kind: "primary" };
    return { key: "learning", label: "в работе", kind: "accent" };
  }

  function levelMatches(wordLevel) {
    if (filters.level === "all") return true;
    if (filters.level === "c1-c2") return wordLevel === "c1" || wordLevel === "c2";
    return wordLevel === filters.level;
  }

  function matches(w) {
    if (!levelMatches(w.level)) return false;
    if (filters.category !== "all" && w.category !== filters.category) return false;
    if (filters.module !== "all") {
      var set = moduleWordMap()[filters.module];
      if (!set || !set[w.id]) return false;
    }
    var st = statusOf(w.id);
    if (filters.status === "new" && st.key !== "new" && st.key !== "pending") return false;
    if (filters.status === "learning" && st.key !== "learning") return false;
    if (filters.status === "known" && st.key !== "known" && st.key !== "strong") return false;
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
      if (!silent) V.ui.toast("Слово добавлено в очередь на изучение.", "success");
    } else if (!silent) {
      V.ui.toast("Слово уже в очереди или в повторении.", "info");
    }
    return added;
  }

  function startWord(id, onDone) {
    var promoted = V.store.promoteWords ? V.store.promoteWords([id]) : [];
    if (promoted.length) {
      V.ui.toast("Слово в изучении.", "success");
      if (onDone) onDone();
      return true;
    }
    if (V.store.newLimitRemaining && V.store.newLimitRemaining() === 0) {
      V.ui.toast("На сегодня новых слов достаточно — 5. Продолжим завтра.", "info");
    } else {
      V.ui.toast("Не удалось начать изучение слова.", "info");
    }
    return false;
  }

  function wordModal(w, onAdd) {
    var st = statusOf(w.id);
    var item = V.store.get().srs[w.id];
    var body = el("div", { class: "word-modal" },
      el("div", { class: "word-modal-head" },
        el("div", {},
          el("div", { class: "word-modal-word", lang: "en", text: w.word }),
          el("div", { class: "word-modal-ipa ipa", text: w.transcription }),
          w.ru ? el("div", { class: "word-modal-ru ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null,
          el("div", { class: "muted small", text: w.pos })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word })
      ),
      el("div", { class: "word-modal-translation", text: w.translation }),
w.note ? el("p", { class: "word-modal-note", text: w.note }) : null,
      w.example ? el("div", { class: "word-modal-example" },
        el("p", { lang: "en", text: w.example }),
        el("p", { class: "muted", text: w.exampleRu })
      ) : null,
      el("div", { class: "word-modal-meta" },
        V.ui.badge("Классы " + (V.course.levelLabel(V.course.levelById(w.level)) || ""), "outline"),
        V.ui.badge(w.category, "neutral"),
        V.ui.badge(st.label, st.kind)
      ),
      item ? el("p", { class: "small muted", text: "Повторение: следующее появление — " + U.formatDate(item.due) + "." }) : null
    );
    var actions = [{ label: "Закрыть", kind: "secondary" }];
    if (!item && st.key === "pending") {
      actions.unshift({
        label: "Начать изучение", kind: "primary",
        onClick: function () { startWord(w.id, onAdd); }
      });
    } else if (!item) {
      actions.unshift({
        label: "В очередь на изучение", kind: "primary",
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
          el("span", { class: "dict-ipa ipa", text: w.transcription }),
          w.ru ? el("span", { class: "dict-ru ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word })
      ),
el("p", { class: "dict-translation", text: w.translation }),
      w.example ? el("p", { class: "dict-example", lang: "en", text: w.example }) : null,
      el("div", { class: "dict-card-foot" },
        V.ui.badge(st.label, st.kind),
        st.key === "new" ? el("button", {
          type: "button", class: "btn btn-ghost btn-sm",
          onclick: function () { addWord(w.id); if (onAdd) onAdd(); }
        }, "В очередь")
          : st.key === "pending" ? el("button", {
              type: "button", class: "btn btn-ghost btn-sm",
              onclick: function () { startWord(w.id, onAdd); }
            }, "Начать изучение")
            : el("a", { class: "btn btn-ghost btn-sm", href: "#/review" }, "Повторить")
      )
    );
    return card;
  }

  function redrawCustom(box) {
    var list = V.store.customWords();
    U.clear(box);
    box.appendChild(el("div", { class: "dict-custom-head" },
      el("div", {},
        el("p", { class: "card-kicker", text: "Мои слова" }),
        el("p", { class: "dict-custom-sub small muted", text: "Добавьте свои слова — они появятся в словаре и попадут в повторение." })
      ),
      el("span", { class: "small muted", text: list.length + " " + U.plural(list.length, "слово", "слова", "слов") })
    ));

    var formWrap = el("div", { class: "dict-custom-form" });
    var wordInput = el("input", { type: "text", class: "input", placeholder: "Слово, например «apple»", "aria-label": "Слово", maxlength: 60 });
    var transInput = el("input", { type: "text", class: "input", placeholder: "Перевод, например «яблоко»", "aria-label": "Перевод", maxlength: 120 });
    var addBtn = el("button", { type: "button", class: "btn btn-primary" }, "Добавить");
    function submit() {
      var word = wordInput.value.trim();
      var tr = transInput.value.trim();
      if (!word) { V.ui.toast("Напишите слово.", "error"); return; }
      var id = V.store.addCustomWord(word, tr);
      V.ui.toast("Слово «" + word + "» добавлено в повторение.", "success");
      wordInput.value = "";
      transInput.value = "";
      wordInput.focus();
      redrawCustom(box);
    }
    addBtn.addEventListener("click", submit);
    wordInput.addEventListener("keydown", function (e) { if (e.key === "Enter") transInput.focus(); });
    transInput.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
    formWrap.appendChild(wordInput);
    formWrap.appendChild(transInput);
    formWrap.appendChild(addBtn);
    box.appendChild(formWrap);

    if (!list.length) {
      box.appendChild(el("p", { class: "dict-custom-empty small muted", text: "Пока пусто. Так можно выучить слова из учебника или свои собственные." }));
      return;
    }

    var items = el("div", { class: "dict-custom-list" });
    list.forEach(function (w) {
      items.appendChild(el("div", { class: "dict-custom-row" },
        el("div", { class: "dict-custom-word" },
          el("b", { lang: "en", text: w.word }),
          w.transcription ? el("span", { class: "ipa", text: w.transcription }) : null,
          el("span", { class: "dict-custom-trans", text: w.translation || "—" })
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать слово " + w.word }),
        el("button", {
          type: "button", class: "btn btn-ghost btn-sm dict-custom-del", "aria-label": "Удалить слово " + w.word,
          onclick: function () {
            V.store.removeCustomWord(w.id);
            V.ui.toast("Слово удалено.", "info");
            redrawCustom(box);
          }
        }, "Удалить")
      ));
    });
    box.appendChild(items);
  }

  function render() {
    var all = V.course.vocabulary;
    var root = el("div", { class: "dict-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Лексика",
      title: "Словарь",
      sub: V.course.vocabulary.length + " слов курса с транскрипцией, примером и озвучкой. Слова из уроков попадают в очередь на изучение автоматически — начинаем до 5 новых слов в день.",
      actions: el("button", {
        type: "button", class: "btn btn-secondary",
        onclick: function () {
          var ids = all.filter(function (w) { return matches(w); }).map(function (w) { return w.id; });
          var newIds = ids.filter(function (id) { return !V.store.get().srs[id]; });
          if (!newIds.length) {
            V.ui.toast("Все найденные слова уже в повторении.", "info");
            return;
          }
          V.ui.confirm({
            title: "Добавить слова в повторение?",
            subtitle: "Найдено слов: " + ids.length,
            body: "В очередь на изучение будет добавлено " + newIds.length + " слов. Учить их начнём постепенно — до 5 новых слов в день.",
            confirmLabel: "Добавить " + newIds.length
          }).then(function (ok) {
            if (!ok) return;
            var added = V.store.addWords(ids);
            V.ui.toast(added ? "Добавлено в очередь: " + added : "Все найденные слова уже в очереди или в повторении.", added ? "success" : "info");
            redraw();
          });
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
      el("details", { class: "dict-filters" },
        el("summary", { class: "dict-filters-summary" },
          el("span", { text: "Фильтры" }),
          el("span", { class: "dash-more-icon", html: icon("chevron-down") })
        ),
        el("div", { class: "dict-filter-row" },
          el("span", { class: "filter-label", text: "Уровень" }),
          el("div", { class: "chips", id: "levelChips" }),
          el("span", { class: "filter-label", text: "Статус" }),
          el("div", { class: "chips", id: "statusChips" }),
          el("label", { class: "dict-category" },
            el("span", { class: "sr-only", text: "Модуль" }),
            moduleSelect()
          ),
          el("label", { class: "dict-category" },
            el("span", { class: "sr-only", text: "Категория" }),
            categorySelect()
          )
        )
      )
    );
root.appendChild(toolbar);

    var customBox = el("section", { class: "card card-pad dict-custom" });
    root.appendChild(customBox);
    redrawCustom(customBox);

    var meta = el("div", { class: "dict-meta" });
    var grid = el("div", { class: "dict-grid" });
    var moreWrap = el("div", { class: "dict-more" });
    root.appendChild(meta);
    root.appendChild(grid);
    root.appendChild(moreWrap);

    function moduleSelect() {
      var sel = el("select", { class: "select", "aria-label": "Модуль Spotlight" },
        el("option", { value: "all" }, "Все модули Spotlight")
      );
      var groups = {};
      V.course.modules.forEach(function (mod) {
        if (mod.type !== "module") return;
        if (!groups[mod.level]) {
          var level = V.course.levelById(mod.level);
          groups[mod.level] = el("optgroup", { label: level ? "Классы " + V.course.levelLabel(level) + " · " + level.title : mod.level });
          sel.appendChild(groups[mod.level]);
        }
        groups[mod.level].appendChild(el("option", { value: mod.id }, mod.number + ". " + mod.title));
      });
      sel.value = filters.module;
      sel.addEventListener("change", function () {
        filters.module = sel.value;
        filters.limit = 18;
        redraw();
      });
      return sel;
    }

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
      var pairs = [["all", "Все"]];
      V.course.levels.forEach(function (level) {
        if (level.gradeGroup === "c1-c2") {
          if (!pairs.some(function (p) { return p[0] === "c1-c2"; })) pairs.push(["c1-c2", level.grade + " класс"]);
          return;
        }
        pairs.push([level.id, V.course.levelLabel(level) + " класс"]);
      });
      pairs.forEach(function (pair) {
        levelBox.appendChild(el("button", {
          type: "button", class: "chip", "aria-pressed": filters.level === pair[0] ? "true" : "false",
          onclick: function () {
            filters.level = pair[0];
            if (filters.module !== "all") {
              var mod = V.course.moduleById(filters.module);
              var groupOk = !mod || pair[0] === "all" ||
                mod.level === pair[0] ||
                (pair[0] === "c1-c2" && (mod.level === "c1" || mod.level === "c2"));
              if (!groupOk) filters.module = "all";
            }
            filters.limit = 18;
            redraw();
          }
        }, pair[1]));
      });
      var statusBox = toolbar.querySelector("#statusChips");
      U.clear(statusBox);
      [["all", "Все"], ["new", "Новые"], ["learning", "Учатся"], ["known", "Знакомы"]].forEach(function (pair) {
        statusBox.appendChild(el("button", {
          type: "button", class: "chip", "aria-pressed": filters.status === pair[0] ? "true" : "false",
          onclick: function () { filters.status = pair[0]; filters.limit = 18; redraw(); }
        }, pair[1]));
      });
    }

    function redraw() {
      chips();
      var moduleSel = toolbar.querySelector('select[aria-label="Модуль Spotlight"]');
      if (moduleSel) moduleSel.value = filters.module;
      var found = all.filter(matches);
      U.clear(meta);
      meta.appendChild(el("p", { class: "small muted", text: "Найдено: " + found.length + " из " + all.length + "." }));
      U.clear(grid);
      if (!found.length) {
        grid.appendChild(V.ui.emptyState("Ничего не найдено", "Измените запрос или сбросьте фильтры.", el("button", {
          type: "button", class: "btn btn-secondary",
          onclick: function () { filters = { q: "", level: "all", status: "all", category: "all", module: "all", limit: 18 }; V.screens.dictionary.reset(); V.app.renderNow(); }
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

    try {
      var targetId = window.sessionStorage.getItem("versta.wordTarget");
      if (targetId) {
        window.sessionStorage.removeItem("versta.wordTarget");
        var targetWord = V.course.vocabById(targetId);
        if (targetWord) setTimeout(function () { wordModal(targetWord, redraw); }, 60);
      }
    } catch (e) {}

    return root;
  }

  function reset() {
    filters = { q: "", level: "all", status: "all", category: "all", module: "all", limit: 18 };
  }

  V.screens = V.screens || {};
  V.screens.dictionary = { render: render, reset: reset };
})();

