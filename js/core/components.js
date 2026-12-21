/* Верста — переиспользуемые элементы интерфейса */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var U = V.util;
  var el = U.el;
  var icon = U.icon;

  function toast(message, kind, ms) {
    var root = document.getElementById("toastRoot");
    if (!root) return;
    var t = el("div", { class: "toast toast-" + (kind || "info"), role: "status" },
      el("span", { html: icon(kind === "error" ? "info" : kind === "success" ? "check" : "info") }),
      el("span", { text: message })
    );
    root.appendChild(t);
    setTimeout(function () {
      t.style.opacity = "0";
      t.style.transform = "translateY(6px)";
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 220);
    }, ms || 3000);
  }

  var openModals = 0;
  var closeStack = [];

  function modal(opts) {
    var root = document.getElementById("modalRoot");
    var previous = document.activeElement;
    var overlay = el("div", { class: "modal-overlay" });
    var box = el("div", {
      class: "modal" + (opts.size === "lg" ? " modal-lg" : ""),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": opts.title || "Окно"
    });
    var head = el("div", { class: "modal-head" },
      el("div", {},
        el("div", { class: "modal-title", text: opts.title || "" }),
        opts.subtitle ? el("div", { class: "modal-sub", text: opts.subtitle }) : null
      ),
      el("button", { class: "icon-btn modal-close", type: "button", "aria-label": "Закрыть", onclick: function () { close(); } }, U.iconNode("close"))
    );
    var body = el("div", { class: "modal-body" });
    if (opts.body instanceof Node) body.appendChild(opts.body);
    else if (typeof opts.body === "string") body.appendChild(el("p", { text: opts.body }));
    var foot = null;
    if (opts.actions && opts.actions.length) {
      foot = el("div", { class: "modal-foot" });
      opts.actions.forEach(function (a) {
        foot.appendChild(el("button", {
          type: "button",
          class: "btn btn-" + (a.kind || "secondary"),
          onclick: function () {
            if (a.onClick) a.onClick();
            if (a.close !== false) close();
          }
        }, a.label));
      });
    }
    box.appendChild(head); box.appendChild(body);
    if (foot) box.appendChild(foot);
    overlay.appendChild(box);
    root.appendChild(overlay);

    openModals += 1;
    if (openModals === 1) document.body.style.overflow = "hidden";

    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var nodes = box.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!nodes.length) return;
      var first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey);

    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      var at = closeStack.indexOf(close);
      if (at >= 0) closeStack.splice(at, 1);
      document.removeEventListener("keydown", onKey);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      openModals = Math.max(0, openModals - 1);
      if (openModals === 0) document.body.style.overflow = "";
      if (previous && previous.focus) { try { previous.focus({ preventScroll: true }); } catch (e) {} }
      if (opts.onClose) opts.onClose();
    }
    closeStack.push(close);

    overlay.addEventListener("mousedown", function (e) {
      if (e.target === overlay) close();
    });
    setTimeout(function () { U.focusFirst(box); }, 20);
    return { close: close, element: box, body: body };
  }

  function closeModals() {
    closeStack.slice().forEach(function (close) {
      try { close(); } catch (e) {}
    });
  }

  function confirm(opts) {
    return new Promise(function (resolve) {
      var settled = false;
      function finish(v) { if (settled) return; settled = true; resolve(v); }
      var m = modal({
        title: opts.title,
        subtitle: opts.subtitle,
        body: opts.body,
        actions: [
          { label: opts.cancelLabel || "Отмена", kind: "secondary", onClick: function () { finish(false); } },
          { label: opts.confirmLabel || "Подтвердить", kind: opts.danger ? "danger" : "primary", onClick: function () { finish(true); } }
        ],
        onClose: function () { finish(false); }
      });
      return m;
    });
  }

  function progress(percent, opts) {
    var o = opts || {};
    var p = el("div", {
      class: "progress" + (o.size ? " progress-" + o.size : "") + (o.accent ? " progress-accent" : ""),
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": String(Math.round(percent)),
      "aria-label": o.label || "Прогресс"
    });
    var fill = el("span");
    fill.style.width = Math.max(0, Math.min(100, percent)) + "%";
    p.appendChild(fill);
    return p;
  }

  function ring(percent, big, small, opts) {
    var o = opts || {};
    var p = Math.max(0, Math.min(100, percent));
    var r = 50, c = 2 * Math.PI * r;
    var wrap = el("div", { class: "ring", role: "img", "aria-label": (o.label || "Прогресс") + ": " + Math.round(p) + "%" });
    if (o.size) { wrap.style.width = o.size + "px"; wrap.style.height = o.size + "px"; }
    wrap.innerHTML =
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="track" cx="60" cy="60" r="' + r + '"></circle>' +
      '<circle class="fill" cx="60" cy="60" r="' + r + '" style="stroke-dasharray:' + c.toFixed(1) + ';stroke-dashoffset:' + (c * (1 - p / 100)).toFixed(1) + (o.color ? ";stroke:" + o.color : "") + '"></circle>' +
      "</svg>";
    wrap.appendChild(el("div", { class: "ring-label" },
      el("b", { text: String(big) }),
      small ? el("small", { text: small }) : null
    ));
    return wrap;
  }

  function badge(text, kind, iconName) {
    var b = el("span", { class: "badge badge-" + (kind || "neutral") });
    if (iconName) b.innerHTML = icon(iconName);
    b.appendChild(document.createTextNode(text));
    return b;
  }

  function pageHeader(opts) {
    return el("header", { class: "page-head" },
      el("div", { class: "page-head-text" },
        opts.kicker ? el("p", { class: "page-kicker", text: opts.kicker }) : null,
        el("h1", { text: opts.title }),
        opts.sub ? el("p", { class: "page-sub", text: opts.sub }) : null
      ),
      opts.actions ? el("div", { class: "page-actions" }, opts.actions) : null
    );
  }

  function audioButton(id, text, opts) {
    var o = opts || {};
    var btn = el("button", {
      type: "button",
      class: o.class || "audio-btn",
      "aria-label": o.ariaLabel || ("Прослушать: " + (text || "аудио")),
      title: o.title || "Прослушать",
      "data-audio-id": id || ""
    });
    btn.innerHTML = icon(o.slow ? "play" : "sound");
    if (o.label) btn.appendChild(el("span", { text: o.label }));
    btn.addEventListener("click", function () {
      btn.classList.add("is-playing");
      setTimeout(function () { btn.classList.remove("is-playing"); }, 650);
      V.audio.play(id, { text: text, slow: o.slow }).then(function (res) {
        if (!res || res.ok) return;
        if (res.reason === "muted") toast("Звук выключен. Включите его в настройках.", "info");
        else if (res.reason === "no-tts") toast("Озвучка недоступна в этом браузере.", "info");
        else if (res.reason === "missing" || res.reason === "playback") toast("Аудиофайл не найден. Проверьте папку audio.", "error");
        else toast("Браузер не смог воспроизвести звук.", "error");
      });
    });
    return btn;
  }

  function emptyState(title, text, action) {
    return el("div", { class: "empty" },
      el("span", { class: "empty-icon", html: icon("info") }),
      el("h3", { text: title }),
      text ? el("p", { text: text }) : null,
      action || null
    );
  }

  function statTile(label, value, sub, iconName) {
    return el("div", { class: "stat-tile" },
      el("span", { class: "stat-tile-icon", html: icon(iconName || "chart") }),
      el("div", { class: "stat-tile-body" },
        el("b", { text: String(value) }),
        el("span", { text: label }),
        sub ? el("small", { text: sub }) : null
      )
    );
  }

  function field(label, input, hint) {
    return el("label", { class: "field" },
      el("span", { class: "field-label", text: label }),
      input,
      hint ? el("span", { class: "field-hint", text: hint }) : null
    );
  }

  function switchControl(checked, onChange, label) {
    var btn = el("button", {
      type: "button",
      class: "switch",
      role: "switch",
      "aria-checked": checked ? "true" : "false",
      "aria-label": label || "Переключатель"
    }, el("i"));
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("aria-checked") !== "true";
      btn.setAttribute("aria-checked", next ? "true" : "false");
      onChange(next);
    });
    return btn;
  }

  V.ui = {
    toast: toast,
    modal: modal,
    closeModals: closeModals,
    confirm: confirm,
    progress: progress,
    ring: ring,
    badge: badge,
    pageHeader: pageHeader,
    audioButton: audioButton,
    emptyState: emptyState,
    statTile: statTile,
    field: field,
    switchControl: switchControl
  };
})();
