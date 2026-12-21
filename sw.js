/* Верста — офлайн-кеш приложения */
"use strict";

var CACHE = "versta-v6";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./fonts/Sans-Regular.ttf",
  "./fonts/Sans-Medium.ttf",
  "./fonts/Sans-SemiBold.ttf",
  "./fonts/Sans-Bold.ttf",
  "./fonts/Sans-Italic.ttf",
  "./css/tokens.css",
  "./css/base.css",
  "./css/components.css",
  "./css/screens.css",
  "./css/lesson.css",
  "./css/theme-dark.css",
  "./js/data/course-meta.js",
  "./js/data/lessons-a1-1.js",
  "./js/data/lessons-a1-2.js",
  "./js/data/lessons-a2-1.js",
  "./js/data/lessons-a2-2.js",
  "./js/data/lessons-b1.js",
  "./js/data/lessons-b2.js",
  "./js/data/lessons-c1.js",
  "./js/data/lessons-c2.js",
  "./js/data/topics.js",
  "./js/data/spotlight.js",
  "./js/data/vocab.js",
  "./js/data/vocab-ru.js",
  "./js/data/reading.js",
  "./js/data/placement.js",
  "./js/data/audio-manifest.js",
  "./js/core/util.js",
  "./js/core/grading.js",
  "./js/core/store.js",
  "./js/core/knowledge.js",
  "./js/core/mastery.js",
  "./js/core/planner.js",
  "./js/core/achievements.js",
  "./js/core/audio.js",
  "./js/core/session.js",
  "./js/core/components.js",
  "./js/core/search.js",
  "./js/core/runner.js",
  "./js/screens/onboarding.js",
  "./js/screens/dashboard.js",
  "./js/screens/course.js",
  "./js/screens/lesson.js",
  "./js/screens/practice.js",
  "./js/screens/topics.js",
  "./js/screens/spotlight.js",
  "./js/screens/diagnose.js",
  "./js/screens/review.js",
  "./js/screens/dictionary.js",
  "./js/screens/cards.js",
  "./js/screens/match.js",
  "./js/screens/reading.js",
  "./js/screens/placement.js",
  "./js/screens/stats.js",
  "./js/screens/knowledge.js",
  "./js/screens/games.js",
  "./js/screens/achievements.js",
  "./js/screens/settings.js",
  "./js/app.js"
];

function put(request, response) {
  if (!response || !response.ok) return;
  var copy = response.clone();
  caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
}

function refresh(request) {
  fetch(request).then(function (response) {
    put(request, response);
  }).catch(function () {});
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html").then(function (hit) {
        return hit || caches.match("./");
      }).then(function (hit) {
        if (hit) { refresh(request); return hit; }
        return fetch(request).then(function (response) {
          put(request, response);
          return response;
        }).catch(function () {
          return caches.match("./index.html").then(function (page) { return page || caches.match("./"); });
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) {
        refresh(request);
        return hit;
      }
      return fetch(request).then(function (response) {
        put(request, response);
        return response;
      });
    })
  );
});
