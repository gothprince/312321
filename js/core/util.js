/* Верста — общие утилиты */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  V.course = window.VERSTA_COURSE;

  function appendKids(node, kids) {
    for (var i = 0; i < kids.length; i++) {
      var kid = kids[i];
      if (kid == null || kid === false) continue;
      if (Array.isArray(kid)) { appendKids(node, kid); continue; }
      if (kid instanceof Node) { node.appendChild(kid); continue; }
      node.appendChild(document.createTextNode(String(kid)));
    }
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var key in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, key)) continue;
        var val = attrs[key];
        if (val == null || val === false) continue;
        if (key === "class") node.className = val;
        else if (key === "text") node.textContent = val;
        else if (key === "html") node.innerHTML = val;
        else if (key === "dataset") { for (var d in val) node.dataset[d] = val[d]; }
        else if (key === "style" && typeof val === "object") { for (var s in val) node.style[s] = val[s]; }
        else if (key.slice(0, 2) === "on" && typeof val === "function") node.addEventListener(key.slice(2).toLowerCase(), val);
        else if (val === true) node.setAttribute(key, "");
        else node.setAttribute(key, val);
      }
    }
    appendKids(node, Array.prototype.slice.call(arguments, 2));
    return node;
  }

  function frag() {
    var f = document.createDocumentFragment();
    appendKids(f, Array.prototype.slice.call(arguments));
    return f;
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function icon(name, cls) {
    return '<svg class="ico' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function iconNode(name, cls) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ico" + (cls ? " " + cls : ""));
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function dateKey(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function todayKey() { return dateKey(new Date()); }

  function parseKey(key) {
    var p = String(key || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 12, 0, 0, 0);
    return isNaN(d.getTime()) ? null : d;
  }
  function validKey(key) {
    var d = parseKey(key);
    return !!d && dateKey(d) === key;
  }
  function addDaysKey(key, n) {
    var d = parseKey(key) || new Date();
    d.setDate(d.getDate() + n);
    return dateKey(d);
  }
  function dayDiff(a, b) {
    var da = parseKey(a), db = parseKey(b);
    if (!da || !db) return NaN;
    var ua = Date.UTC(da.getFullYear(), da.getMonth(), da.getDate());
    var ub = Date.UTC(db.getFullYear(), db.getMonth(), db.getDate());
    return Math.round((ub - ua) / 86400000);
  }

  var MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  var WEEKDAYS = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

  function formatDate(key, opts) {
    var d = parseKey(key);
    if (!d) return String(key || "");
    var o = opts || {};
    var out = d.getDate() + " " + MONTHS[d.getMonth()];
    if (o.year || d.getFullYear() !== new Date().getFullYear()) out += " " + d.getFullYear();
    return out;
  }
  function weekday(key) {
    var d = parseKey(key);
    return d ? WEEKDAYS[d.getDay()] : "";
  }
  function todayLabel() {
    return new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  }

  function plural(n, one, few, many) {
    var abs = Math.abs(n) % 100, last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function sample(list, n) { return shuffle(list).slice(0, n); }

  /* Устойчивая перестановка: один и тот же порядок при повторном рендере. */
  function seededShuffle(list, seed) {
    var a = list.slice();
    var h = 2166136261;
    var s = String(seed || "");
    for (var k = 0; k < s.length; k++) {
      h ^= s.charCodeAt(k);
      h = Math.imul(h, 16777619);
    }
    function rnd() {
      h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
      return h / 4294967296;
    }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }

  function debounce(fn, wait) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, wait);
    };
  }

  function downloadText(filename, text, mime) {
    var blob = new Blob([text], { type: mime || "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsText(file, "utf-8");
    });
  }

  function focusFirst(container) {
    var target = container.querySelector("[autofocus], .btn-primary, button, input, a");
    if (target) target.focus({ preventScroll: true });
  }

  function wordCount(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  V.util = {
    el: el, frag: frag, clear: clear, esc: esc,
    icon: icon, iconNode: iconNode,
    dateKey: dateKey, todayKey: todayKey, parseKey: parseKey, validKey: validKey,
    addDaysKey: addDaysKey, dayDiff: dayDiff, formatDate: formatDate, weekday: weekday,
    todayLabel: todayLabel,
    plural: plural, shuffle: shuffle, sample: sample, seededShuffle: seededShuffle, clamp: clamp, sum: sum,
    debounce: debounce, downloadText: downloadText, readFile: readFile,
    focusFirst: focusFirst, wordCount: wordCount
  };
})();
