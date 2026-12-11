/* Верста — проверка ответов по типу задания */
(function () {
  "use strict";
  var V = (window.V = window.V || {});

  var CONTRACTIONS = [
    ["i'm", "i am"], ["i've", "i have"], ["i'll", "i will"], ["i'd", "i would"],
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
    var canonical = normalize(exercise.answer);
    for (var i = 0; i < expected.length; i++) {
      if (norm && norm === normalize(expected[i])) { matched = true; break; }
    }
    return {
      ok: matched,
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
