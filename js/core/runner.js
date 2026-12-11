/* Верста — универсальный движок упражнений */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function audioFor(item) {
    if (item.type === "listen" && V.audio.has("listen." + item.id)) return "listen." + item.id;
    if (V.audio.has("answer." + item.id)) return "answer." + item.id;
    return "";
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

      var it = item();
      if (!it) {
        ctx.onFinish && ctx.onFinish(session);
        return;
      }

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
      var checkBtn = el("button", {
        type: "button", class: "btn btn-primary check-btn", disabled: true,
        onclick: submit
      }, it.check ? "Проверить" : "Ответить");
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
          setTimeout(function () { inputEl.focus({ preventScroll: true }); }, 40);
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

    function restoredResult(it) {
      var isChoice = it.type === "choice" || (it.type === "listen" && it.mode !== "gap");
      var ok = !!(it._first && it._first.ok);
      var allowRetry = !ok && it._attempts === 1 && !it.check && !isChoice && session.kind !== "placement" && !ctx.noFeedback;
      return {
        ok: ok,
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
          else V.ui.toast("Не удалось воспроизвести запись. Проверьте папку audio.", "error");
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
      it.options.forEach(function (opt, index) {
        var btn = el("button", {
          type: "button", class: "ex-option", "aria-pressed": "false",
          onclick: function () {
            if (feedback) return;
            selected = opt;
            Array.prototype.forEach.call(box.children, function (b) {
              b.setAttribute("aria-pressed", "false");
              b.classList.remove("is-selected");
            });
            btn.setAttribute("aria-pressed", "true");
            btn.classList.add("is-selected");
            render.update();
          }
        },
          el("span", { class: "option-key", text: String(index + 1) }),
          el("span", { class: "option-text", text: opt })
        );
        box.appendChild(btn);
      });
      return box;
    }

    function buildBlock(it) {
      var wrap = el("div", { class: "ex-build" });
      wrap.appendChild(el("p", { class: "ex-prompt", text: it.prompt || "" }));
      var answerBox = el("div", { class: "build-answer", "aria-live": "polite", "aria-label": "Ваш ответ" });
      var placeholder = el("span", { class: "build-placeholder", text: "Нажимайте на слова ниже" });
      answerBox.appendChild(placeholder);
      wrap.appendChild(answerBox);

      var bank = el("div", { class: "build-bank", role: "group", "aria-label": "Слова для предложения" });
      it.words.forEach(function (word, idx) {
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

    function submit() {
      if (feedback) return;
      var it = item();
      var answer = currentAnswer();
      if (!String(answer || "").trim()) return;
      var firstTry = !it._attempts;
      var res = V.session.submit(session, answer, hintUsed);
      if (!res) return;
      if (res.first && ctx.onFirstAnswer) ctx.onFirstAnswer(res, it, session);
      if (!res.first && res.ok && ctx.onRetrySuccess) ctx.onRetrySuccess(res, it, session);
      feedback = res;
      save();
      renderFeedback(res, it);
    }

    function renderFeedback(res, it) {
      var card = mount.querySelector(".runner-card");
      var old = card.querySelector(".ex-feedback");
      if (old) old.parentNode.removeChild(old);
      var foot = card.querySelector(".runner-foot");
      var box = el("div", {
        class: "ex-feedback " + (ctx.noFeedback ? "feedback-neutral" : res.ok ? "feedback-good" : res.allowRetry ? "feedback-retry" : "feedback-bad"),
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
        if (it.answer && it.type !== "listen") {
          box.appendChild(el("p", { class: "feedback-answer", text: it.answer }));
        }
        if (res.explain) box.appendChild(el("p", { class: "feedback-text", text: res.explain }));
      } else if (res.allowRetry) {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("lightbulb") }),
          el("strong", { text: "Пока неверно" })
        ));
        box.appendChild(el("p", { class: "feedback-text", text: res.hint || "Проверьте форму и порядок слов." }));
        box.appendChild(el("p", { class: "feedback-hint", text: "Можно попробовать ещё раз — балл за первую попытку уже учтён." }));
      } else {
        box.appendChild(el("div", { class: "feedback-head" },
          el("span", { class: "feedback-icon", html: icon("close") }),
          el("strong", { text: "Неверно" })
        ));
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
        if (res.explain) box.appendChild(el("p", { class: "feedback-text", text: res.explain }));
      }

      var audioId = audioFor(it);
      if (!ctx.noFeedback && audioId) {
        box.appendChild(el("div", { class: "feedback-audio" },
          V.ui.audioButton(audioId, it.audioText || it.answer, { label: "Прослушать", class: "btn btn-ghost btn-sm audio-btn" })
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

    render();
    if (ctx.onStart) ctx.onStart(session);

    return {
      destroy: function () {},
      session: session
    };
  }

  V.runner = { start: start };
})();
