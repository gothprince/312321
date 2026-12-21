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
    },
    {
      id: "pl-13", level: "b2", topic: "Косвенная речь",
      prompt: "She said she ___ tired.", options: ["is", "was", "has been", "will be"], answer: "was",
      explain: "Вводящий глагол в прошедшем → сдвиг времени, is → was."
    },
    {
      id: "pl-14", level: "b2", topic: "Условные предложения",
      prompt: "If I ___ more time, I would learn French.", options: ["have", "had", "would have", "will have"], answer: "had",
      explain: "Second conditional: if + Past Simple."
    },
    {
      id: "pl-15", level: "b2", topic: "Герундий и инфинитив",
      prompt: "She suggested ___ to the park.", options: ["go", "going", "to go", "went"], answer: "going",
      explain: "Suggest + -ing."
    },
    {
      id: "pl-16", level: "b2", topic: "Модальные догадки",
      prompt: "He looks exhausted. He ___ be tired.", options: ["must", "might", "can't", "has to"], answer: "must",
      explain: "Почти уверен → must."
    },
    {
      id: "pl-17", level: "c1", topic: "Нарративные времена",
      prompt: "By the time we arrived, the concert ___.", options: ["started", "starts", "had started", "was starting"], answer: "had started",
      explain: "До другого события — Past Perfect."
    },
    {
      id: "pl-18", level: "c1", topic: "Инверсия",
      prompt: "Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I see"], answer: "have I seen",
      explain: "Never + have + подлежащее."
    },
    {
      id: "pl-19", level: "c1", topic: "Смешанные условия",
      prompt: "If I ___ more careful, I wouldn't have made that mistake.", options: ["was", "had been", "were", "am"], answer: "had been",
      explain: "Прошлое условие — had + V3."
    },
    {
      id: "pl-20", level: "c1", topic: "Cleft-конструкции",
      prompt: "It was my brother ___ broke the vase.", options: ["which", "who", "what", "whose"], answer: "who",
      explain: "Человек — who."
    },
    {
      id: "pl-21", level: "c2", topic: "Сослагательное наклонение",
      prompt: "I suggest that she ___ earlier.", options: ["arrives", "arrive", "arrived", "has arrived"], answer: "arrive",
      explain: "После suggest — базовая форма."
    },
    {
      id: "pl-22", level: "c2", topic: "Эллипсис",
      prompt: "She speaks French, and her brother ___ too.", options: ["does", "do", "speaks", "is"], answer: "does",
      explain: "Does too вместо повтора speaks French."
    },
    {
      id: "pl-23", level: "c2", topic: "Устойчивые сочетания",
      prompt: "We need to ___ a decision soon.", options: ["do", "make", "take", "give"], answer: "make",
      explain: "Make a decision — устойчивое сочетание."
    },
    {
      id: "pl-24", level: "c2", topic: "Формальный регистр",
      prompt: "Мы просим вас сообщить заранее. — Please ___ us in advance.", options: ["say", "tell", "inform", "let know"], answer: "inform",
      explain: "Inform — формальный синоним «сообщить»."
    }
  ];

  window.VERSTA_COURSE.placement.push.apply(window.VERSTA_COURSE.placement, questions);
})();
