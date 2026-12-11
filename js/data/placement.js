/* Верста — входной тест на уровень */
(function () {
  "use strict";
  var questions = [
    {
      id: "pl-01", level: "a1", topic: "Глагол to be",
      prompt: "She ___ a doctor.", options: ["is", "are", "am", "be"], answer: "is",
      explain: "She → is."
    },
    {
      id: "pl-02", level: "a1", topic: "There is / There are",
      prompt: "There ___ two books on the table.", options: ["is", "are", "be", "have"], answer: "are",
      explain: "Two books — множественное число, поэтому are."
    },
    {
      id: "pl-03", level: "a1", topic: "Вопросы в Present Simple",
      prompt: "___ you like tea?", options: ["Do", "Does", "Are", "Is"], answer: "Do",
      explain: "С you используется do."
    },
    {
      id: "pl-04", level: "a1", topic: "Can",
      prompt: "I ___ swim.", options: ["can", "can to", "cans", "am can"], answer: "can",
      explain: "После can — базовая форма без to."
    },
    {
      id: "pl-05", level: "a2", topic: "Past Simple",
      prompt: "Yesterday we ___ to the park.", options: ["go", "went", "gone", "going"], answer: "went",
      explain: "Yesterday → Past Simple, go → went."
    },
    {
      id: "pl-06", level: "a2", topic: "Past Continuous",
      prompt: "She ___ TV when I called.", options: ["watched", "was watching", "watches", "is watching"], answer: "was watching",
      explain: "Процесс в прошлом, прерванный звонком: was watching."
    },
    {
      id: "pl-07", level: "a2", topic: "Степени сравнения",
      prompt: "This bag is ___ than that one.", options: ["expensive", "more expensive", "most expensive", "more expensiver"], answer: "more expensive",
      explain: "Длинное прилагательное: more expensive than."
    },
    {
      id: "pl-08", level: "a2", topic: "Present Perfect",
      prompt: "I ___ never been to Paris.", options: ["have", "has", "had", "am"], answer: "have",
      explain: "I → have; have been — опыт."
    },
    {
      id: "pl-09", level: "b1", topic: "First Conditional",
      prompt: "If it ___ tomorrow, we will stay at home.", options: ["rains", "will rain", "rained", "is raining"], answer: "rains",
      explain: "После if — Present Simple, без will."
    },
    {
      id: "pl-10", level: "b1", topic: "Модальные глаголы",
      prompt: "You ___ smoke here. It's forbidden.", options: ["mustn't", "don't have to", "shouldn't", "needn't"], answer: "mustn't",
      explain: "Forbidden — строгий запрет, mustn't."
    },
    {
      id: "pl-11", level: "b1", topic: "Пассивный залог",
      prompt: "This bridge ___ in 1998.", options: ["built", "was built", "is built", "has built"], answer: "was built",
      explain: "1998 — Past Simple Passive: was built."
    },
    {
      id: "pl-12", level: "b1", topic: "Present Perfect и Past Simple",
      prompt: "I ___ my keys, so I can't open the door.", options: ["lost", "have lost", "lose", "am losing"], answer: "have lost",
      explain: "Результат важен сейчас: have lost."
    }
  ];

  window.VERSTA_COURSE.placement.push.apply(window.VERSTA_COURSE.placement, questions);
})();
