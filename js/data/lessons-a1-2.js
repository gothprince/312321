/* Уровень A1 — модуль 2 */
VERSTA_ADD_LESSONS([
  {
    id: "a1-04", level: "a1", module: "a1-m2",
    title: "Вопросы и отрицания",
    subtitle: "Do, does и порядок слов",
    goal: "Могу задать вопрос и сказать, что чего-то не делаю.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Чтобы спросить или возразить, Present Simple нужен помощник do или does. Сам смысловой глагол при этом остаётся в базовой форме."
      },
      {
        title: "Как устроено",
        text: "Do — для I, you, we, they. Does — для he, she, it.",
        formula: "Do you work? · Does she work? · I don't work. · She doesn't work.",
        bullets: [
          "Вопрос: Do/Does + подлежащее + глагол. Do you speak English?",
          "Отрицание: don't/doesn't + глагол. He doesn't like coffee.",
          "С does смысловой глагол без -s: Does she like…? — не likes.",
          "Короткий ответ: Yes, I do. / No, she doesn't."
        ]
      },
      {
        title: "Вопросительные слова",
        text: "Вопросительное слово ставится перед do/does.",
        bullets: [
          "Where do you live? — Где ты живёшь?",
          "What does he do? — Чем он занимается?",
          "Why don't they come? — Почему они не приходят?"
        ]
      },
      {
        title: "Слова частотности",
        text: "Наречия always, usually, never, sometimes и early показывают, как часто происходит действие. Они ставятся перед смысловым глаголом, но после to be.",
        bullets: [
          "I always drink tea in the morning.",
          "Do you usually get up early?",
          "She never works on Sundays.",
          "I sometimes walk to work.",
          "He is always late. — после is."
        ]
      }
    ],
    examples: [
      { en: "Do you speak English?", ru: "Ты говоришь по-английски?", note: "You → do." },
      { en: "She doesn't work on Sundays.", ru: "Она не работает по воскресеньям.", note: "She → doesn't." },
      { en: "Where do they live?", ru: "Где они живут?", note: "Where + do + they." }
    ],
    mistakes: [
      { wrong: "Does she likes music?", right: "Does she like music?", why: "После does глагол ставится без -s." },
      { wrong: "I don't works here.", right: "I don't work here.", why: "После don't нужна базовая форма." },
      { wrong: "You speak English?", right: "Do you speak English?", why: "В вопросе нужен вспомогательный do." }
    ],
    vocab: ["always", "usually", "never", "sometimes", "early"],
    exercises: [
      {
        id: "a1-04-e01", type: "choice", skill: "grammar",
        prompt: "___ you like tea?", options: ["Do", "Does", "Are", "Is"], answer: "Do",
        hint: "You — множественное по форме, помощник do.",
        explain: "Do you like tea? С you используется do.",
        audioText: "Do you like tea?"
      },
      {
        id: "a1-04-e02", type: "choice", skill: "grammar",
        prompt: "Where ___ she live?", options: ["do", "does", "is", "are"], answer: "does",
        hint: "She — третье лицо единственного числа.",
        explain: "Where does she live? С she — does, глагол live без -s.",
        audioText: "Where does she live?"
      },
      {
        id: "a1-04-e03", type: "gap", skill: "grammar",
        prompt: "He ___ not speak French.", answer: "does",
        hint: "Отрицание для he: does not.",
        explain: "He does not speak French. Сокращение — doesn't.",
        audioText: "He does not speak French."
      },
      {
        id: "a1-04-e04", type: "gap", skill: "grammar",
        prompt: "___ they work here?", answer: "Do",
        hint: "They → do.",
        explain: "Do they work here? Вопрос начинается с do.",
        audioText: "Do they work here?"
      },
      {
        id: "a1-04-e05", type: "translate", skill: "grammar",
        prompt: "Ты говоришь по-английски?", answer: "Do you speak English?",
        hint: "Do + you + speak.",
        explain: "Do you speak English? Speak — без окончания, потому что вопрос.",
        audioText: "Do you speak English?"
      },
      {
        id: "a1-04-e06", type: "translate", skill: "grammar",
        prompt: "Он не работает в субботу.", answer: "He does not work on Saturday.", accept: ["He doesn't work on Saturday."],
        hint: "does not + work. В субботу — on Saturday.",
        explain: "He does not work on Saturday. После does not — базовая форма work.",
        audioText: "He does not work on Saturday."
      },
      {
        id: "a1-04-e07", type: "build", skill: "grammar",
        prompt: "Соберите вопрос: «Что ты делаешь по выходным?»",
        words: ["What", "do", "you", "do", "on", "weekends"], answer: "What do you do on weekends?",
        hint: "Здесь два do: первое помогает задать вопрос, второе — смысловой глагол.",
        explain: "What do you do on weekends? Первое do — вспомогательное, второе — «делать».",
        audioText: "What do you do on weekends?"
      },
      {
        id: "a1-04-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "Does she likes music?", answer: "Does she like music?",
        explain: "После does глагол теряет -s: Does she like music?",
        audioText: "Does she like music?"
      },
      {
        id: "a1-04-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-04-e09", audioText: "Do you live near here?",
        options: ["Do you live near here?", "Do you work near here?", "Does he live near here?", "Are you near here?"],
        answer: "Do you live near here?",
        explain: "Do you live near here? — «Ты живёшь недалеко отсюда?»",
        audioText: "Do you live near here?"
      },
      {
        id: "a1-04-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Ты хочешь спросить о привычке, а не о том, что происходит прямо сейчас. Какой вопрос подходит?",
        options: ["Does your brother play tennis every Saturday?", "Is your brother playing tennis every Saturday?", "Do your brother play tennis every Saturday?", "Does your brother plays tennis every Saturday?"],
        answer: "Does your brother play tennis every Saturday?",
        hint: "Для регулярных действий в Present Simple используется do/does.",
        explain: "Does your brother play...? — вопрос о регулярном действии. После does основной глагол остаётся в базовой форме."
      },
      {
        id: "a1-04-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Она не любит кофе. Ты любишь чай?",
        answer: "She doesn't like coffee. Do you like tea?",
        accept: ["She does not like coffee. Do you like tea?"],
        hint: "Отрицание с she: doesn't + базовая форма. Вопрос с you: do + подлежащее + базовая форма.",
        explain: "В Present Simple для he, she, it используется doesn't, а в вопросе с you — do. После вспомогательных глаголов основной глагол остаётся в базовой форме."
      }
    
    ]
  },
  {
    id: "a1-05", level: "a1", module: "a1-m2",
    title: "There is / There are",
    subtitle: "Что находится в комнате",
    goal: "Могу сказать, что где находится, и описать комнату.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Конструкция there is / there are сообщает, что что-то существует или находится в определённом месте. По-русски мы часто говорим «На столе есть книга» или просто «На столе книга»."
      },
      {
        title: "Как устроено",
        text: "Форма зависит от того, что находится: один предмет или несколько.",
        formula: "There is + единственное число · There are + множественное число",
        bullets: [
          "There is a book on the table.",
          "There are two chairs in the kitchen.",
          "Отрицание: There isn't a window. / There aren't any chairs.",
          "Вопрос: Is there a…? Are there any…?"
        ]
      },
      {
        title: "Предлоги места",
        text: "Предлог показывает положение предмета.",
        bullets: [
          "in — внутри: in the box, in the room.",
          "on — на поверхности: on the table, on the wall.",
          "under — под: under the bed.",
          "between — между двумя предметами: between the shop and the café.",
          "near — рядом: near the window."
        ]
      }
    ],
    examples: [
      { en: "There is a lamp on the table.", ru: "На столе есть лампа.", note: "Один предмет → is." },
      { en: "There are two windows in the room.", ru: "В комнате два окна.", note: "Несколько → are." },
      { en: "The cat is under the chair.", ru: "Кошка под стулом.", note: "Предлог места." }
    ],
    mistakes: [
      { wrong: "There are a cat under the table.", right: "There is a cat under the table.", why: "A cat — единственное число, нужен is." },
      { wrong: "There is two chairs.", right: "There are two chairs.", why: "Two chairs — множественное число, нужен are." },
      { wrong: "The book is in the table.", right: "The book is on the table.", why: "На поверхности — on, внутри — in." }
    ],
    vocab: ["kitchen", "table", "window", "under", "between"],
    exercises: [
      {
        id: "a1-05-e01", type: "choice", skill: "grammar",
        prompt: "There ___ a book on the table.", options: ["is", "are", "be", "have"], answer: "is",
        hint: "A book — один предмет.",
        explain: "There is a book. Единственное число → is.",
        audioText: "There is a book on the table."
      },
      {
        id: "a1-05-e02", type: "choice", skill: "grammar",
        prompt: "There ___ two chairs in the kitchen.", options: ["is", "are", "be", "has"], answer: "are",
        hint: "Two chairs — несколько предметов.",
        explain: "There are two chairs. Множественное число → are.",
        audioText: "There are two chairs in the kitchen."
      },
      {
        id: "a1-05-e03", type: "gap", skill: "grammar",
        prompt: "There ___ not any milk in the fridge.", answer: "is",
        hint: "Milk — неисчисляемое, единственное число.",
        explain: "There is not any milk. Milk не считают поштучно, поэтому is.",
        audioText: "There is not any milk in the fridge."
      },
      {
        id: "a1-05-e04", type: "gap", skill: "grammar",
        prompt: "The cat is ___ the sofa. (на)", answer: "on",
        hint: "На поверхности — on.",
        explain: "The cat is on the sofa. On — на поверхности.",
        audioText: "The cat is on the sofa."
      },
      {
        id: "a1-05-e05", type: "translate", skill: "grammar",
        prompt: "На столе есть две чашки.", answer: "There are two cups on the table.",
        hint: "Начните с There are, потому что чашек две.",
        explain: "There are two cups on the table. Two cups → are.",
        audioText: "There are two cups on the table."
      },
      {
        id: "a1-05-e06", type: "translate", skill: "grammar",
        prompt: "В комнате нет окна.", answer: "There is no window in the room.", accept: ["There isn't a window in the room."],
        hint: "There is no + существительное.",
        explain: "There is no window in the room. Можно сказать и There isn't a window…",
        audioText: "There is no window in the room."
      },
      {
        id: "a1-05-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Между окнами есть лампа».",
        words: ["There", "is", "a", "lamp", "between", "the", "windows"], answer: "There is a lamp between the windows.",
        hint: "Between ставится перед двумя предметами.",
        explain: "There is a lamp between the windows. Between the windows — между окнами.",
        audioText: "There is a lamp between the windows."
      },
      {
        id: "a1-05-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "There are a cat under the table.", answer: "There is a cat under the table.",
        explain: "A cat — единственное число, поэтому there is.",
        audioText: "There is a cat under the table."
      },
      {
        id: "a1-05-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-05-e09", audioText: "The keys are in the drawer.",
        options: ["The keys are in the drawer.", "The keys are on the drawer.", "The key is in the drawer.", "The keys are under the drawer."],
        answer: "The keys are in the drawer.",
        explain: "The keys are in the drawer — «Ключи в ящике». In — внутри.",
        audioText: "The keys are in the drawer."
      },
      {
        id: "a1-05-e10",
        type: "gap",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Друг спрашивает, какая мебель есть в комнате. There ___ two chairs next to the window.",
        answer: "are",
        hint: "Two chairs — несколько предметов.",
        explain: "There are используется, когда мы сообщаем о наличии нескольких предметов в определённом месте."
      },
      {
        id: "a1-05-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "В моей комнате есть кровать и два стула.",
        answer: "There is a bed and there are two chairs in my room.",
        accept: ["There is one bed and there are two chairs in my room."],
        hint: "Для одного предмета используй there is, для нескольких — there are.",
        explain: "There is указывает на один предмет, there are — на несколько предметов. Конструкция используется для описания того, что находится в определённом месте."
      }
    
    ]
  },
  {
    id: "a1-06", level: "a1", module: "a1-m2",
    title: "Can / can't: что я умею",
    subtitle: "Умения и просьбы",
    goal: "Могу сказать, что умею и не умею, и попросить о помощи.",
    minutes: 8,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Can выражает умение, возможность или разрешение. Это один из самых полезных глаголов на старте: I can swim, Can you help me?"
      },
      {
        title: "Как устроено",
        text: "После can всегда стоит базовая форма глагола. Окончание -s не добавляется, to тоже не нужно.",
        formula: "can + глагол · can't + глагол",
        bullets: [
          "I can swim. She can cook.",
          "He can't drive. Сокращение can't = cannot.",
          "Вопрос: Can you…? — Yes, I can. / No, I can't.",
          "Неправильно: She can swims. / He can to swim."
        ]
      },
      {
        title: "Не только умение",
        text: "Can также используют для просьб и разрешения.",
        bullets: [
          "Can you open the window, please? — просьба.",
          "Can I come in? — разрешение.",
          "Could you…? — более вежливая просьба."
        ]
      }
    ],
    examples: [
      { en: "I can swim.", ru: "Я умею плавать.", note: "Can + базовая форма." },
      { en: "She can't drive a car.", ru: "Она не умеет водить машину.", note: "Can't — отрицание." },
      { en: "Can you help me?", ru: "Ты можешь мне помочь?", note: "Вопрос начинается с can." }
    ],
    mistakes: [
      { wrong: "She can speaks English.", right: "She can speak English.", why: "После can глагол без -s." },
      { wrong: "He can to cook.", right: "He can cook.", why: "После can не нужен to." },
      { wrong: "I can't to swim.", right: "I can't swim.", why: "После can't — сразу глагол." }
    ],
    vocab: ["swim", "cook", "drive", "speak", "help"],
    exercises: [
      {
        id: "a1-06-e01", type: "choice", skill: "grammar",
        prompt: "She ___ swim very well.", options: ["can", "cans", "can to", "is can"], answer: "can",
        hint: "Can не меняется по лицам.",
        explain: "She can swim. Can одинаков для всех подлежащих.",
        audioText: "She can swim very well."
      },
      {
        id: "a1-06-e02", type: "choice", skill: "grammar",
        prompt: "I ___ drive a car. (не умею)", options: ["can", "can't", "mustn't", "don't"], answer: "can't",
        hint: "Отрицание от can.",
        explain: "I can't drive a car. Can't = cannot.",
        audioText: "I can't drive a car."
      },
      {
        id: "a1-06-e03", type: "gap", skill: "grammar",
        prompt: "___ you help me, please?", answer: "Can",
        hint: "Вежливая просьба начинается с Can.",
        explain: "Can you help me, please? Вопрос начинается с can.",
        audioText: "Can you help me, please?"
      },
      {
        id: "a1-06-e04", type: "gap", skill: "grammar",
        prompt: "He can ___ (cook) pasta.", answer: "cook",
        hint: "После can — базовая форма.",
        explain: "He can cook pasta. Никакого -s после can.",
        audioText: "He can cook pasta."
      },
      {
        id: "a1-06-e05", type: "translate", skill: "grammar",
        prompt: "Я не умею играть на гитаре.", answer: "I can't play the guitar.", accept: ["I cannot play the guitar."],
        hint: "Can't + play. Играть на инструменте — play the guitar.",
        explain: "I can't play the guitar. Перед музыкальным инструментом ставится the.",
        audioText: "I can't play the guitar."
      },
      {
        id: "a1-06-e06", type: "translate", skill: "grammar",
        prompt: "Ты можешь открыть окно?", answer: "Can you open the window?",
        hint: "Can + you + open.",
        explain: "Can you open the window? Вопрос-просьба.",
        audioText: "Can you open the window?"
      },
      {
        id: "a1-06-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Моя сестра умеет говорить на трёх языках».",
        words: ["My", "sister", "can", "speak", "three", "languages"], answer: "My sister can speak three languages.",
        hint: "Can стоит перед смысловым глаголом.",
        explain: "My sister can speak three languages. Speak без -s.",
        audioText: "My sister can speak three languages."
      },
      {
        id: "a1-06-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "She can speaks English.", answer: "She can speak English.",
        explain: "После can глагол всегда в базовой форме: speak.",
        audioText: "She can speak English."
      },
      {
        id: "a1-06-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-06-e09", audioText: "Can you repeat that, please?",
        options: ["Can you repeat that, please?", "Can you read that, please?", "Could you repeat that, please?", "Can he repeat that, please?"],
        answer: "Can you repeat that, please?",
        explain: "Can you repeat that, please? — «Можешь повторить, пожалуйста?»",
        audioText: "Can you repeat that, please?"
      },
      {
  id: "a1-06-e10", type: "choice", skill: "grammar", check: true,
  assesses: ["meaning"],
  prompt: "Ты просишь разрешения открыть окно. Какой вопрос подходит?",
  options: ["Can I open the window?", "Do I open the window?", "Am I open the window?", "Is I open the window?"],
  answer: "Can I open the window?",
  hint: "Разрешение и просьбы выражает can.",
  explain: "Can I open the window? — «Можно я открою окно?» Can используется для просьбы и разрешения.",
  audioText: "Can I open the window?"
      },
      {
        id: "a1-06-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Я умею плавать, но не умею играть на гитаре.",
        answer: "I can swim, but I can't play the guitar.",
        accept: ["I can swim, but I cannot play the guitar."],
        hint: "Can и can't используются с базовой формой глагола.",
        explain: "Can обозначает умение, а can't — его отсутствие. После обоих вариантов используется глагол без to."
      }
    
    ]
  }
]);
