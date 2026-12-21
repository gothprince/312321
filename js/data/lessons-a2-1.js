/* Уровень A2 — модуль 1 */
VERSTA_ADD_LESSONS([
  {
    id: "a2-01", level: "a2", module: "a2-m1",
    title: "Past Simple: вчера и раньше",
    subtitle: "Правильные и неправильные глаголы",
    goal: "Могу рассказать, что произошло в прошлом.",
    minutes: 10,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Past Simple описывает законченное действие в прошлом: вчера, в прошлом году, два часа назад. Важно, что действие завершено и время известно."
      },
      {
        title: "Правильные глаголы",
        text: "К большинству глаголов добавляется -ed.",
        bullets: [
          "work → worked, visit → visited, play → played.",
          "После e добавляется только -d: live → lived.",
          "Согласная + y: study → studied.",
          "Короткий слог после ударной гласной удваивается: stop → stopped."
        ]
      },
      {
        title: "Неправильные глаголы",
        text: "Их формы нужно запоминать: go → went, see → saw, buy → bought, meet → met, come → came, have → had, be → was/were.",
        bullets: [
          "Отрицание: didn't + базовая форма. I didn't go.",
          "Вопрос: Did + подлежащее + базовая форма. Did you go?",
          "С did глагол не ставится в прошедшую форму: Did you went — ошибка."
        ]
      }
    ],
    examples: [
      { en: "I went to the cinema yesterday.", ru: "Вчера я ходил в кино.", note: "Go → went." },
      { en: "She bought a new phone last week.", ru: "Она купила новый телефон на прошлой неделе.", note: "Buy → bought." },
      { en: "We didn't see the message.", ru: "Мы не видели сообщение.", note: "Didn't + see." }
    ],
    mistakes: [
      { wrong: "She goed to the shop.", right: "She went to the shop.", why: "Go — неправильный глагол, форма went." },
      { wrong: "Did you went there?", right: "Did you go there?", why: "После did используется базовая форма." },
      { wrong: "I didn't saw him.", right: "I didn't see him.", why: "После didn't — see, а не saw." }
    ],
    vocab: ["yesterday", "ago", "buy", "meet", "see"],
    exercises: [
      {
        id: "a2-01-e01", type: "choice", skill: "grammar",
        prompt: "Yesterday I ___ to the cinema.", options: ["go", "went", "gone", "going"], answer: "went",
        hint: "Go — неправильный глагол.",
        explain: "Yesterday → Past Simple. Go → went.",
        audioText: "Yesterday I went to the cinema."
      },
      {
        id: "a2-01-e02", type: "choice", skill: "grammar",
        prompt: "She ___ a new phone last week.", options: ["buy", "buys", "bought", "buying"], answer: "bought",
        hint: "Buy — неправильный глагол.",
        explain: "Last week → Past Simple. Buy → bought.",
        audioText: "She bought a new phone last week."
      },
      {
        id: "a2-01-e03", type: "gap", skill: "grammar",
        prompt: "We ___ (visit) our grandparents last Sunday.", answer: "visited",
        hint: "Visit — правильный глагол.",
        explain: "Visit → visited. Last Sunday — законченное время.",
        audioText: "We visited our grandparents last Sunday."
      },
      {
        id: "a2-01-e04", type: "gap", skill: "grammar",
        prompt: "He ___ (not / see) the message.", answer: "didn't see", accept: ["did not see"],
        hint: "Отрицание: didn't + базовая форма.",
        explain: "He didn't see the message. После didn't — see.",
        audioText: "He did not see the message."
      },
      {
        id: "a2-01-e05", type: "translate", skill: "grammar",
        prompt: "Я был дома вчера.", answer: "I was at home yesterday.",
        hint: "To be в прошлом: I was.",
        explain: "I was at home yesterday. Для I — was.",
        audioText: "I was at home yesterday."
      },
      {
        id: "a2-01-e06", type: "translate", skill: "grammar",
        prompt: "Они не пришли на встречу.", answer: "They didn't come to the meeting.", accept: ["They did not come to the meeting."],
        hint: "didn't + come. На встречу — to the meeting.",
        explain: "They didn't come to the meeting. Come — базовая форма после didn't.",
        audioText: "They did not come to the meeting."
      },
      {
        id: "a2-01-e07", type: "build", skill: "grammar",
        prompt: "Соберите вопрос: «Ты сделал домашнюю работу?»",
        words: ["Did", "you", "finish", "your", "homework"], answer: "Did you finish your homework?",
        hint: "Did + you + базовая форма.",
        explain: "Did you finish your homework? После did — finish.",
        audioText: "Did you finish your homework?"
      },
      {
        id: "a2-01-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "She goed to the shop.", answer: "She went to the shop.",
        explain: "Go — неправильный глагол. Прошедшая форма — went.",
        audioText: "She went to the shop."
      },
      {
        id: "a2-01-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a2-01-e09", audioText: "We met them at the station.",
        options: ["We met them at the station.", "We meet them at the station.", "We met him at the station.", "They met us at the station."],
        answer: "We met them at the station.",
        explain: "We met them at the station — «Мы встретили их на вокзале». Meet → met.",
        audioText: "We met them at the station."
      },
      {
        id: "a2-01-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Ты спрашиваешь друга о завершённой поездке, которая состоялась вчера. Выбери правильный вопрос.",
        options: ["Where did you go yesterday?", "Where have you gone yesterday?", "Where do you go yesterday?", "Where were you go yesterday?"],
        answer: "Where did you go yesterday?",
        hint: "Yesterday указывает на завершённое прошлое. Вопрос строится через did.",
        explain: "Past Simple используется с завершённым временем в прошлом. После did основной глагол используется в базовой форме."
      },
      {
        id: "a2-01-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Вчера они купили новый телефон и встретили друзей.",
        answer: "They bought a new phone and met their friends yesterday.",
        accept: ["They bought a new phone and met some friends yesterday."],
        hint: "Yesterday указывает на завершённое прошлое. Buy → bought, meet → met.",
        explain: "Past Simple используется для завершённых действий в прошлом. Bought и met — неправильные формы глаголов buy и meet."
      }
    
    ]
  },
  {
    id: "a2-02", level: "a2", module: "a2-m1",
    title: "Past Continuous: действие шло",
    subtitle: "Was/were + ing и прерванные действия",
    goal: "Могу описать действие, которое происходило в определённый момент в прошлом.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Past Continuous показывает процесс в прошлом: «Я спал, когда зазвонил телефон». Важно не завершение, а то, что действие шло какое-то время."
      },
      {
        title: "Как устроено",
        text: "Was для I, he, she, it. Were для you, we, they. Смысловой глагол получает -ing.",
        formula: "was / were + глагол-ing",
        bullets: [
          "I was reading at eight.",
          "They were playing football.",
          "Отрицание: She wasn't sleeping.",
          "Вопрос: What were you doing?"
        ]
      },
      {
        title: "While и when",
        text: "While обычно вводит длительное действие, when — короткое, которое его прервало.",
        bullets: [
          "While I was cooking, she was reading.",
          "I was walking home when it started to rain.",
          "Два длительных действия: while + Past Continuous в обеих частях."
        ]
      }
    ],
    examples: [
      { en: "I was sleeping when the phone rang.", ru: "Я спал, когда зазвонил телефон.", note: "Длительное + короткое." },
      { en: "They were playing football at five.", ru: "В пять они играли в футбол.", note: "They → were." },
      { en: "While we were walking, it started to rain.", ru: "Пока мы гуляли, начался дождь.", note: "While + процесс." }
    ],
    mistakes: [
      { wrong: "They was watching TV.", right: "They were watching TV.", why: "С they используется were." },
      { wrong: "I was cook dinner.", right: "I was cooking dinner.", why: "После was нужен глагол с -ing." },
      { wrong: "While I cooked, she read.", right: "While I was cooking, she was reading.", why: "Для двух процессов в прошлом нужен Past Continuous." }
    ],
    vocab: ["while", "when", "suddenly", "rain", "sleep"],
    exercises: [
      {
        id: "a2-02-e01", type: "choice", skill: "grammar",
        prompt: "At 8 p.m. I ___ dinner.", options: ["cooked", "was cooking", "am cooking", "cook"], answer: "was cooking",
        hint: "Действие шло в конкретный момент в прошлом.",
        explain: "At 8 p.m. → процесс в прошлом. I was cooking.",
        audioText: "At 8 p.m. I was cooking dinner."
      },
      {
        id: "a2-02-e02", type: "choice", skill: "grammar",
        prompt: "They ___ football when it started to rain.", options: ["played", "were playing", "are playing", "play"], answer: "were playing",
        hint: "They → were; процесс был прерван.",
        explain: "They were playing football when it started to rain.",
        audioText: "They were playing football when it started to rain."
      },
      {
        id: "a2-02-e03", type: "gap", skill: "grammar",
        prompt: "She ___ (read) when I called.", answer: "was reading",
        hint: "She → was; read + ing.",
        explain: "She was reading when I called. Процесс + короткое действие.",
        audioText: "She was reading when I called."
      },
      {
        id: "a2-02-e04", type: "gap", skill: "grammar",
        prompt: "While we ___ (walk) home, we saw a fox.", answer: "were walking",
        hint: "We → were; walk + ing.",
        explain: "While we were walking home, we saw a fox.",
        audioText: "While we were walking home, we saw a fox."
      },
      {
        id: "a2-02-e05", type: "translate", skill: "grammar",
        prompt: "Я спал, когда зазвонил телефон.", answer: "I was sleeping when the phone rang.",
        hint: "I was + sleeping; ring → rang.",
        explain: "I was sleeping when the phone rang. Sleeping — процесс, rang — короткое действие.",
        audioText: "I was sleeping when the phone rang."
      },
      {
        id: "a2-02-e06", type: "translate", skill: "grammar",
        prompt: "Мы гуляли в парке весь вечер.", answer: "We were walking in the park all evening.",
        hint: "We were + walking.",
        explain: "We were walking in the park all evening. All evening показывает длительность.",
        audioText: "We were walking in the park all evening."
      },
      {
        id: "a2-02-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Он работал, когда она пришла».",
        words: ["He", "was", "working", "when", "she", "arrived"], answer: "He was working when she arrived.",
        hint: "Was + working; arrive → arrived.",
        explain: "He was working when she arrived. Работа — процесс, приход — короткое действие.",
        audioText: "He was working when she arrived."
      },
      {
        id: "a2-02-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "They was watching TV.", answer: "They were watching TV.",
        explain: "They → were, а не was.",
        audioText: "They were watching TV."
      },
      {
        id: "a2-02-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a2-02-e09", audioText: "I was waiting for the bus.",
        options: ["I was waiting for the bus.", "I waited for the bus.", "I am waiting for the bus.", "I was waiting for the train."],
        answer: "I was waiting for the bus.",
        explain: "I was waiting for the bus — «Я ждал автобус». Процесс в прошлом.",
        audioText: "I was waiting for the bus."
      },
      {
        id: "a2-02-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "The phone rang while I ___ dinner. Выбери форму, которая показывает, что действие уже происходило.",
        options: ["was cooking", "cooked", "have cooked", "am cooking"],
        answer: "was cooking",
        hint: "Одно действие уже продолжалось, когда произошло другое.",
        explain: "Past Continuous описывает действие в процессе в определённый момент прошлого. Past Simple используется для события, которое его прервало."
      },
      {
        id: "a2-02-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Когда я вошёл в комнату, мои родители смотрели телевизор.",
        answer: "When I entered the room, my parents were watching TV.",
        accept: ["When I came into the room, my parents were watching TV."],
        hint: "Действие уже происходило в момент другого события: was/were + V-ing.",
        explain: "Past Continuous описывает действие, которое уже продолжалось в прошлом, когда произошло другое событие. Entered — Past Simple, were watching — Past Continuous."
      }
    
    ]
  }
]);
