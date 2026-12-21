/* Уровень B2 */
VERSTA_ADD_LESSONS([
  {
    id: "b2-01", level: "b2", module: "b2-m1",
    title: "Reported Speech",
    subtitle: "Передаём чужие слова точно",
    goal: "Могу передать слова другого человека: about past, вопросы и просьбы.",
    minutes: 10,
    theory: [
      {
        title: "Say или say to",
        text: "Say — сказать что-то; tell — сказать кому-то. После say не нужен объект, после tell нужен.",
        bullets: [
          "She said that she was tired.",
          "She told me that she was tired.",
          "He said to me… — можно, но to me = me после tell."
        ]
      },
      {
        title: "Сдвиг времён",
        text: "Если глагол вводящий в прошедшем, время в прямой речи сдвигается на шаг назад.",
        bullets: [
          "«I am tired» → She said she was tired.",
          "«I have finished» → He said he had finished.",
          "«We will come» → They said they would come."
        ]
      },
      {
        title: "Вопросы и просьбы",
        text: "Общий вопрос: whether/if + прямой порядок слов. Просьбы: ask + to + глагол.",
        bullets: [
          "«Are you free?» → I asked whether she was free.",
          "He asked me to help him."
        ]
      }
    ],
    examples: [
      { en: "She said that she was tired.", ru: "Она сказала, что устала.", note: "am → was." },
      { en: "He told me he had already finished the report.", ru: "Он сказал мне, что уже закончил отчёт.", note: "have finished → had finished." },
      { en: "I asked her whether she would come.", ru: "Я спросил, придёт ли она.", note: "Прямой порядок слов: whether she would come." }
    ],
    mistakes: [
      { wrong: "He said me that he was busy.", right: "He told me that he was busy.", why: "С after say нельзя использовать me без to; естественнее tell + me." },
      { wrong: "She said she is tired.", right: "She said she was tired.", why: "Вводящий глагол said — прошедшее, поэтому is → was." },
      { wrong: "I asked him where was he going.", right: "I asked him where he was going.", why: "В косвенном вопросе прямой порядок слов." }
    ],
      vocab: ["claim", "admit", "deny", "mention", "memory", "repeat", "recall", "rule", "practice"],
    exercises: [
      { id: "b2-01-e01", type: "choice", skill: "grammar", prompt: "She said that she ___ tired.", options: ["is", "was", "has been", "will be"], answer: "was", hint: "Вводящий глагол в прошедшем → сдвиг времени.", explain: "She said she was tired. Прямая речь «I am tired» → was." },
      { id: "b2-01-e02", type: "choice", skill: "grammar", prompt: "He told me that he ___ the report.", options: ["finishes", "finished", "had finished", "would finish"], answer: "had finished", hint: "«I have finished» → had finished.", explain: "Present Perfect в прямой речи → Past Perfect в косвенной." },
      { id: "b2-01-e03", type: "gap", skill: "grammar", prompt: "They said they ___ (come) the next day.", answer: "would come", hint: "will → would.", explain: "They said they would come the next day." },
      { id: "b2-01-e04", type: "gap", skill: "grammar", prompt: "I asked her whether she ___ (be) free.", answer: "was", hint: "Прямой порядок слов после whether.", explain: "I asked her whether she was free." },
      { id: "b2-01-e05", type: "translate", skill: "grammar", prompt: "Она сказала, что устала.", answer: "She said she was tired.", accept: ["She said that she was tired."], hint: "say → said; am/is → was.", explain: "She said (that) she was tired." },
      { id: "b2-01-e06", type: "build", skill: "grammar", prompt: "Соберите предложение: «Он сказал, что уже закончил отчёт».", words: ["He", "said", "that", "he", "had", "finished", "the", "report"], answer: "He said that he had finished the report.", hint: "I have finished → had finished.", explain: "He said that he had finished the report." },
      { id: "b2-01-e07", type: "fix", skill: "grammar", prompt: "He said me that he was busy.", answer: "He told me that he was busy.", accept: ["He said to me that he was busy."], hint: "say + to, tell + me.", explain: "После tell нужен объект: He told me…" },
      { id: "b2-01-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "She asked me ___ I had finished.", options: ["if", "that", "where", "why"], answer: "if", hint: "Общий вопрос → if/whether.", explain: "She asked me if I had finished." },
      { id: "b2-01-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "He asked me ___ (help) him with the project.", answer: "to help", hint: "Просьба: ask + to + глагол.", explain: "He asked me to help him with the project." },
      {
        id: "b2-01-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Она спросила меня: «Где ты купил эту книгу?» Передай вопрос косвенно, используя сдвиг времени.",
        answer: "She asked me where I had bought that book.",
        hint: "Косвенный вопрос: подлежащее перед сказуемым. Past Simple сдвигается в Past Perfect.",
        explain: "В косвенном вопросе используется прямой порядок слов. При сдвиге времён bought превращается в had bought."
      }
    ]
  },
  {
    id: "b2-02", level: "b2", module: "b2-m1",
    title: "Second and Third Conditionals",
    subtitle: "Нереальное настоящее и прошлое",
    goal: "Могу говорить о нереальных ситуациях и сожалеть о прошлом.",
    minutes: 10,
    theory: [
      {
        title: "Second conditional",
        text: "Условие нереальное, но возможное в голове: if + Past Simple, would + глагол.",
        bullets: [
          "If I had more time, I would learn French.",
          "Описываем воображаемое настоящее/будущее."
        ]
      },
      {
        title: "Third conditional",
        text: "Сожаление о прошлом: if + had + V3, would have + V3.",
        bullets: [
          "If she had left earlier, she wouldn't have missed the train.",
          "В прошлом было наоборот."
        ]
      },
      {
        title: "Mixed и другие",
        text: "Можно смешивать части: if + had + V3, would + глагол — прошлое условие, настоящее следствие.",
        bullets: [
          "If I had studied more, I would be ready now."
        ]
      }
    ],
    examples: [
      { en: "If I won the lottery, I would travel around the world.", ru: "Если бы я выиграл в лотерею, я бы путешествовал по миру.", note: "Second conditional." },
      { en: "If she had left earlier, she wouldn't have missed the train.", ru: "Если бы она вышла раньше, она бы не опоздала на поезд.", note: "Third conditional." },
      { en: "If I had studied more, I would be ready now.", ru: "Если бы я больше занимался, сейчас был бы готов.", note: "Mixed conditional." }
    ],
    mistakes: [
      { wrong: "If I would have time, I would help you.", right: "If I had time, I would help you.", why: "В if-части второго типа не ставим would." },
      { wrong: "If she left earlier, she wouldn't have missed the train.", right: "If she had left earlier, she wouldn't have missed the train.", why: "Для прошлого нужен had + V3." },
      { wrong: "If he had known, he would came.", right: "If he had known, he would have come.", why: "Would + have + V3: would have come." }
    ],
    vocab: ["provided", "regret", "warn", "suppose"],
    exercises: [
      { id: "b2-02-e01", type: "choice", skill: "grammar", prompt: "If I ___ more time, I would learn French.", options: ["have", "had", "would have", "will have"], answer: "had", hint: "Second conditional: if + Past Simple.", explain: "If I had more time, I would learn French." },
      { id: "b2-02-e02", type: "choice", skill: "grammar", prompt: "If she ___ earlier, she wouldn't have missed the train.", options: ["left", "had left", "would leave", "has left"], answer: "had left", hint: "Прошлая ситуация → Third conditional.", explain: "If she had left earlier…" },
      { id: "b2-02-e03", type: "gap", skill: "grammar", prompt: "If I ___ (know), I would have told you.", answer: "had known", hint: "know → known; нужен had.", explain: "If I had known, I would have told you." },
      { id: "b2-02-e04", type: "gap", skill: "grammar", prompt: "If I were you, I ___ (accept) the offer.", answer: "would accept", hint: "would + глагол.", explain: "If I were you, I would accept the offer." },
      { id: "b2-02-e05", type: "translate", skill: "grammar", prompt: "Если бы у меня было больше времени, я бы научился играть на гитаре.", answer: "If I had more time, I would learn to play the guitar.", hint: "Second conditional.", explain: "If I had more time, I would learn to play the guitar." },
      { id: "b2-02-e06", type: "build", skill: "grammar", prompt: "Соберите предложение: «Если бы он знал, он бы пришёл».", words: ["If", "he", "had", "known", "he", "would", "have", "come"], answer: "If he had known, he would have come.", hint: "know → known; would have come.", explain: "If he had known, he would have come." },
      { id: "b2-02-e07", type: "fix", skill: "grammar", prompt: "If I had known, I would came.", answer: "If I had known, I would have come.", hint: "Нужен would have + V3.", explain: "I would have come." },
      { id: "b2-02-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "If I were rich, I ___ a house by the sea.", options: ["buy", "bought", "would buy", "will buy"], answer: "would buy", hint: "Second conditional → would buy.", explain: "If I were rich, I would buy a house by the sea." },
      {
        id: "b2-02-e09",
        type: "gap",
        skill: "grammar",
        check: true,
        assesses: ["form"],
        prompt: "If she ___ (study) harder, she would have passed the exam.",
        answer: "had studied",
        hint: "Third Conditional: if + had + третья форма глагола.",
        explain: "Third Conditional описывает нереальное условие в прошлом. Study превращается в had studied."
      },
      {
        id: "b2-02-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Если бы мы проверили адрес, мы бы не заблудились.",
        answer: "If we had checked the address, we wouldn't have got lost.",
        accept: ["If we had checked the address, we would not have got lost.", "If we had checked the address, we wouldn't have gotten lost.", "If we had checked the address, we would not have gotten lost."],
        hint: "Условие и результат относятся к завершённому прошлому.",
        explain: "Third Conditional: if + Past Perfect, would have + V3. Используется для описания нереальной ситуации в прошлом."
      }
    ]
  },
  {
    id: "b2-03", level: "b2", module: "b2-m2",
    title: "Relative Clauses",
    subtitle: "Уточняем, о ком и о чём говорим",
    goal: "Могу добавлять уточнение с who, which, that, whose, where.",
    minutes: 10,
    theory: [
      {
        title: "Кто что",
        text: "Who — люди, which — вещи, that — и люди, и вещи. Where — место, whose — чей.",
        bullets: [
          "The person who helped me was a stranger.",
          "The book which I bought is great.",
          "The city where I grew up is small.",
          "The man whose car broke down called for help."
        ]
      },
      {
        title: "Обязательное и дополнительное",
        text: "Если придаточное важно для смысла, запятые не нужны. Если мы просто добавляем информацию, ставим запятые.",
        bullets: [
          "My brother who lives in London is a doctor. — важно, какой брат.",
          "My brother, who lives in London, is a doctor. — у меня один брат, London — дополнение."
        ]
      },
      {
        title: "Пропуск who/which",
        text: "В объектной функции who/which/that можно опустить, где нельзя.",
        bullets: [
          "The film I watched was boring. — можно без that.",
          "The person who helped me… — who нельзя убрать: он подлежащее."
        ]
      }
    ],
    examples: [
      { en: "The book which I bought is great.", ru: "Книга, которую я купил, замечательная.", note: "Which — вещь." },
      { en: "The person who helped me was a stranger.", ru: "Человек, который мне помог, был незнакомцем.", note: "Who нельзя убрать." },
      { en: "The city where I grew up is small.", ru: "Город, где я вырос, маленький.", note: "Where — место." }
    ],
    mistakes: [
      { wrong: "The man which car broke down…", right: "The man whose car broke down…", why: "Whose — чей." },
      { wrong: "The friend I met her yesterday…", right: "The friend I met yesterday…", why: "Местоимение her дублирует относительное слово." },
      { wrong: "This is the house where my grandmother lived in it.", right: "This is the house where my grandmother lived.", why: "Где уже выражено словом where." }
    ],
    vocab: ["whose", "alternatively", "however", "relative", "where"],
    exercises: [
      { id: "b2-03-e01", type: "choice", skill: "grammar", prompt: "The person ___ helped me was a stranger.", options: ["which", "who", "whose", "where"], answer: "who", hint: "Человек → who.", explain: "The person who helped me…" },
      { id: "b2-03-e02", type: "choice", skill: "grammar", prompt: "The book ___ I bought is great.", options: ["who", "whose", "which", "where"], answer: "which", hint: "Вещь → which/that.", explain: "The book which I bought…" },
      { id: "b2-03-e03", type: "gap", skill: "grammar", prompt: "The man ___ car broke down called for help.", answer: "whose", hint: "Чей автомобиль → whose.", explain: "The man whose car broke down…" },
      { id: "b2-03-e04", type: "gap", skill: "grammar", prompt: "This is the city ___ I grew up.", answer: "where", hint: "Место → where.", explain: "This is the city where I grew up." },
      { id: "b2-03-e05", type: "translate", skill: "grammar", prompt: "Девушка, которая работает с нами, из Казани.", answer: "The girl who works with us is from Kazan.", accept: ["The girl that works with us is from Kazan."], hint: "Кто → who/that.", explain: "The girl who works with us is from Kazan." },
      { id: "b2-03-e06", type: "build", skill: "grammar", prompt: "Соберите предложение: «Книга, которую я купил, замечательная».", words: ["The", "book", "which", "I", "bought", "is", "great"], answer: "The book which I bought is great.", hint: "Which для вещи.", explain: "The book which I bought is great." },
      { id: "b2-03-e07", type: "fix", skill: "grammar", prompt: "The friend I met her yesterday is here.", answer: "The friend I met yesterday is here.", hint: "Лишнее her.", explain: "Относительное слово уже выполняет роль объекта." },
      { id: "b2-03-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "This is the house ___ my grandmother lived.", options: ["where", "who", "whose", "which"], answer: "where", hint: "Место → where.", explain: "This is the house where my grandmother lived." },
      { id: "b2-03-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "My brother, ___ lives in London, is a doctor.", answer: "who", hint: "Дополнительная информация о человеке → who.", explain: "My brother, who lives in London, is a doctor." },
      { id: "b2-03-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Это фильм, который я смотрел вчера.", answer: "This is the film which I watched yesterday.", accept: ["This is the film that I watched yesterday.", "This is the film I watched yesterday."], hint: "Which/that можно опустить.", explain: "This is the film (which/that) I watched yesterday." }
    ]
  },
  {
    id: "b2-04", level: "b2", module: "b2-m2",
    title: "Gerund or Infinitive",
    subtitle: "После глагола: -ing или to + глагол",
    goal: "Могу правильно выбирать форму после глаголов: suggest doing, decide to do.",
    minutes: 10,
    theory: [
      {
        title: "Только -ing",
        text: "После этих глаголов герундий: enjoy, avoid, mind, finish, suggest, recommend, deny.",
        bullets: [
          "I enjoy reading.",
          "She suggested going out.",
          "He avoids driving in the centre."
        ]
      },
      {
        title: "Только to + глагол",
        text: "После этих — инфинитив: decide, offer, plan, hope, manage, want, promise.",
        bullets: [
          "I decided to wait.",
          "He offered to help.",
          "She managed to finish on time."
        ]
      },
      {
        title: "Меняют смысл",
        text: "Редко один и тот же глагол меняет смысл.",
        bullets: [
          "I stopped to smoke. = остановился, чтобы покурить.",
          "I stopped smoking. = бросил курить."
        ]
      }
    ],
    examples: [
      { en: "She suggested going to the park.", ru: "Она предложила пойти в парк.", note: "Suggest + -ing." },
      { en: "I decided to wait for him.", ru: "Я решил подождать его.", note: "Decide + to." },
      { en: "I stopped smoking last year.", ru: "Я бросил курить в прошлом году.", note: "Stop + -ing — бросить привычку." }
    ],
    mistakes: [
      { wrong: "She suggested to go out.", right: "She suggested going out.", why: "Suggest + -ing." },
      { wrong: "I enjoy to read.", right: "I enjoy reading.", why: "Enjoy + -ing." },
      { wrong: "He avoided to answer.", right: "He avoided answering.", why: "Avoid + -ing." }
    ],
    vocab: ["suggest", "recommend", "avoid", "offer", "manage", "planner", "environment", "journey", "network", "citizen"],
    exercises: [
      { id: "b2-04-e01", type: "choice", skill: "grammar", prompt: "She suggested ___ to the park.", options: ["go", "going", "to go", "went"], answer: "going", hint: "Suggest + -ing.", explain: "She suggested going to the park." },
      { id: "b2-04-e02", type: "choice", skill: "grammar", prompt: "I decided ___ for him.", options: ["wait", "waiting", "to wait", "waited"], answer: "to wait", hint: "Decide + to.", explain: "I decided to wait for him." },
      { id: "b2-04-e03", type: "gap", skill: "grammar", prompt: "He avoided ___ (answer) my question.", answer: "answering", hint: "Avoid + -ing.", explain: "He avoided answering my question." },
      { id: "b2-04-e04", type: "gap", skill: "grammar", prompt: "She offered ___ (help) me.", answer: "to help", hint: "Offer + to.", explain: "She offered to help me." },
      { id: "b2-04-e05", type: "translate", skill: "grammar", prompt: "Я бросил курить в прошлом году.", answer: "I stopped smoking last year.", hint: "Stop + -ing = бросить привычку.", explain: "I stopped smoking last year." },
      { id: "b2-04-e06", type: "build", skill: "grammar", prompt: "Соберите предложение: «Она предложила пойти в парк».", words: ["She", "suggested", "going", "to", "the", "park"], answer: "She suggested going to the park.", hint: "Suggest + -ing.", explain: "She suggested going to the park." },
      { id: "b2-04-e07", type: "fix", skill: "grammar", prompt: "I enjoy to read in the evening.", answer: "I enjoy reading in the evening.", hint: "Enjoy + -ing.", explain: "Enjoy всегда с герундием." },
      {
        id: "b2-04-e08",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "After working for ten hours, she stopped ___ for the day.",
        options: ["working", "to work", "work", "worked"],
        answer: "working",
        hint: "Здесь stop означает прекратить действие, а не остановиться ради другого действия.",
        explain: "Stop doing означает прекратить действие. Stop to do означает остановиться, чтобы выполнить другое действие."
      },
      { id: "b2-04-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "I can't stand ___ (wait) in long queues.", answer: "waiting", hint: "Can't stand + -ing.", explain: "I can't stand waiting in long queues." },
      { id: "b2-04-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Я предложил подождать его.", answer: "I suggested waiting for him.", accept: ["I suggested waiting for him."], hint: "Suggest + -ing.", explain: "I suggested waiting for him." }
    ]
  },
  {
    id: "b2-05", level: "b2", module: "b2-m2",
    title: "Modals of Deduction",
    subtitle: "What must, might and can't mean",
    goal: "Могу предполагать: must be, might be, can't be — и о прошлом.",
    minutes: 10,
    theory: [
      {
        title: "Уверенность",
        text: "must — почти уверен; might/may — возможно; can't — почти уверен, что нет.",
        bullets: [
          "He must be tired. — я уверен.",
          "She might be at home. — возможно.",
          "They can't be serious. — не может быть."
        ]
      },
      {
        title: "О прошлом",
        text: "must have + V3, might have + V3, can't have + V3.",
        bullets: [
          "He must have left early.",
          "She might have forgotten.",
          "They can't have seen us."
        ]
      },
      {
        title: "Нюанс",
        text: "mustn't — запрет; здесь can't для отрицательной уверенности.",
        bullets: [
          "You mustn't smoke here. — запрещено.",
          "That can't be his car. — не может быть."
        ]
      }
    ],
    examples: [
      { en: "He must be tired after the trip.", ru: "Он, должно быть, устал после поездки.", note: "Must be — почти уверен." },
      { en: "She might have forgotten the meeting.", ru: "Возможно, она забыла о встрече.", note: "Might have + V3 — о прошлом." },
      { en: "They can't be serious.", ru: "Они не могут говорить это серьёзно.", note: "Can't be — уверен, что нет." }
    ],
    mistakes: [
      { wrong: "He must to be tired.", right: "He must be tired.", why: "После модального глагола — инфинитив без to." },
      { wrong: "She might forgot the meeting.", right: "She might have forgotten the meeting.", why: "О прошлом: might have + V3." },
      { wrong: "They can't to be serious.", right: "They can't be serious.", why: "Без to." }
    ],
    vocab: ["might", "doubt", "certainly", "deduce", "perhaps"],
    exercises: [
      { id: "b2-05-e01", type: "choice", skill: "grammar", prompt: "He looks exhausted. He ___ be tired.", options: ["must", "might", "can't", "has to"], answer: "must", hint: "Почти уверен → must.", explain: "He must be tired." },
      { id: "b2-05-e02", type: "choice", skill: "grammar", prompt: "She ___ have forgotten the meeting.", options: ["must", "might", "can't"], answer: "might", hint: "О прошлом: возможно → might have + V3.", explain: "She might have forgotten the meeting." },
      { id: "b2-05-e03", type: "gap", skill: "grammar", prompt: "They ___ (leave) early — the lights are off.", answer: "must have left", hint: "must have + V3.", explain: "They must have left early." },
      { id: "b2-05-e04", type: "gap", skill: "grammar", prompt: "That ___ (be) his car — it's a different model.", answer: "can't be", hint: "Уверен, что нет → can't be.", explain: "That can't be his car." },
      { id: "b2-05-e05", type: "translate", skill: "grammar", prompt: "Возможно, она забыла о встрече.", answer: "She might have forgotten the meeting.", hint: "might have + V3.", explain: "She might have forgotten the meeting." },
      { id: "b2-05-e06", type: "build", skill: "grammar", prompt: "Соберите предложение: «Он, должно быть, устал после поездки».", words: ["He", "must", "be", "tired", "after", "the", "trip"], answer: "He must be tired after the trip.", hint: "Must + be.", explain: "He must be tired after the trip." },
      { id: "b2-05-e07", type: "fix", skill: "grammar", prompt: "He must to be at work by nine.", answer: "He must be at work by nine.", hint: "Без to.", explain: "Модальный глагол + инфинитив без to." },
      { id: "b2-05-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "They can't ___ seen us — the room was dark.", options: ["have", "has", "be", "to"], answer: "have", hint: "can't have + V3.", explain: "They can't have seen us." },
      { id: "b2-05-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "She ___ (go) home already — her bag isn't here.", answer: "might have gone", accept: ["may have gone"], hint: "Возможно, о прошлом → might/may have + V3.", explain: "She might have gone home already." },
      {
        id: "b2-05-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Она, должно быть, оставила ключи дома.",
        answer: "She must have left her keys at home.",
        accept: ["She must have left the keys at home."],
        hint: "Уверенное предположение о прошлом: must have + V3.",
        explain: "Must have + третья форма глагола используется для уверенного вывода о событии, которое уже произошло."
      }
    ]
  }
]);