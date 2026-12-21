/* Верста — универсальный движок упражнений */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  // Only one exercise runner is visible at a time. A single document-level
  // listener lets the active runner support keyboard shortcuts without
  // accumulating listeners when the user navigates between screens.
  var activeKeyHandler = null;
  document.addEventListener("keydown", function (e) {
    if (activeKeyHandler) activeKeyHandler(e);
  });

  var VOCAB_BY_WORD = null;

  function vocabByWord() {
    if (VOCAB_BY_WORD) return VOCAB_BY_WORD;
    VOCAB_BY_WORD = {};
    (V.course.vocabulary || []).forEach(function (w) {
      var key = String(w.word || "").toLowerCase();
      if (key && !VOCAB_BY_WORD[key]) VOCAB_BY_WORD[key] = w;
    });
    return VOCAB_BY_WORD;
  }

  function vocabForText(text) {
    var key = String(text || "").toLowerCase().trim().replace(/^[\s"'«»]+|[\s"'«».!?,;:]+$/g, "");
    return vocabByWord()[key] || null;
  }

  function audioFor(item) {
    if (item.type === "listen" && V.audio.has("listen." + item.id)) return "listen." + item.id;
    if (item.wordId && V.audio.has("word." + item.wordId)) return "word." + item.wordId;
    if (item.audio && V.audio.has(item.audio)) return item.audio;
    var w = vocabForText(item.answer);
    if (w && V.audio.has("word." + w.id)) return "word." + w.id;
    if (V.audio.has("answer." + item.id)) return "answer." + item.id;
    return "";
  }

  function diffPair(given, expected) {
    var a = String(given == null ? "" : given);
    var b = String(expected == null ? "" : expected);
    var n = Math.min(a.length, b.length);
    var start = 0;
    while (start < n && a.charAt(start).toLowerCase() === b.charAt(start).toLowerCase()) start += 1;
    var end = 0;
    while (end < n - start && a.charAt(a.length - 1 - end).toLowerCase() === b.charAt(b.length - 1 - end).toLowerCase()) end += 1;
    return {
      givenPre: a.slice(0, start),
      givenMid: a.slice(start, a.length - end),
      givenPost: a.slice(a.length - end),
      expectedPre: b.slice(0, start),
      expectedMid: b.slice(start, b.length - end),
      expectedPost: b.slice(b.length - end)
    };
  }

  function isTextAnswer(it) {
    if (it.type === "choice") return false;
    if (it.type === "listen" && it.mode !== "gap") return false;
    return true;
  }

  function comparisonLines(it, given) {
    var d = diffPair(given, it.answer);
    return [
      el("p", { class: "feedback-given" },
        el("span", { class: "feedback-label", text: "Ваш ответ: " }),
        d.givenPre,
        d.givenMid ? el("mark", { class: "diff-bad", text: d.givenMid }) : null,
        d.givenPost
      ),
      el("p", { class: "feedback-answer" },
        el("span", { class: "feedback-label", text: "Правильный ответ: " }),
        d.expectedPre,
        el("mark", { class: "diff-good", text: d.expectedMid || it.answer }),
        d.expectedPost
      )
    ];
  }

  function translationFor(item) {
    if (item.wordId) {
      var ww = V.course.vocabById(item.wordId);
      if (ww && ww.translation) return ww.translation;
    }
    var w = vocabForText(item.answer);
    if (w && w.translation) return w.translation;
    if (item.accept && item.accept.length) {
      var a = vocabForText(item.accept[0]);
      if (a && a.translation) return a.translation;
    }
    return "";
  }

  function ruleTopicFor(it, session) {
    var lessonId = null;
    if (session.kind === "lesson") lessonId = session.id;
    if (session.meta && session.meta.topicId) {
      var topics = V.course.topics || [];
      for (var i = 0; i < topics.length; i++) {
        if (topics[i].id === session.meta.topicId) return topics[i];
      }
    }
    if (!lessonId && it.id) {
      var mark = it.id.indexOf("-e");
      if (mark > 0) lessonId = it.id.slice(0, mark);
    }
    if (!lessonId) return null;
    var list = V.course.topics || [];
    for (var j = 0; j < list.length; j++) {
      if (list[j].lessonId === lessonId) return list[j];
    }
    return null;
  }

  function showRule(topic) {
    if (!topic) return;
    var lesson = V.course.lessonById(topic.lessonId);
    if (!lesson) return;
    var body = el("div", { class: "rule-modal" });
    (lesson.theory || []).forEach(function (block) {
      var section = el("section", { class: "rule-block" });
      if (block.title) section.appendChild(el("h3", { text: block.title }));
      if (block.text) section.appendChild(el("p", { class: "rule-text", text: block.text }));
      if (block.formula) section.appendChild(el("div", { class: "formula", text: block.formula }));
      if (block.bullets && block.bullets.length) {
        section.appendChild(el("ul", { class: "theory-list" },
          block.bullets.map(function (item) { return el("li", { text: item }); })
        ));
      }
      body.appendChild(section);
    });
    if (lesson.examples && lesson.examples.length) {
      var examples = el("div", { class: "rule-examples" }, el("h3", { text: "Примеры" }));
      lesson.examples.slice(0, 3).forEach(function (ex) {
        examples.appendChild(el("p", { class: "rule-example" },
          el("span", { lang: "en", text: ex.en }),
          el("small", { text: ex.ru })
        ));
      });
      body.appendChild(examples);
    }
    body.appendChild(el("div", { class: "rule-open" },
      el("a", { class: "btn btn-secondary btn-sm", href: "#/lesson/" + lesson.id }, "Открыть урок целиком", el("span", { html: icon("arrow-right") }))
    ));
    V.ui.modal({
      title: "Правило",
      subtitle: topic.title + " · " + lesson.title,
      body: body,
      size: "lg",
      actions: [{ label: "Понятно", kind: "secondary" }]
    });
  }

  function start(opts) {
    var session = opts.session;
    var mount = opts.mount;
    var ctx = opts.context || {};
    var hintUsed = false;
    var selected = "";
    var selectedChips = [];
    var bankUsed = {};
    var feedback = null;
    var inputEl = null;
    var built = false;
    var choiceButtons = [];

    function save() { V.session.save(session); }

    function item() { return V.session.current(session); }

    function total() { return session.items.length; }

    function progressLabel() {
      return (session.index + 1) + " / " + total();
    }

    function render() {
      U.clear(mount);
      hintUsed = !!item()._hintUsed;
      selected = "";
      selectedChips = [];
      bankUsed = {};
      feedback = null;
      inputEl = null;
      choiceButtons = [];

      var it = item();
      if (!it) {
        ctx.onFinish && ctx.onFinish(session);
        return;
      }
      if (it.type === "intro") { renderIntro(it); return; }
      if (!it._shownAt) it._shownAt = Date.now();

      var runner = el("section", { class: "runner", "aria-label": ctx.title || "Задание" });

      var head = el("div", { class: "runner-top" },
        el("button", {
          type: "button", class: "icon-btn runner-exit", "aria-label": "Выйти",
          onclick: function () { if (ctx.onExit) ctx.onExit(); }
        }, U.iconNode("close")),
        el("div", { class: "runner-head-text" },
          el("div", { class: "runner-title", text: ctx.title || "Задание" }),
          el("div", { class: "runner-meta" },
            el("span", { class: "badge badge-neutral", text: phase() }),
            el("span", { text: "Вопрос " + progressLabel() })
          )
        ),
        el("div", { class: "runner-progress" }, V.ui.progress(Math.round(session.index / total() * 100), { size: "sm", label: "Прогресс занятия" }))
      );
      runner.appendChild(head);

      var card = el("div", { class: "runner-card card" });
      var body = el("div", { class: "runner-body" });
      card.appendChild(body);

      body.appendChild(el("p", { class: "ex-kicker", text: instruction(it) }));
if (it.type !== "build" && it.type !== "fix") {
        body.appendChild(el("p", { class: "ex-prompt", text: it.prompt || "" }));
        if (it.promptRu) {
          body.appendChild(el("p", { class: "ex-prompt-ru", text: it.promptRu }));
        } else if (it.type === "gap" && ctx.allowHints !== false) {
          var gapWord = vocabForText(it.answer);
          if (gapWord && gapWord.translation) {
            body.appendChild(el("p", { class: "ex-prompt-ru", text: "Перевод: " + gapWord.translation }));
          }
        }
      }

      if (it.type === "choice" || it.type === "listen") {
        if (it.type === "listen") body.appendChild(listenBlock(it));
        body.appendChild(choiceBlock(it));
      } else if (it.type === "build") {
        body.appendChild(buildBlock(it));
      } else {
        body.appendChild(inputBlock(it));
      }

      var foot = el("div", { class: "runner-foot" });
      if (it.hint && !it.check && ctx.allowHints !== false) {
        foot.appendChild(el("button", {
          type: "button", class: "btn btn-ghost btn-sm hint-btn",
          onclick: function () {
            hintUsed = true;
            it._hintUsed = true;
            var box = body.querySelector(".hint-box");
            if (box) { box.hidden = false; return; }
            body.appendChild(el("div", { class: "hint-box", role: "note" },
              el("span", { class: "hint-icon", html: icon("lightbulb") }),
              el("span", { text: it.hint })
            ));
            this.setAttribute("aria-expanded", "true");
          },
          "aria-expanded": "false"
        }, "Подсказка"));
      } else {
        foot.appendChild(el("span", { class: "foot-note", text: it.check ? "Проверочное задание — без подсказок." : "" }));
      }
      if (session.kind !== "placement" && !it.check) {
        foot.appendChild(el("button", {
          type: "button", class: "btn btn-ghost btn-sm give-up-btn",
          onclick: function () { submit(true); }
        }, "Показать ответ"));
      }
      var checkBtn = el("button", {
        type: "button", class: "btn btn-primary check-btn", disabled: true,
        onclick: function () { submit(false); }
      }, "Проверить");
      foot.appendChild(checkBtn);
      card.appendChild(foot);
      runner.appendChild(card);
      mount.appendChild(runner);

      if (hintUsed && it.hint) {
        body.appendChild(el("div", { class: "hint-box", role: "note" },
          el("span", { class: "hint-icon", html: icon("lightbulb") }),
          el("span", { text: it.hint })
        ));
      }

      inputEl = body.querySelector(".ex-input");
      if (inputEl) {
        inputEl.addEventListener("input", updateCheckState);
        inputEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); submit(); }
        });
        if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
          setTimeout(function () {
            if (inputEl && document.body.contains(inputEl)) inputEl.focus({ preventScroll: true });
          }, 40);
        }
      }

      updateCheckState();
      if (it._first && !it._resumeDismissed) {
        feedback = restoredResult(it);
        renderFeedback(feedback, it);
      }
      function updateCheckState() {
        var val = currentAnswer();
        checkBtn.disabled = !val || !String(val).trim();
      }
      // expose updater for choice/build handlers
      render.update = updateCheckState;
    }

    function renderIntro(it) {
      U.clear(mount);
      feedback = null;
      hintUsed = false;
      choiceButtons = [];
      var info = it.intro || {};
      var runner = el("section", { class: "runner runner-intro", "aria-label": "Новое слово" });
      var head = el("div", { class: "runner-top" },
        el("button", {
          type: "button", class: "icon-btn runner-exit", "aria-label": "Выйти",
          onclick: function () { if (ctx.onExit) ctx.onExit(); }
        }, U.iconNode("close")),
        el("div", { class: "runner-head-text" },
          el("div", { class: "runner-title", text: ctx.title || "Задание" }),
          el("div", { class: "runner-meta" },
            el("span", { class: "badge badge-neutral", text: "Новое слово" }),
            el("span", { text: "Вопрос " + progressLabel() })
          )
        ),
        el("div", { class: "runner-progress" }, V.ui.progress(Math.round(session.index / total() * 100), { size: "sm", label: "Прогресс занятия" }))
      );
      runner.appendChild(head);

      var card = el("div", { class: "runner-card card intro-card" });
      var body = el("div", { class: "runner-body intro-body" },
        el("p", { class: "ex-kicker", text: "Новое слово" }),
        el("p", { class: "intro-word", lang: "en", text: info.word || it.prompt || "" }),
        info.transcription ? el("p", { class: "intro-ipa ipa", text: info.transcription }) : null,
        info.pos ? el("p", { class: "intro-pos", text: info.pos }) : null,
        el("p", { class: "intro-translation", text: info.translation || "" }),
        info.example ? el("p", { class: "intro-example", lang: "en", text: info.example }) : null,
        info.exampleRu ? el("p", { class: "intro-example-ru", text: info.exampleRu }) : null,
        info.note ? el("p", { class: "intro-note", text: info.note }) : null
      );
      if (info.audio) {
        body.appendChild(el("div", { class: "intro-audio" },
          V.ui.audioButton(info.audio, info.word, { label: "Прослушать слово", class: "btn btn-ghost btn-sm audio-btn" })
        ));
      }
      card.appendChild(body);

      var foot = el("div", { class: "runner-foot" });
      foot.appendChild(el("button", {
        type: "button", class: "btn btn-primary next-btn",
        onclick: function () { finishIntro(it); }
      }, "Запомнил, дальше", el("span", { html: icon("arrow-right") })));
      card.appendChild(foot);
      runner.appendChild(card);
      mount.appendChild(runner);
      var nextBtn = foot.querySelector(".next-btn");
      if (nextBtn) setTimeout(function () { nextBtn.focus({ preventScroll: true }); }, 30);
    }

    function finishIntro(it) {
      if (V.store && V.store.markIntroduced && it.wordId) V.store.markIntroduced(it.wordId);
      it._introDone = true;
      var finished = V.session.advance(session);
      if (finished) {
        session.finished = true;
        save();
        V.session.clear(session);
        if (ctx.onFinish) ctx.onFinish(session);
      } else {
        save();
        render();
      }
    }

    function restoredResult(it) {
      var isChoice = it.type === "choice" || (it.type === "listen" && it.mode !== "gap");
      var ok = !!(it._first && it._first.ok);
      var allowRetry = !ok && it._attempts === 1 && !it.check && !isChoice && !it._gaveUp && session.kind !== "placement" && !ctx.noFeedback;
      return {
        ok: ok,
        almost: !!(it._first && it._first.almost),
        first: true,
        attemptNo: it._attempts,
        allowRetry: allowRetry,
        reveal: ok || !allowRetry,
        expected: it.answer,
        given: it._first ? it._first.given : "",
        hint: it.hint || "",
        explain: it.explain || "",
        audioText: it.audioText || it.answer || ""
      };
    }

    function phase() {
      var it = item();
      if (session.kind === "review") return "Повторение";
      if (session.kind === "grammar") return "Грамматика";
      if (session.kind === "mix") return (session.meta && (session.meta.title || (session.meta.plan ? "План на сегодня" : ""))) || "Пятиминутка";
      if (session.kind === "mistakes") return "Разбор ошибок";
      if (session.kind === "placement") return "Проверка уровня";
      if (session.kind === "checkpoint") return "Проверка";
      return it && it.check ? "Проверка" : "Практика";
    }

    function instruction(it) {
      if (it.type === "choice") return "Выберите один вариант.";
      if (it.type === "gap") return "Впишите пропущенное слово.";
      if (it.type === "translate") return "Переведите на английский.";
      if (it.type === "fix") return "Исправьте ошибку в предложении.";
      if (it.type === "build") return "Соберите предложение из слов.";
      if (it.type === "listen") return "Прослушайте запись и выберите ответ.";
      return "";
    }

    function listenBlock(it) {
      var wrap = el("div", { class: "listen-actions" });
      function play(slow) {
        V.audio.play(it.audio, { text: it.audioText, slow: slow }).then(function (res) {
          if (res && res.ok) return;
          if (res && res.reason === "muted") V.ui.toast("Звук выключен. Включите его в настройках.", "info");
          else if (res && res.reason === "no-tts") V.ui.toast("В этом браузере нет голосового движка — озвучка недоступна. Выберите вариант по смыслу.", "info");
          else if (res && (res.reason === "missing" || res.reason === "playback" || res.reason === "error")) V.ui.toast("Не удалось воспроизвести запись. Проверьте папку audio.", "error");
          else V.ui.toast("Браузер не смог воспроизвести звук.", "error");
        });
      }
      wrap.appendChild(el("button", {
        type: "button", class: "btn btn-soft listen-play",
        onclick: function () { play(false); }
      }, el("span", { html: icon("sound") }), "Прослушать"));
      wrap.appendChild(el("button", {
        type: "button", class: "btn btn-ghost btn-sm",
        onclick: function () { play(true); }
      }, "Медленнее"));
      wrap.appendChild(el("span", { class: "listen-note", text: "Можно слушать несколько раз" }));
      return wrap;
    }

    function choiceBlock(it) {
      var box = el("div", { class: "ex-options", role: "group", "aria-label": "Варианты ответа" });
      var order = U.seededShuffle(it.options.map(function (_, i) { return i; }), it.id + ":options");
      if (it.options.length > 1 && order.every(function (v, i) { return v === i; })) order.push(order.shift());
      choiceButtons = [];
      order.forEach(function (optIndex, displayIndex) {
        var opt = it.options[optIndex];
        var btn = el("button", {
          type: "button", class: "ex-option", "aria-pressed": "false",
          "aria-keyshortcuts": String(displayIndex + 1),
          title: "Клавиша " + (displayIndex + 1),
          onclick: function () { choose(btn, opt); }
        },
          el("span", { class: "option-key", text: String(displayIndex + 1) }),
          el("span", { class: "option-text", text: opt })
        );
        choiceButtons.push(btn);
        box.appendChild(btn);
      });
      if (choiceButtons.length > 1) {
        box.appendChild(el("p", { class: "option-hint", text: "Клавиши 1–" + Math.min(choiceButtons.length, 9) + " выбирают вариант" }));
      }
      return box;
    }

    function choose(btn, opt) {
      if (feedback) return;
      selected = opt;
      choiceButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
        b.classList.remove("is-selected");
      });
      btn.setAttribute("aria-pressed", "true");
      btn.classList.add("is-selected");
      render.update();
    }

    function onKeyDown(e) {
      if (!document.body.contains(mount)) return;
      if (feedback) return;
      if (document.querySelector(".modal-overlay")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var target = e.target;
      var tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable)) return;
      var n = Number(e.key);
      if (!(n >= 1 && n <= 9)) return;
      var btn = choiceButtons[n - 1];
      if (!btn || btn.disabled) return;
      e.preventDefault();
      btn.click();
    }

    function buildBlock(it) {
      var wrap = el("div", { class: "ex-build" });
      wrap.appendChild(el("p", { class: "ex-prompt", text: it.prompt || "" }));
      var answerBox = el("div", { class: "build-answer", "aria-live": "polite", "aria-label": "Ваш ответ" });
      var placeholder = el("span", { class: "build-placeholder", text: "Нажимайте на слова ниже" });
      answerBox.appendChild(placeholder);
      wrap.appendChild(answerBox);

      var bank = el("div", { class: "build-bank", role: "group", "aria-label": "Слова для предложения" });
      var sourceOrder = it.words.join("\u0000");
      var bankWords = U.seededShuffle(it.words, it.id + ":words");
      if (bankWords.length > 1 && bankWords.join("\u0000") === sourceOrder) bankWords.push(bankWords.shift());
      bankWords.forEach(function (word, idx) {
        var chip = el("button", {
          type: "button", class: "word-chip", "aria-pressed": "false",
          onclick: function () {
            if (feedback) return;
            if (bankUsed[idx]) {
              bankUsed[idx] = false;
              selectedChips = selectedChips.filter(function (c) { return c.idx !== idx; });
            } else {
              bankUsed[idx] = true;
              selectedChips.push({ idx: idx, word: word });
            }
            drawChips();
            render.update();
          }
        }, word);
        chip.dataset.idx = String(idx);
        bank.appendChild(chip);
      });
      wrap.appendChild(bank);
      var reset = el("button", {
        type: "button", class: "btn btn-ghost btn-sm",
        onclick: function () {
          if (feedback) return;
          selectedChips = [];
          bankUsed = {};
          drawChips();
          render.update();
        }
      }, "Сбросить");
      wrap.appendChild(reset);

      function drawChips() {
        U.clear(answerBox);
        if (!selectedChips.length) {
          answerBox.appendChild(el("span", { class: "build-placeholder", text: "Нажимайте на слова ниже" }));
        } else {
          selectedChips.forEach(function (c) {
            answerBox.appendChild(el("button", {
              type: "button", class: "word-chip is-picked",
              onclick: function () {
                if (feedback) return;
                bankUsed[c.idx] = false;
                selectedChips = selectedChips.filter(function (x) { return x.idx !== c.idx; });
                drawChips();
                render.update();
              }
            }, c.word));
          });
        }
        Array.prototype.forEach.call(bank.children, function (chip) {
          var idx = Number(chip.dataset.idx);
          chip.disabled = !!bankUsed[idx];
          chip.classList.toggle("is-used", !!bankUsed[idx]);
        });
        if (render.update) render.update();
      }
      drawChips();
      return wrap;
    }

    function inputBlock(it) {
      var wrap = el("div", { class: "ex-input-wrap" });
      if (it.type === "fix") {
        wrap.appendChild(el("div", { class: "fix-wrong" },
          el("span", { class: "fix-label", text: "Было" }),
          el("span", { class: "fix-text", text: it.prompt })
        ));
      }
      var input = el("input", {
        type: "text", class: "input ex-input", autocomplete: "off", autocapitalize: "off",
        autocorrect: "off", spellcheck: "false", enterkeyhint: "done",
        placeholder: it.type === "gap" ? "Пропущенное слово" : "Напишите ответ по-английски",
        "aria-label": "Ваш ответ"
      });
      wrap.appendChild(input);
      wrap.appendChild(el("p", { class: "input-help", text: "Регистр и точка в конце не важны." }));
      return wrap;
    }

    function currentAnswer() {
      var it = item();
      if (!it) return "";
      if (it.type === "choice" || it.type === "listen") return selected;
      if (it.type === "build") return selectedChips.map(function (c) { return c.word; }).join(" ");
      return inputEl ? inputEl.value : "";
    }

    function submit(giveUp) {
      if (feedback) return;
      var it = item();
      var answer = giveUp ? "" : currentAnswer();
      if (!giveUp && !String(answer || "").trim()) return;
      if (giveUp) it._gaveUp = true;
      var res = V.session.submit(session, answer, hintUsed);
      if (!res) return;
      if (res.first && ctx.onFirstAnswer) ctx.onFirstAnswer(res, it, session);
      if (!res.first && res.ok && ctx.onRetrySuccess) ctx.onRetrySuccess(res, it, session);
      feedback = res;
      save();
      renderFeedback(res, it);
    }

    function answerPrefixLength(explain, answer) {
      if (!explain || !answer) return 0;
      if (explain.toLowerCase().indexOf(answer.toLowerCase()) !== 0) return 0;
      var next = explain.charAt(answer.length);
      if (next && !/[\s.,!?;:—–-]/.test(next)) return 0;
      return answer.length;
    }

    function renderFeedback(res, it) {
      var card = mount.querySelector(".runner-card");
      var old = card.querySelector(".ex-feedback");
      if (old) old.parentNode.removeChild(old);
      var foot = card.querySelector(".runner-foot");
      var box = el("div", {
        class: "ex-feedback " + (ctx.noFeedback ? "feedback-neutral" : res.ok ? "feedback-good" : res.allowRetry ? "feedback-retry" : res.almost ? "feedback-almost" : "feedback-bad"),
        role: "status", "aria-live": "polite"
      });

      if (ctx.noFeedback) {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("check") }),
          el("strong", { text: "Ответ принят" })
        ));
        box.appendChild(el("p", { class: "feedback-text", text: "Результат будет виден после последнего вопроса." }));
      } else if (res.ok) {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("check") }),
          el("strong", { text: res.first ? "Верно" : "Теперь верно" })
        ));
        var prefix = it.type === "listen" ? 0 : answerPrefixLength(res.explain, it.answer);
        var rest = prefix ? res.explain.slice(prefix).replace(/^[\s.,!?;:—–-]+/, "") : "";
        if (it.answer && it.type !== "listen" && !rest) {
          box.appendChild(el("p", { class: "feedback-answer", text: it.answer }));
        }
        if (res.explain && !(prefix && !rest)) {
          box.appendChild(el("p", { class: "feedback-text", text: res.explain }));
        }
      } else if (res.allowRetry) {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("lightbulb") }),
          el("strong", { text: "Пока неверно" })
        ));
        box.appendChild(el("p", { class: "feedback-text", text: res.hint || "Проверьте форму и порядок слов." }));
        box.appendChild(el("p", { class: "feedback-hint", text: "Можно попробовать ещё раз — балл за первую попытку уже учтён." }));
      } else if (res.almost) {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("lightbulb") }),
          el("strong", { text: "Почти верно" })
        ));
        box.appendChild(el("p", { class: "feedback-text", text: "Похоже на опечатку. Сравните написание — смысл вы передали верно." }));
        comparisonLines(it, res.given).forEach(function (node) { box.appendChild(node); });
        var almostPrefix = answerPrefixLength(res.explain, it.answer);
        var almostRest = almostPrefix ? res.explain.slice(almostPrefix).replace(/^[\s.,!?;:—–-]+/, "") : res.explain;
        if (almostRest) box.appendChild(el("p", { class: "feedback-text", text: almostRest }));
      } else {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("close") }),
          el("strong", { text: "Неверно" })
        ));
        if (res.given && isTextAnswer(it)) {
          comparisonLines(it, res.given).forEach(function (node) { box.appendChild(node); });
        } else {
          if (res.given) {
            box.appendChild(el("p", { class: "feedback-given" },
              el("span", { class: "feedback-label", text: "Ваш ответ: " }),
              el("span", { text: res.given })
            ));
          }
          box.appendChild(el("p", { class: "feedback-answer" },
            el("span", { class: "feedback-label", text: "Правильный ответ: " }),
            el("span", { text: it.answer })
          ));
        }
        var wrongPrefix = answerPrefixLength(res.explain, it.answer);
        var wrongRest = wrongPrefix ? res.explain.slice(wrongPrefix).replace(/^[\s.,!?;:—–-]+/, "") : res.explain;
        if (wrongRest) box.appendChild(el("p", { class: "feedback-text", text: wrongRest }));
      }

      var ruleTopic = ruleTopicFor(it, session);
      var itemTranslation = !ctx.noFeedback ? translationFor(it) : "";
      if (!ctx.noFeedback && itemTranslation && !res.allowRetry) {
        box.appendChild(el("p", { class: "feedback-translation", text: "Перевод: " + itemTranslation }));
      }
      if (!ctx.noFeedback && ruleTopic) {
        box.appendChild(el("div", { class: "feedback-rule" },
          el("button", {
            type: "button", class: "btn btn-secondary btn-sm",
            onclick: function () { showRule(ruleTopic); }
          }, el("span", { html: icon("book") }), "Правило: " + ruleTopic.title)
        ));
      }

      var audioId = audioFor(it);
      if (!ctx.noFeedback && audioId && (res.ok || !res.allowRetry)) {
        var isWordAudio = audioId.indexOf("word.") === 0;
        var audioText = it.audioText || it.answer;
        if (isWordAudio) {
          var audioWord = V.course.vocabById(audioId.slice(5));
          if (audioWord) audioText = audioWord.word;
        }
        box.appendChild(el("div", { class: "feedback-audio" },
          V.ui.audioButton(audioId, audioText, {
            label: isWordAudio ? "Прослушать слово" : "Прослушать",
            class: "btn btn-ghost btn-sm audio-btn"
          })
        ));
      }
      card.insertBefore(box, foot);
      setTimeout(function () {
        try { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
      }, 30);

      // footer actions
      U.clear(foot);
      if (!res.ok && res.allowRetry && !ctx.noFeedback) {
        foot.appendChild(el("button", {
          type: "button", class: "btn btn-secondary",
          onclick: function () {
            feedback = null;
            it._resumeDismissed = true;
            save();
            var fb = card.querySelector(".ex-feedback");
            if (fb) fb.parentNode.removeChild(fb);
            render();
            // restore entered text? render resets, so put previous value back
            var input = mount.querySelector(".ex-input");
            if (input) { input.value = res.given; render.update(); input.focus(); }
          }
        }, "Попробовать ещё"));
      } else {
        var isLast = session.index >= total() - 1;
        foot.appendChild(el("button", {
          type: "button", class: "btn btn-primary next-btn",
          onclick: next
        }, isLast ? "Завершить" : "Дальше"));
        var nextBtn = foot.querySelector(".next-btn");
        if (nextBtn) setTimeout(function () { nextBtn.focus({ preventScroll: true }); }, 30);
      }
    }

    function next() {
      var finished = V.session.advance(session);
      if (finished) {
        session.finished = true;
        save();
        V.session.clear(session);
        if (ctx.onFinish) ctx.onFinish(session);
      } else {
        save();
        render();
      }
    }

    if (!session.items.length) {
      mount.appendChild(V.ui.emptyState("Нет заданий", "В этой сессии пока нет упражнений.", el("a", { class: "btn btn-primary", href: "#/course" }, "К карте курса")));
      return { destroy: function () {} };
    }

    activeKeyHandler = onKeyDown;
    render();
    if (ctx.onStart) ctx.onStart(session);

    return {
      destroy: function () {
        if (activeKeyHandler === onKeyDown) activeKeyHandler = null;
      },
      session: session
    };
  }

  V.runner = { start: start };
})();
