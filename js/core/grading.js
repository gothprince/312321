/* Верста — проверка ответов по типу задания */
(function () {
  "use strict";
  var V = (window.V = window.V || {});

  var CONTRACTIONS = [
    ["i'm", "i am"], ["i've", "i have"], ["i'll", "i will"], ["i'd", "i would"],
    ["im", "i am"], ["ive", "i have"], ["youre", "you are"], ["theyre", "they are"],
    ["hes", "he is"], ["shes", "she is"], ["dont", "do not"], ["doesnt", "does not"],
    ["didnt", "did not"], ["cant", "can not"], ["wont", "will not"], ["isnt", "is not"],
    ["arent", "are not"], ["wasnt", "was not"], ["werent", "were not"], ["havent", "have not"],
    ["hasnt", "has not"], ["couldnt", "could not"], ["wouldnt", "would not"], ["shouldnt", "should not"],
    ["you're", "you are"], ["we're", "we are"], ["they're", "they are"],
    ["he's", "he is"], ["she's", "she is"], ["it's", "it is"],
    ["that's", "that is"], ["there's", "there is"], ["what's", "what is"],
    ["where's", "where is"], ["who's", "who is"], ["here's", "here is"],
    ["isn't", "is not"], ["aren't", "are not"], ["wasn't", "was not"], ["weren't", "were not"],
    ["don't", "do not"], ["doesn't", "does not"], ["didn't", "did not"],
    ["can't", "can not"], ["cannot", "can not"], ["couldn't", "could not"],
    ["won't", "will not"], ["wouldn't", "would not"], ["shouldn't", "should not"],
    ["mustn't", "must not"], ["haven't", "have not"], ["hasn't", "has not"], ["hadn't", "had not"],
    ["'ll", " will"], ["'ve", " have"], ["'re", " are"], ["'d", " would"]
  ];

  function base(text) {
    return String(text == null ? "" : text)
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u00a0/g, " ")
      .toLowerCase()
      .trim();
  }

  function expand(text) {
    var s = " " + text + " ";
    for (var i = 0; i < CONTRACTIONS.length; i++) {
      var from = CONTRACTIONS[i][0], to = CONTRACTIONS[i][1];
      if (from.charAt(0) === "'") {
        s = s.split(from).join(to);
      } else {
        s = s.replace(new RegExp("(^|[^a-z])" + from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=$|[^a-z])", "g"), "$1" + to);
      }
    }
    return s.trim();
  }

  function normalize(text) {
    var s = base(text);
    s = expand(s);
    s = s
      .replace(/[.,!?;:"()\[\]{}«»„“”]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return s;
  }

  function normalizeWord(text) {
    return normalize(text);
  }

  function distance(a, b) {
    var s = String(a), t = String(b);
    if (s === t) return 0;
    if (!s.length) return t.length;
    if (!t.length) return s.length;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= t.length; j++) prev[j] = j;
    for (i = 1; i <= s.length; i++) {
      cur[0] = i;
      for (j = 1; j <= t.length; j++) {
        var cost = s.charAt(i - 1) === t.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      var swap = prev; prev = cur; cur = swap;
    }
    return prev[t.length];
  }

  function typoMatch(norm, expected) {
    if (!norm || !expected || norm === expected) return false;
    var a = norm.split(" "), b = expected.split(" ");
    if (a.length === b.length) {
      if (b.length === 1) return expected.length >= 5 && distance(norm, expected) === 1;
      var changed = 0;
      for (var i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;
        if (a[i].length < 5 || b[i].length < 5) return false;
        if (distance(a[i], b[i]) !== 1) return false;
        changed += 1;
        if (changed > 1) return false;
      }
      return changed === 1;
    }
    return expected.length >= 9 && Math.abs(norm.length - expected.length) <= 1 && distance(norm, expected) === 1;
  }

  function check(exercise, given) {
    var type = exercise.type;
    var raw = String(given == null ? "" : given);

    if (type === "choice" || (type === "listen" && exercise.mode !== "gap")) {
      var picked = raw.trim();
      var okChoice = picked === exercise.answer;
      return {
        ok: okChoice,
        given: picked,
        expected: exercise.answer,
        kind: "choice"
      };
    }

    var norm = normalize(raw);
    var expected = [exercise.answer].concat(exercise.accept || []);
    var matched = false;
    var almost = false;
    var canonical = normalize(exercise.answer);
    for (var i = 0; i < expected.length; i++) {
      if (norm && norm === normalize(expected[i])) { matched = true; break; }
      if (!matched && norm && typoMatch(norm, normalize(expected[i]))) almost = true;
    }
    return {
      ok: matched,
      almost: !matched && almost,
      given: raw.trim(),
      expected: exercise.answer,
      normalized: norm,
      canonical: canonical,
      kind: "text"
    };
  }

  function isAnswered(exercise, given) {
    if (exercise.type === "choice" || (exercise.type === "listen" && exercise.mode !== "gap")) {
      return String(given || "").trim().length > 0;
    }
    return normalize(given).length > 0;
  }

  V.grading = {
    normalize: normalize,
    normalizeWord: normalizeWord,
    check: check,
    isAnswered: isAnswered
  };
})();
