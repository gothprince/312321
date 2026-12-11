/* Верста — офлайн-аудио и запасной синтез речи */
(function () {
  "use strict";
  var V = (window.V = window.V || {});
  var manifest = window.VERSTA_AUDIO || {};
  var cache = {};
  var current = null;
  var voices = [];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function englishVoice() {
    var list = voices.length ? voices : (("speechSynthesis" in window) ? window.speechSynthesis.getVoices() : []);
    for (var i = 0; i < list.length; i++) {
      if (/^en(-|_)/i.test(list[i].lang)) return list[i];
    }
    return null;
  }

  function has(id) { return !!manifest[id]; }
  function path(id) { return manifest[id] || ""; }

  function speak(text, opts) {
    if (!text || !("speechSynthesis" in window)) return Promise.resolve({ ok: false, reason: "no-tts" });
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = (opts && opts.slow) ? 0.75 : 0.92;
      u.pitch = 1;
      var voice = englishVoice();
      if (voice) u.voice = voice;
      window.speechSynthesis.speak(u);
      return Promise.resolve({ ok: true, source: "tts" });
    } catch (e) {
      return Promise.resolve({ ok: false, reason: "tts-error" });
    }
  }

  function play(id, opts) {
    var options = opts || {};
    if (!V.store.get().settings.sound) return Promise.resolve({ ok: false, reason: "muted" });
    var src = manifest[id];
    if (!src) {
      if (options.text) return speak(options.text, options);
      return Promise.resolve({ ok: false, reason: "missing" });
    }
    try {
      if (current && !current.paused) { current.pause(); current.currentTime = 0; }
      var a = cache[id];
      if (!a) {
        a = new Audio(src);
        a.preload = "auto";
        cache[id] = a;
      }
      current = a;
      a.currentTime = 0;
      a.playbackRate = options.slow ? 0.72 : 1;
      if ("preservesPitch" in a) a.preservesPitch = true;
      var result = a.play();
      if (result && typeof result.then === "function") {
        return result.then(function () { return { ok: true, source: "file" }; }).catch(function () {
          if (options.text) return speak(options.text, options);
          return { ok: false, reason: "playback" };
        });
      }
      return Promise.resolve({ ok: true, source: "file" });
    } catch (e) {
      if (options.text) return speak(options.text, options);
      return Promise.resolve({ ok: false, reason: "error" });
    }
  }

  function stop() {
    try { if (current) { current.pause(); current.currentTime = 0; } } catch (e) {}
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function preload(ids) {
    (ids || []).forEach(function (id) {
      if (!manifest[id] || cache[id]) return;
      try {
        var a = new Audio();
        a.preload = "auto";
        a.src = manifest[id];
        cache[id] = a;
      } catch (e) {}
    });
  }

  V.audio = {
    has: has, path: path, play: play, speak: speak, stop: stop, preload: preload,
    hasEnglishVoice: function () { return !!englishVoice(); }
  };
})();
