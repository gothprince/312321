/* Верста — настройки и данные */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function section(title, kicker, children) {
    return el("section", { class: "settings-section card card-pad" },
      el("div", { class: "settings-section-head" },
        el("p", { class: "card-kicker", text: kicker }),
        el("h2", { text: title })
      ),
      children
    );
  }

  function row(label, hint, control) {
    return el("div", { class: "settings-row" },
      el("div", { class: "settings-row-text" },
        el("b", { text: label }),
        hint ? el("p", { class: "small muted", text: hint }) : null
      ),
      control
    );
  }

  function render() {
    var state = V.store.get();
    var info = V.store.storageInfo();
    var root = el("div", { class: "settings-page" });
    root.appendChild(V.ui.pageHeader({
      kicker: "Профиль",
      title: "Настройки",
      sub: "Имя, уровень, цель и управление локальными данными. Всё хранится в этом браузере.",
      actions: el("a", { class: "btn btn-secondary", href: "#/stats" }, "Статистика")
    }));

    if (info.loadError) {
      root.appendChild(el("div", { class: "warn-banner", role: "alert" },
        el("span", { html: icon("info") }),
        el("span", { text: info.loadError })
      ));
    }
    if (!info.available) {
      root.appendChild(el("div", { class: "warn-banner", role: "alert" },
        el("span", { html: icon("info") }),
        el("span", { text: "Браузер запрещает localStorage. Прогресс сохранится только до закрытия вкладки." })
      ));
    }
    if (info.saveError) {
      root.appendChild(el("div", { class: "warn-banner", role: "alert" },
        el("span", { html: icon("info") }),
        el("span", { text: info.saveError })
      ));
    }

    var grid = el("div", { class: "settings-grid" });

    // profile
    var nameInput = el("input", { type: "text", class: "input", value: state.profile.name, maxlength: "40", placeholder: "Как вас называть?", "aria-label": "Имя" });
    var nameBtn = el("button", {
      type: "button", class: "btn btn-secondary",
      onclick: function () {
        V.store.setProfile({ name: nameInput.value.trim() });
        V.ui.toast("Имя сохранено.", "success");
      }
    }, "Сохранить");
    var levelBox = el("div", { class: "seg", role: "group", "aria-label": "Уровень" });
    V.course.levels.forEach(function (level) {
      levelBox.appendChild(el("button", {
        type: "button", "aria-pressed": state.profile.level === level.id ? "true" : "false",
        onclick: function () {
          if (state.profile.level === level.id) return;
          V.ui.confirm({
            title: "Сменить текущий уровень?",
            body: "Откроются классы " + V.course.levelLabel(level) + " (" + level.title + "). Прогресс, слова и статистика сохранятся. Предыдущие уровни останутся доступны.",
            confirmLabel: "Перейти на классы " + V.course.levelLabel(level)
          }).then(function (ok) {
            if (!ok) return;
            V.store.setProfile({ level: level.id });
            V.ui.toast("Текущий уровень: классы " + V.course.levelLabel(level), "success");
            V.app.renderNow();
          });
        }
      }, V.course.levelLabel(level)));
    });
    grid.appendChild(section("Профиль", "Кто учится", el("div", { class: "settings-stack" },
      row("Имя", "Показывается в приветствии. Можно оставить пустым.", el("div", { class: "inline" }, nameInput, nameBtn)),
      row("Текущий уровень", "Смена уровня не удаляет прогресс. Новый уровень открывается сразу.", levelBox),
      state.profile.placement ? el("p", { class: "small muted", text: "Последняя проверка: " + state.profile.placement.score + "%, рекомендация — классы " + (V.course.levelLabel(V.course.levelById(state.profile.placement.level)) || "") + ", " + U.formatDate(state.profile.placement.date) + "." }) : null
    )));

    // goal
    var goalBox = el("div", { class: "goal-settings" });
    V.store.GOALS.forEach(function (g) {
      goalBox.appendChild(el("button", {
        type: "button", class: "goal-pill", "aria-pressed": state.settings.goal === g ? "true" : "false",
        onclick: function () {
          V.store.setGoal(g);
          Array.prototype.forEach.call(goalBox.children, function (b) { b.setAttribute("aria-pressed", "false"); });
          this.setAttribute("aria-pressed", "true");
          V.ui.toast("Цель: " + g + " упражнений в день.", "success");
        }
      }, g + " упражнений"));
    });
    grid.appendChild(section("Цель дня", "Регулярность", el("div", { class: "settings-stack" },
      el("p", { class: "small muted", text: "Считаются первые ответы за день. Цель — ориентир, а не обязательство: серия не сгорает из-за одного пропуска." }),
      goalBox
    )));

    // learning
    var sound = V.ui.switchControl(state.settings.sound, function (on) {
      V.store.setSound(on);
      V.ui.toast(on ? "Звук включён." : "Звук выключен.", "info");
    }, "Звук");
    var motion = V.ui.switchControl(state.settings.motion === "reduced", function (on) {
      V.store.setMotion(on ? "reduced" : "system");
      V.app.applySettings();
    }, "Уменьшение анимации");

    var themeBox = el("div", { class: "seg", role: "group", "aria-label": "Тема оформления" });
    [["system", "Системная"], ["light", "Светлая"], ["dark", "Тёмная"]].forEach(function (pair) {
      var btn = el("button", {
        type: "button",
        "aria-pressed": (state.settings.theme || "system") === pair[0] ? "true" : "false",
        onclick: function () {
          V.store.setTheme(pair[0]);
          Array.prototype.forEach.call(themeBox.children, function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          V.app.applySettings();
        }
      }, pair[1]);
      themeBox.appendChild(btn);
    });

    grid.appendChild(section("Обучение", "Комфорт", el("div", { class: "settings-stack" },
      row("Тема", "Светлая, тёмная или как в системе.", themeBox),
      row("Звук", "Озвучка слов, примеров и аудирования. Файлы работают офлайн.", sound),
      row("Меньше анимации", "Отключает переходы и подсветку. Системная настройка тоже учитывается.", motion)
    )));

    // data
    var exportBtn = el("button", {
      type: "button", class: "btn btn-secondary",
      onclick: function () {
        var date = U.todayKey();
        U.downloadText("versta-progress-" + date + ".json", V.store.exportData());
        V.ui.toast("Файл прогресса скачан.", "success");
      }
    }, el("span", { html: icon("download") }), "Скачать JSON");
    var importInput = el("input", { type: "file", accept: ".json,application/json", hidden: true, "aria-label": "Файл прогресса JSON" });
    importInput.addEventListener("change", function () {
      var file = importInput.files && importInput.files[0];
      if (!file) return;
      U.readFile(file).then(function (text) {
        V.ui.confirm({
          title: "Импортировать прогресс?",
          body: "Текущий прогресс будет заменён данными из файла. Перед заменой мы сохраним резервную копию — её можно восстановить ниже.",
          confirmLabel: "Импортировать",
          danger: true
        }).then(function (ok) {
          if (!ok) { importInput.value = ""; return; }
          var res = V.store.importData(text);
          importInput.value = "";
          if (!res.ok) { V.ui.toast(res.reason || "Не удалось импортировать.", "error"); return; }
          V.ui.toast("Прогресс импортирован.", "success");
          V.app.renderNow();
        });
      }).catch(function () { V.ui.toast("Не удалось прочитать файл.", "error"); });
    });
    var importBtn = el("button", { type: "button", class: "btn btn-secondary", onclick: function () { importInput.click(); } },
      el("span", { html: icon("upload") }), "Импортировать");
    var backupBtn = info.backup ? el("button", {
      type: "button", class: "btn btn-ghost",
      onclick: function () {
        V.ui.confirm({
          title: "Восстановить резервную копию?",
          body: "Будет восстановлено состояние до последнего импорта или сброса. Текущий прогресс заменится.",
          confirmLabel: "Восстановить",
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          var res = V.store.restoreBackup();
          if (!res.ok) { V.ui.toast(res.reason || "Не удалось восстановить.", "error"); return; }
          V.ui.toast("Резервная копия восстановлена.", "success");
          V.app.renderNow();
        });
      }
    }, "Восстановить копию") : null;

    grid.appendChild(section("Данные", "Локальное хранилище", el("div", { class: "settings-stack" },
      el("div", { class: "storage-line" },
        el("span", { class: "inline" }, el("span", { html: icon(info.available ? "check" : "info") }), info.available ? "localStorage доступен" : "localStorage недоступен"),
        el("span", { class: "small muted", text: (info.bytes / 1024).toFixed(1) + " КБ данных" })
      ),
      el("p", { class: "small muted", text: "Один профиль на браузер. Синхронизации между устройствами нет — для переноса используйте JSON." }),
      el("div", { class: "inline" }, exportBtn, importBtn, backupBtn),
      importInput
    )));

    // danger
    grid.appendChild(section("Сброс", "Осторожно", el("div", { class: "settings-stack" },
      el("p", { class: "small muted", text: "Удаляет уроки, слова, ошибки, опыт и достижения. Перед сбросом сохраняется резервная копия." }),
      el("button", {
        type: "button", class: "btn btn-danger-ghost",
        onclick: function () {
          V.ui.confirm({
            title: "Сбросить весь прогресс?",
            body: "Это действие вернёт платформу в состояние первого запуска. Резервная копия сохранится в браузере, но без гарантии: её можно перезаписать новым импортом.",
            confirmLabel: "Сбросить всё",
            danger: true
          }).then(function (ok) {
            if (!ok) return;
            V.store.resetAll();
            V.ui.toast("Прогресс сброшен. Создана резервная копия.", "info");
            location.hash = "#/";
          });
        }
      }, el("span", { html: icon("trash") }), "Сбросить прогресс")
    )));

    // about
    grid.appendChild(section("О проекте", "Верста", el("div", { class: "settings-stack about-text" },
      el("p", { text: "Верста — офлайн-платформа для изучения английского за 2–11 классы. 30 уроков, 300 упражнений, 160 слов, 10 текстов." }),
      el("p", { class: "small muted", text: "Проверка ответов учитывает регистр, лишние пробелы, точку в конце и допустимые сокращения. Свободные ответы сверяются с набором вариантов, а не с ИИ: это честно, но не заменяет преподавателя." }),
      el("p", { class: "small muted", text: "Озвучка — заранее сгенерированные WAV-файлы (голос Microsoft Zira). Если файл недоступен, браузер пытается использовать синтез речи." }),
      el("p", { class: "small muted", text: "Ограничения: нет сервера, регистрации и синхронизации; прогресс привязан к браузеру; курс заканчивается на C2; новое аудио не генерируется (озвучка есть для A1–B2)." }),
      el("div", { class: "inline" },
        V.ui.badge("Версия 1.0.0", "outline"),
        V.ui.badge("Офлайн", "success", "check"),
        V.ui.badge("Без регистрации", "neutral")
      )
    )));

    root.appendChild(grid);
    return root;
  }

  V.screens = V.screens || {};
  V.screens.settings = { render: render };
})();
