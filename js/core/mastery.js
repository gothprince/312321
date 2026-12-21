/* Верста — движок освоения: evidence, пять состояний, retention */
(function () {
  "use strict";
  var V = (window.V = window.V || {});

  var TYPE_WEIGHT = { choice: 0.6, listen: 0.8, gap: 0.8, build: 0.9, fix: 0.9, translate: 1.0, type: 1.0 };
  var STATE_ORDER = ["not_started", "learning", "practicing", "consolidating", "mastered"];

  function today() { return V.util.todayKey(); }
  function addDays(n) { return V.util.addDaysKey(today(), n); }
  function nowIso() { return new Date().toISOString(); }

  function ensure() {
    var st = V.store.get();
    if (!st.mastery || typeof st.mastery !== "object") st.mastery = {};
    return st.mastery;
  }

  function blankEvidence() {
    return {
      first: 0, weighted: 0, weightedCorrect: 0, hints: 0,
      types: {}, prodAttempts: 0, prodCorrect: 0,
      assess: {
        form: { first: 0, correct: 0 },
        meaning: { first: 0, correct: 0 },
        use: { first: 0, correct: 0 }
      },
      days: [], last5: [], recoverCorrect: 0,
      demotedUntil: null, retention: null, prior: null,
      lastAt: null, state: "not_started"
    };
  }

  function get(nodeId) {
    var all = ensure();
    if (!all[nodeId]) all[nodeId] = blankEvidence();
    return all[nodeId];
  }

  function nodeInfo(nodeId) {
    var node = V.knowledge ? V.knowledge.nodeById(nodeId) : null;
    return {
      availableTypes: node ? node.availableTypes : ["choice", "gap"],
      productionAvailable: node ? node.productionAvailable : false,
      useRequired: node ? node.useRequired === true : false,
      assessKnown: node ? (node.assessTypes || []).length > 0 : false
    };
  }

  function assessOK(e, kind, min) {
    var a = e.assess && e.assess[kind];
    return !!(a && a.correct >= (min || 1));
  }

  function computeState(nodeId, e, prev) {
    if (!e.first) return "not_started";
    var info = nodeInfo(nodeId);
    var avail = info.availableTypes.length || 2;
    var acc = e.weighted ? e.weightedCorrect / e.weighted : 0;
    var hintRate = e.first ? e.hints / e.first : 0;
    var types = Object.keys(e.types || {}).length;
    var days = (e.days || []).length;
    var ret = e.retention;
    var dirs = ret && ret.directions;
    var dirsOK = !dirs || ["form", "meaning", "use"].every(function (k) {
      return dirs[k] == null || dirs[k] >= 80;
    });
    var retOK = !!(ret && ret.percent != null && ret.percent >= 80 && dirsOK);

    var demoted = e.demotedUntil && e.demotedUntil >= today() && e.recoverCorrect < 5;

    if (demoted) {
      return (e.first >= 5 && acc >= 0.6) ? "practicing" : "learning";
    }

    /* Освоенное не снимается одной ошибкой: только подтверждённое понижение. */
    var useOK = assessOK(e, "use", 1);
    var useEnough = assessOK(e, "use", 2);
    var formOK = assessOK(e, "form", 1);
    var meaningOK = assessOK(e, "meaning", 1);

    if (prev === "mastered" && retOK && (!info.useRequired || useOK)) return "mastered";

    if (info.useRequired) {
      if (retOK && useEnough && formOK && meaningOK && e.first >= 8 && acc >= 0.85 && hintRate <= 0.05 && types >= Math.min(3, avail)) return "mastered";
      if (formOK && meaningOK && e.first >= 8 && acc >= 0.8 && hintRate <= 0.1 && days >= 3 && types >= Math.min(2, avail)) return "consolidating";
      if (e.first >= 5 && acc >= 0.6) return "practicing";
      return "learning";
    }

    if (!info.productionAvailable) {
      if (e.first >= 8 && acc >= 0.8 && hintRate <= 0.1 && days >= 3 && types >= Math.min(2, avail)) return "consolidating";
      if (e.first >= 5 && acc >= 0.6) return "practicing";
      return "learning";
    }

    if (retOK && e.first >= 8 && acc >= 0.85 && hintRate <= 0.05 && types >= Math.min(3, avail)) return "mastered";
    if (e.first >= 8 && acc >= 0.8 && hintRate <= 0.1 && days >= 3 && types >= Math.min(2, avail)) return "consolidating";
    if (e.first >= 5 && acc >= 0.6) return "practicing";
    return "learning";
  }

  function countFalse(list) {
    var n = 0;
    (list || []).forEach(function (v) { if (!v) n += 1; });
    return n;
  }

  function scheduleRetention(nodeId, e, nextState) {
    if (nextState === "consolidating" && (!e.retention || e.retention.percent == null) && !e.retention_due) {
      e.retention = { due: addDays(7), percent: null, at: null };
    }
    if (nextState === "mastered" && e.retention) {
      e.retention.due = addDays(30);
    }
  }

  /* Запись одного доказательства. Единственное место, где меняется состояние. */
  function record(params) {
    var nodeId = params.nodeId;
    if (!nodeId) return null;
    var e = get(nodeId);
    var type = params.type || "choice";
    var weight = TYPE_WEIGHT[type] || 0.8;
    if (params.hintUsed) weight *= 0.5;
    if (type === "choice" && typeof params.seconds === "number" && params.seconds < 2) weight *= 0.7;

    e.first += 1;
    e.weighted += weight;
    if (params.correct) e.weightedCorrect += weight;
    if (params.hintUsed) e.hints += 1;
    e.types[type] = (e.types[type] || 0) + 1;
    if (type === "translate" || type === "build" || type === "fix") {
      e.prodAttempts += 1;
      if (params.correct) e.prodCorrect += 1;
    }
    var kind = params.assesses;
    if (kind && e.assess && e.assess[kind]) {
      e.assess[kind].first += 1;
      if (params.correct) e.assess[kind].correct += 1;
    }
    e.last5.push(!!params.correct);
    if (e.last5.length > 5) e.last5.shift();
    if (params.correct) e.recoverCorrect += 1; else e.recoverCorrect = 0;
    var d = today();
    if (e.days.indexOf(d) < 0) e.days.push(d);
    if (e.days.length > 30) e.days = e.days.slice(-30);
    e.lastAt = nowIso();

    var prev = e.state;
    if ((prev === "mastered" || prev === "consolidating") && countFalse(e.last5) >= 2) {
      e.demotedUntil = addDays(prev === "mastered" ? 3 : 1);
      e.recoverCorrect = 0;
    }

    var next = computeState(nodeId, e, prev);
    e.state = next;
    if (next === "mastered" && prev !== "mastered") e.last5 = [];
    scheduleRetention(nodeId, e, next);
    V.store.save();
    return { state: next, previous: prev };
  }

  function recordItem(item, res) {
    if (!item) return null;
    if (item.skill === "listening" || item.skill === "vocabulary") return null;
    var nodeId = item.wordId
      ? (V.knowledge ? V.knowledge.nodeForWord(item.wordId) : "vocabulary")
      : (V.knowledge ? V.knowledge.nodeForExercise(item.id) : null);
    if (!nodeId) return null;
    var kind = Array.isArray(item.assesses) && item.assesses[0]
      ? item.assesses[0]
      : ((item.type === "translate" || item.type === "build" || item.type === "fix") ? "use" : "form");
    return record({
      nodeId: nodeId,
      type: item.type || "choice",
      assesses: kind,
      correct: res.ok === true,
      hintUsed: !!item._hintUsed,
      seconds: typeof res.seconds === "number" ? res.seconds : null
    });
  }

  function recordReading(text, correct, total) {
    var n = Math.max(1, total || 4);
    for (var i = 0; i < n; i++) {
      record({
        nodeId: "reading",
        type: "choice",
        correct: i < correct,
        hintUsed: false,
        seconds: null
      });
    }
  }

  function recordRetention(nodeId, percent, byKind) {
    var e = get(nodeId);
    var dirs = byKind || null;
    e.retention = { due: addDays(percent >= 80 ? 30 : 7), percent: percent, at: today(), directions: dirs };
    var failed = dirs ? ["form", "meaning", "use"].filter(function (k) { return dirs[k] != null && dirs[k] < 60; }) : [];
    if (failed.length >= 3 || (!dirs && percent < 60)) {
      e.demotedUntil = addDays(7);
      e.recoverCorrect = 0;
    }
    var prev = e.state;
    e.state = computeState(nodeId, e, prev);
    if (e.state === "mastered" && prev !== "mastered") e.last5 = [];
    V.store.save();
    return e.state;
  }

  function getState(nodeId) {
    var all = ensure();
    if (!all[nodeId]) return "not_started";
    return all[nodeId].state || "not_started";
  }

  function stats(nodeId) {
    var all = ensure();
    if (!all[nodeId]) return null;
    var e = all[nodeId];
    return {
      state: e.state,
      attempts: e.first,
      accuracy: e.weighted ? Math.round(e.weightedCorrect / e.weighted * 100) : 0,
      hintRate: e.first ? Math.round(e.hints / e.first * 100) : 0,
      types: Object.keys(e.types || {}).length,
      production: e.prodAttempts,
      assess: e.assess || null,
      retention: e.retention,
      prior: e.prior
    };
  }

  function dueRetention() {
    var all = ensure();
    var t = today();
    var out = [];
    Object.keys(all).forEach(function (id) {
      var r = all[id].retention;
      if (r && r.due && r.due <= t && r.percent == null) out.push({ nodeId: id, due: r.due });
    });
    return out;
  }

  function setPrior(level, score) {
    if (!level) return;
    var st = V.store.get();
    st.prior = {
      level: level,
      score: typeof score === "number" ? Math.max(0, Math.min(100, Math.round(score))) : null,
      date: today()
    };
    V.store.save();
  }

  function backfill() {
    var all = ensure();
    var filled = 0;
    (V.knowledge ? V.knowledge.all() : []).forEach(function (node) {
      if (all[node.id]) return;
      var lesson = V.course.lessonById(node.lessonId);
      if (!lesson) return;
      var first = 0, correct = 0, days = [];
      (lesson.exercises || []).forEach(function (ex) {
        if (ex.skill === "listening" || ex.skill === "vocabulary") return;
        var item = V.store.get().exercises[ex.id];
        if (!item || !item.seen) return;
        first += item.seen;
        correct += item.correct;
        if (item.last && days.indexOf(item.last) < 0) days.push(item.last);
      });
      if (!first) return;
      var e = blankEvidence();
      e.first = first;
      e.weighted = first;
      e.weightedCorrect = correct;
      e.days = days.slice(-30);
      e.prior = "backfill";
      e.lastAt = nowIso();
      e.state = computeState(node.id, e);
      all[node.id] = e;
      filled += 1;
    });
    if (filled) V.store.save();
    return filled;
  }

  function init() {
    ensure();
    backfill();
  }

  V.mastery = {
    init: init,
    record: record,
    recordItem: recordItem,
    recordReading: recordReading,
    recordRetention: recordRetention,
    getState: getState,
    stats: stats,
    dueRetention: dueRetention,
    setPrior: setPrior,
    backfill: backfill,
    ORDER: STATE_ORDER
  };

  init();
})();
