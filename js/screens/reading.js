/* Верста — чтение */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function readingCard(t) {
    var st = V.store.get().readings[t.id];
    var level = V.course.levelById(t.level);
    return el("a", { class: "reading-card card", href: "#/reading/" + t.id },
      el("div", { class: "reading-card-top" },
        V.ui.badge(level ? "Классы " + V.course.levelLabel(level) : "", "primary"),
        st && st.mastered ? V.ui.badge("Пройден · " + st.best + "%", "success", "check") : V.ui.badge("~" + t.minutes + " мин", "outline", "clock")
      ),
      el("h3", { text: t.title }),
      el("p", { class: "reading-lead", text: t.lead }),
      el("span", { class: "reading-card-foot" },
        el("span", { class: "small muted", text: t.questions.length + " вопроса" }),
        el("span", { class: "reading-arrow", html: icon("arrow-right") })
      )
    );
  }

  function renderList() {
    var state = V.store.get();
    var done = Object.keys(state.readings).filter(function (id) { return state.readings[id].mastered; }).length;
    var root = el("div", { class: "reading-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Понимание текста",
      title: "Чтение",
      sub: "Десять текстов от A1 до C2. После каждого — четыре вопроса на понимание и объяснение ответов.",
      actions: el("a", { class: "btn btn-secondary", href: "#/course" }, "К курсу")
    }));
    root.appendChild(el("div", { class: "reading-stats" },
      V.ui.statTile("Текстов пройдено", done, "Из " + V.course.readings.length, "read"),
      V.ui.statTile("Уровни", "2–11+", "Адаптированные тексты", "layers")
    ));

    V.course.levels.forEach(function (level) {
      var list = V.course.readings.filter(function (t) { return t.level === level.id; });
      if (!list.length) return;
      var section = el("section", { class: "reading-level" },
        el("div", { class: "section-head" },
          el("h2", { text: "Классы " + V.course.levelLabel(level) + " · " + level.title }),
          el("p", { class: "muted small", text: level.grade ? "CEFR " + level.cefr : level.cefr })
        ),
        el("div", { class: "reading-grid" }, list.map(readingCard))
      );
      root.appendChild(section);
    });
    return root;
  }

  var FORM_INDEX = null;

  function buildFormIndex() {
    var map = {};
    var vocab = V.course.vocabulary || [];
    function add(form, w) { if (form && !map[form]) map[form] = w; }
    vocab.forEach(function (w) {
      var b = String(w.word || "").toLowerCase();
      if (!b) return;
      add(b, w);
      add(b + "s", w);
      add(b + "es", w);
      add(b + "ed", w);
      add(b + "d", w);
      add(b + "ing", w);
      add(b + "ly", w);
      if (/e$/.test(b)) add(b.slice(0, -1) + "ing", w);
      if (/[^aeiou]y$/.test(b)) {
        add(b.slice(0, -1) + "ies", w);
        add(b.slice(0, -1) + "ied", w);
      }
      if (/^[a-z]*[aeiou][^aeiouwxy]$/.test(b)) {
        add(b + b.slice(-1) + "ed", w);
        add(b + b.slice(-1) + "ing", w);
      }
    });
    var irregular = {
      saw: "see", seen: "see", met: "meet", bought: "buy", grew: "grow", grown: "grow",
      wrote: "write", written: "write", built: "build", lost: "lose", slept: "sleep",
      drove: "drive", driven: "drive", spoke: "speak", spoken: "speak", swam: "swim",
      swum: "swim", children: "child", cities: "city", studied: "study", studies: "study",
      made: "make", ran: "run", thought: "think", taught: "teach", felt: "feel",
      kept: "keep", left: "leave", meant: "mean", paid: "pay", said: "say", told: "tell",
      took: "take", gave: "give", knew: "know", found: "find", brought: "bring",
      became: "become", began: "begin", forgot: "forget", chose: "choose", fell: "fall",
      lives: "live", lived: "live", studied: null
    };
    Object.keys(irregular).forEach(function (form) {
      var word = irregular[form];
      if (!word) return;
      var w = vocab.filter(function (x) { return x.word === word; })[0];
      if (w) add(form, w);
    });
    return map;
  }

  function lookupWord(raw) {
    if (!FORM_INDEX) FORM_INDEX = buildFormIndex();
    var key = String(raw || "").toLowerCase().replace(/[’]/g, "'");
    return FORM_INDEX[key] || null;
  }

  function wordModal(w) {
    var item = V.store.get().srs[w.id];
    var body = el("div", { class: "word-modal" },
      el("div", { class: "word-modal-head" },
        el("div", {},
          el("div", { class: "word-modal-word", lang: "en", text: w.word }),
          el("div", { class: "word-modal-ipa ipa", text: w.transcription }),
          w.ru ? el("div", { class: "word-modal-ru ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null
        ),
        V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать " + w.word })
      ),
      el("div", { class: "word-modal-translation", text: w.translation }),
      el("div", { class: "word-modal-example" },
        el("p", { lang: "en", text: w.example }),
        el("p", { class: "muted", text: w.exampleRu })
      ),
      el("div", { class: "word-modal-meta" },
        V.ui.badge("Классы " + (V.course.levelLabel(V.course.levelById(w.level)) || ""), "outline"),
        V.ui.badge(w.category, "neutral")
      )
    );
    var actions = [{ label: "Закрыть", kind: "secondary" }];
    if (!item) {
      actions.unshift({
        label: "В очередь на изучение", kind: "primary",
        onClick: function () {
          V.store.addWords([w.id]);
          V.ui.toast("Слово «" + w.word + "» добавлено в очередь на изучение.", "success");
        }
      });
    } else {
      actions.unshift({ label: "К повторению", kind: "primary", onClick: function () { location.hash = "#/review"; } });
    }
    V.ui.modal({ title: "Слово", subtitle: w.category, body: body, actions: actions, size: "lg" });
  }

  function paragraphNode(p) {
    var node = el("p");
    var re = /([A-Za-z]+(?:['’][A-Za-z]+)?)/g;
    var last = 0, m;
    while ((m = re.exec(p))) {
      if (m.index > last) node.appendChild(document.createTextNode(p.slice(last, m.index)));
      var raw = m[1];
      var w = lookupWord(raw);
      if (w) {
        node.appendChild((function (word) {
          return el("button", {
            type: "button", class: "read-word",
            "aria-label": "Слово " + raw + ": " + word.translation,
            onclick: function () { wordModal(word); }
          }, raw);
        })(w));
      } else {
        node.appendChild(document.createTextNode(raw));
      }
      last = m.index + raw.length;
    }
    if (last < p.length) node.appendChild(document.createTextNode(p.slice(last)));
    return node;
  }

  function renderReader(text, submitted) {
    var level = V.course.levelById(text.level);
    var st = V.store.get().readings[text.id];
    var page = el("div", { class: "reader-page" });
    page.appendChild(el("nav", { class: "breadcrumb", "aria-label": "Путь" },
      el("a", { href: "#/reading" }, "Чтение"),
      el("span", { class: "breadcrumb-sep", text: "/" }),
      el("span", { text: text.title })
    ));

    page.appendChild(el("header", { class: "reader-head" },
      el("div", { class: "inline lesson-tags" },
        V.ui.badge(level ? "Классы " + V.course.levelLabel(level) + " · " + level.cefr : "", "primary"),
        V.ui.badge("~" + text.minutes + " мин", "outline", "clock"),
        st && st.mastered ? V.ui.badge("Пройден · " + st.best + "%", "success", "check") : null
      ),
      el("h1", { text: text.title }),
      el("p", { class: "lesson-subtitle", text: text.lead })
    ));

    if (submitted) {
      page.appendChild(el("section", { class: "reading-result card " + (submitted.percent >= 70 ? "is-passed" : "is-failed") },
        el("div", { class: "reading-result-score" }, el("b", { text: submitted.percent + "%" }), el("small", { text: "результат" })),
        el("div", { class: "reading-result-body" },
          el("h2", { text: submitted.percent >= 70 ? "Текст понят" : "Есть что перечитать" }),
          el("p", { class: "small muted", text: submitted.correct + " из " + text.questions.length + " верно. " + (submitted.percent >= 70 ? "Результат сохранён." : "Для зачёта нужно 70%. Разбор ниже.") }),
          el("div", { class: "inline" },
            V.ui.badge("+" + submitted.xp + " опыта", "accent", "spark"),
            submitted.firstMastery ? V.ui.badge("Засчитано впервые", "primary", "flag") : null
          )
        )
      ));
    }

    var layout = el("div", { class: "reader-layout" });
    var main = el("div", { class: "reader-main" });
    main.appendChild(el("article", { class: "reading-text", lang: "en" },
      text.paragraphs.map(paragraphNode)
    ));
    main.appendChild(el("p", { class: "reader-hint small muted", text: "Нажмите на подчёркнутое слово — покажем перевод и озвучку. Слова из словаря курса." }));

    var qs = el("section", { class: "reading-questions" },
      el("div", { class: "section-head" },
        el("h2", { text: "Вопросы" }),
        el("p", { class: "muted small", text: submitted ? "Проверьте разбор под каждым вопросом." : "Выберите по одному ответу." })
      )
    );

    text.questions.forEach(function (q, qi) {
      var chosen = submitted ? submitted.answers[q.id] : null;
      var isRight = submitted && chosen === q.answer;
      var fs = el("fieldset", { class: "reading-question" },
        el("legend", {},
          el("span", { class: "q-num", text: String(qi + 1) }),
          el("span", { text: q.prompt })
        )
      );
      var opts = el("div", { class: "q-options" });
      q.options.forEach(function (opt) {
        var id = text.id + "-" + q.id + "-" + opt.replace(/\s+/g, "-");
        var input = el("input", {
          type: "radio", name: q.id, value: opt, id: id,
          checked: chosen === opt ? true : null,
          disabled: submitted ? true : null
        });
        var label = el("label", {
          class: "q-option" + (submitted && opt === q.answer ? " is-correct" : "") + (submitted && chosen === opt && opt !== q.answer ? " is-wrong" : ""),
          for: id
        },
          input,
          el("span", { class: "q-option-mark" }),
          el("span", { text: opt })
        );
        opts.appendChild(label);
      });
      fs.appendChild(opts);
      if (submitted) {
        fs.appendChild(el("div", { class: "q-feedback " + (isRight ? "good" : "bad") },
          el("span", { class: "q-feedback-icon", html: icon(isRight ? "check" : "close") }),
          el("span", {},
            el("b", { text: isRight ? "Верно. " : "Неверно. Правильный ответ: " + q.answer + ". " }),
            el("span", { text: q.explain })
          )
        ));
      }
      qs.appendChild(fs);
    });
    main.appendChild(qs);

    if (!submitted) {
      var submit = el("button", {
        type: "button", class: "btn btn-primary btn-lg",
        onclick: function () {
          var answers = {};
          var missing = false;
          text.questions.forEach(function (q) {
            var picked = qs.querySelector('input[name="' + q.id + '"]:checked');
            if (!picked) missing = true;
            else answers[q.id] = picked.value;
          });
          if (missing) { V.ui.toast("Ответьте на все вопросы.", "info"); return; }
          var correct = text.questions.filter(function (q) { return answers[q.id] === q.answer; }).length;
          var percent = Math.round(correct / text.questions.length * 100);
          var xpBefore = V.store.get().xp;
          text.questions.forEach(function (q) {
            V.store.recordAnswer({
              exerciseId: "read." + text.id + "." + q.id,
              lessonId: null,
              skill: "reading",
              correct: answers[q.id] === q.answer
            });
          });
          var outcome = V.store.completeReading(text.id, { percent: percent, correct: correct, total: text.questions.length });
          if (V.mastery) V.mastery.recordReading(text, correct, text.questions.length);
          var xp = V.store.get().xp - xpBefore;
          V.achievements.sync();
          var submittedState = {
            answers: answers, correct: correct, percent: percent, xp: xp,
            firstMastery: outcome && outcome.firstMastery,
            leveledUp: outcome && outcome.leveledUp, level: outcome && outcome.level
          };
          V.app.show(renderReader(text, submittedState), text.title);
          setTimeout(function () {
            var res = document.querySelector(".reading-result");
            if (res) res.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 60);
        }
      }, "Проверить ответы", el("span", { html: icon("check") }));
      main.appendChild(el("div", { class: "reading-submit" }, submit));
    } else {
      var actions = el("div", { class: "reading-actions" },
        el("button", {
          type: "button", class: "btn btn-primary",
          onclick: function () { V.app.show(renderReader(text, null), text.title); window.scrollTo({ top: 0, behavior: "smooth" }); }
        }, "Пройти заново"),
        el("a", { class: "btn btn-secondary", href: "#/reading" }, "К списку текстов")
      );
      main.appendChild(actions);
    }

    var aside = el("aside", { class: "reader-aside" });
    if (text.glossary && text.glossary.length) {
      var gl = el("div", { class: "aside-card card card-pad" },
        el("p", { class: "card-kicker", text: "Слова в тексте" }),
        el("div", { class: "glossary-list" })
      );
      text.glossary.forEach(function (id) {
        var w = V.course.vocabById(id);
        if (!w) return;
        gl.lastChild.appendChild(el("div", { class: "glossary-row" },
          el("div", { class: "glossary-text" },
            el("b", { lang: "en", text: w.word }),
            el("span", { class: "ipa", text: w.transcription }),
            w.ru ? el("span", { class: "ipa-ru", text: "[" + w.ru + "]", lang: "ru" }) : null,
            el("small", { text: w.translation })
          ),
          V.ui.audioButton("word." + w.id, w.word, { ariaLabel: "Прослушать " + w.word })
        ));
      });
      aside.appendChild(gl);
    }
    aside.appendChild(el("div", { class: "aside-card card card-pad" },
      el("p", { class: "card-kicker", text: "Как читать" }),
      el("p", { class: "small muted", text: "Сначала прочитайте текст целиком, не переводя каждое слово. Затем ответьте на вопросы и проверьте разбор." }),
      el("a", { class: "btn btn-secondary btn-block", href: "#/dictionary" }, "Открыть словарь")
    ));

    layout.appendChild(main);
    layout.appendChild(aside);
    page.appendChild(layout);
    return page;
  }

  function render(params) {
    if (!params || !params.id) return renderList();
    var text = V.course.readingById(params.id);
    if (!text) {
      return el("div", { class: "reading-page" },
        V.ui.emptyState("Текст не найден", "Откройте список текстов и выберите другой.", el("a", { class: "btn btn-primary", href: "#/reading" }, "К списку"))
      );
    }
    return renderReader(text, null);
  }

  V.screens = V.screens || {};
  V.screens.reading = { render: render };
})();
