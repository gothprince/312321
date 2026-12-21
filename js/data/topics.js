/* Верста — темы для свободного выбора */
(function () {
  "use strict";
  var C = window.VERSTA_COURSE;
  var topics = [
    {
      id: "pronouns-to-be", level: "a1", lessonId: "a1-01", icon: "user",
      title: "Местоимения и to be",
      desc: "I am, you are, he/she/it is: знакомство, вопросы и отрицания.",
      tags: ["местоимения", "to be", "am/is/are"]
    },
    {
      id: "articles-plural", level: "a1", lessonId: "a1-02", icon: "layers",
      title: "Артикли и множественное число",
      desc: "A/an, the, окончания -s/-es и особые формы множественного числа.",
      tags: ["артикли", "множественное число", "plural"]
    },
    {
      id: "present-simple", level: "a1", lessonId: "a1-03", icon: "clock",
      title: "Present Simple",
      desc: "Обычные действия, распорядок дня и окончание -s/-es.",
      tags: ["present simple", "настоящее", "распорядок"]
    },
    {
      id: "questions-negatives", level: "a1", lessonId: "a1-04", icon: "search",
      title: "Вопросы и отрицания",
      desc: "Do/does, порядок слов и короткие ответы.",
      tags: ["вопросы", "отрицания", "do/does"]
    },
    {
      id: "there-is-are", level: "a1", lessonId: "a1-05", icon: "home",
      title: "There is / There are",
      desc: "Как сказать, что что-то находится или чего-то нет.",
      tags: ["there is", "there are", "место"]
    },
    {
      id: "can", level: "a1", lessonId: "a1-06", icon: "check",
      title: "Can / can't",
      desc: "Умения, просьбы и запреты без лишнего to.",
      tags: ["can", "умения", "модальные"]
    },
    {
      id: "past-simple", level: "a2", lessonId: "a2-01", icon: "clock",
      title: "Past Simple",
      desc: "Что было вчера: правильные и неправильные глаголы, did.",
      tags: ["past simple", "прошлое", "did"]
    },
    {
      id: "past-continuous", level: "a2", lessonId: "a2-02", icon: "repeat",
      title: "Past Continuous",
      desc: "Was/were + -ing: процесс в прошлом и его прерывание.",
      tags: ["past continuous", "прошлое", "was/were"]
    },
    {
      id: "future-plans", level: "a2", lessonId: "a2-03", icon: "flag",
      title: "Планы: going to / will",
      desc: "Планы, решения, обещания и выбор конструкции.",
      tags: ["future", "going to", "will", "планы"]
    },
    {
      id: "comparatives", level: "a2", lessonId: "a2-04", icon: "chart",
      title: "Степени сравнения",
      desc: "Than, more/most и исключения вроде better и worse.",
      tags: ["сравнения", "comparatives", "than"]
    },
    {
      id: "present-perfect", level: "a2", lessonId: "a2-05", icon: "spark",
      title: "Present Perfect",
      desc: "Have/has + V3: опыт, результат и слова-маркеры.",
      tags: ["present perfect", "опыт", "have/has"]
    },
    {
      id: "perfect-vs-past", level: "b1", lessonId: "b1-01", icon: "layers",
      title: "Present Perfect vs Past Simple",
      desc: "Результат сейчас или завершённое время с датой.",
      tags: ["времена", "present perfect", "past simple"]
    },
    {
      id: "first-conditional", level: "b1", lessonId: "b1-02", icon: "map",
      title: "First Conditional",
      desc: "If + Present Simple, will: реальные условия и последствия.",
      tags: ["условия", "if", "conditional", "will"]
    },
    {
      id: "modals", level: "b1", lessonId: "b1-03", icon: "target",
      title: "Must / have to / should",
      desc: "Обязанность, правило и мягкий совет — в чём разница.",
      tags: ["модальные", "must", "have to", "should"]
    },
    {
      id: "passive", level: "b1", lessonId: "b1-04", icon: "globe",
      title: "Passive Voice",
      desc: "Be + V3: когда действие важнее исполнителя.",
      tags: ["пассив", "passive", "be + v3"]
    },
    {
      id: "reported-speech", level: "b2", lessonId: "b2-01", icon: "chat",
      title: "Reported Speech",
      desc: "Передаём чужие слова: сдвиг времён, вопросы и просьбы.",
      tags: ["косвенная речь", "reported speech", "say/tell"]
    },
    {
      id: "conditionals-2-3", level: "b2", lessonId: "b2-02", icon: "shuffle",
      title: "Second and Third Conditionals",
      desc: "Нереальные условия: if + would, сожаление о прошлом.",
      tags: ["conditionals", "would have", "нереальные условия"]
    },
    {
      id: "relative-clauses", level: "b2", lessonId: "b2-03", icon: "layers",
      title: "Relative Clauses",
      desc: "Who, which, whose, where: уточняем, о ком и о чём говорим.",
      tags: ["придаточные", "relative clauses", "who/which"]
    },
    {
      id: "gerund-infinitive", level: "b2", lessonId: "b2-04", icon: "arrow-right",
      title: "Gerund or Infinitive",
      desc: "suggest doing, decide to do: какая форма после глагола.",
      tags: ["герундий", "инфинитив", "gerund"]
    },
    {
      id: "modals-deduction", level: "b2", lessonId: "b2-05", icon: "spark",
      title: "Modals of Deduction",
      desc: "must be, might have, can't have: догадки о настоящем и прошлом.",
      tags: ["модальные", "deduction", "must/might"]
    },
    {
      id: "narrative-tenses", level: "c1", lessonId: "c1-01", icon: "clock",
      title: "Narrative Tenses",
      desc: "Past Simple, Past Continuous и Past Perfect для связного рассказа.",
      tags: ["нарратив", "past perfect", "рассказ"]
    },
    {
      id: "inversion", level: "c1", lessonId: "c1-02", icon: "shuffle",
      title: "Inversion",
      desc: "Never, hardly, not only: меняем порядок слов для выразительности.",
      tags: ["инверсия", "never", "hardly", "not only"]
    },
    {
      id: "mixed-conditionals", level: "c1", lessonId: "c1-03", icon: "layers",
      title: "Mixed Conditionals",
      desc: "Прошлое условие — настоящее следствие и наоборот.",
      tags: ["mixed conditionals", "условия", "if"]
    },
    {
      id: "cleft-sentences", level: "c1", lessonId: "c1-04", icon: "target",
      title: "Cleft Sentences",
      desc: "It was… that, What… is: выделяем важное в предложении.",
      tags: ["cleft", "выделение", "emphasis"]
    },
    {
      id: "hedging", level: "c1", lessonId: "c1-05", icon: "spark",
      title: "Hedging and Vagueness",
      desc: "seems, might, roughly: смягчаем и уточняем высказывания.",
      tags: ["смягчение", "hedging", "возможно"]
    },
    {
      id: "subjunctive", level: "c2", lessonId: "c2-01", icon: "book",
      title: "Subjunctive",
      desc: "Базовая форма после recommend, insist, demand в формальной речи.",
      tags: ["сослагательное", "subjunctive", "formal"]
    },
    {
      id: "ellipsis", level: "c2", lessonId: "c2-02", icon: "scissors",
      title: "Ellipsis and Substitution",
      desc: "Опускаем повторы и заменяем so, one, do/does.",
      tags: ["эллипсис", "so", "one", "сокращение"]
    },
    {
      id: "phrasal-verbs", level: "c2", lessonId: "c2-03", icon: "arrow-right",
      title: "Phrasal Verbs in Style",
      desc: "call off, put off: выбираем стиль между фразовым и формальным.",
      tags: ["фразовые глаголы", "phrasal verbs", "стиль"]
    },
    {
      id: "collocations-idioms", level: "c2", lessonId: "c2-04", icon: "layers",
      title: "Collocations and Idioms",
      desc: "make a decision, heavy rain, piece of cake: устойчивые сочетания.",
      tags: ["коллокации", "идиомы", "collocations"]
    },
    {
      id: "register-formality", level: "c2", lessonId: "c2-05", icon: "globe",
      title: "Register and Formality",
      desc: "Формальный, нейтральный и разговорный стиль в одном и том же.",
      tags: ["регистр", "формальность", "register", "стиль"]
    }
  ];
  topics.forEach(function (topic) { C.topics.push(topic); });
})();
