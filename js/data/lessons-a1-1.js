/* Уровень A1 — модуль 1 */
VERSTA_ADD_LESSONS([
  {
    id: "a1-01", level: "a1", module: "a1-m1",
    title: "To be: я, ты, он",
    subtitle: "Представляемся и говорим, кто мы",
    goal: "Могу представиться, сказать, кто я и откуда.",
    minutes: 8,
    theory: [
      {
        title: "Зачем это нужно",
        text: "В русском мы говорим «Я студент» без глагола. В английском между подлежащим и описанием нужен глагол-связка to be: I am a student. Без него предложение неполное."
      },
      {
        title: "Сначала местоимения",
        text: "Местоимения — это слова, которыми мы заменяем имена: вместо «Аня» — she, вместо «я» — I. Выучите их таблицу:",
        formula: "I — я · you — ты/вы · he — он · she — она · it — оно/это · we — мы · they — они",
        bullets: [
          "I — пишется с большой буквы всегда: I am Anna.",
          "You — это и «ты», и «вы» (одна форма).",
          "He — он (о человеке/мальчике), she — она (о человеке/девочке).",
          "It — оно, для предметов, животных и природы: It is cold.",
          "They — они: для людей и предметов."
        ]
      },
      {
        title: "Как устроено",
        text: "Форма to be зависит от местоимения. Запомните три группы:",
        formula: "I am · you / we / they are · he / she / it is",
        bullets: [
          "I am — я есть. Сокращение: I'm.",
          "You are, we are, they are. Сокращения: you're, we're, they're.",
          "He is, she is, it is. Сокращения: he's, she's, it's.",
          "It — для предметов, животных и погоды: It is cold."
        ]
      },
      {
        title: "Отрицание и вопрос",
        text: "Отрицание строится через not после am/is/are. В вопросе форма to be выходит на первое место.",
        bullets: [
          "She is not from London. / She isn't from London.",
          "They are not ready. / They aren't ready.",
          "Are you a student? — Yes, I am. / No, I'm not."
        ]
      }
    ],
    examples: [
      { en: "I am from Russia.", ru: "Я из России.", note: "С I — только am." },
      { en: "She is my sister.", ru: "Она моя сестра.", note: "She → is." },
      { en: "They are at school.", ru: "Они в школе.", note: "They → are." },
      { en: "Are you ready?", ru: "Ты готов?", note: "В вопросе are стоит перед you." }
    ],
    mistakes: [
      { wrong: "I is a student.", right: "I am a student.", why: "С I используется am, а не is." },
      { wrong: "He are my brother.", right: "He is my brother.", why: "He — единственное число, поэтому is." },
      { wrong: "She not is from London.", right: "She is not from London.", why: "not ставится после is, а не перед ним." }
    ],
    vocab: ["hello", "name", "friend", "student", "teacher", "i", "you", "he", "she", "it", "we", "they"],
    exercises: [
      {
        id: "a1-01-e00", type: "choice", skill: "vocabulary",
        prompt: "Как сказать «я» по-английски?", options: ["I", "you", "he"], answer: "I",
        hint: "Смотрите на таблицу местоимений: I — я.",
        explain: "I — «я». Всегда пишется с большой буквы.",
        audioText: "I"
      },
      {
        id: "a1-01-e00b", type: "choice", skill: "vocabulary",
        prompt: "Как сказать «она» по-английски?", options: ["he", "she", "it"], answer: "she",
        hint: "She — про девочку или женщину.",
        explain: "She — «она». He — «он», it — «оно».",
        audioText: "she"
      },
      {
        id: "a1-01-e01", type: "choice", skill: "grammar",
        prompt: "I ___ from Russia.", options: ["am", "is", "are", "be"], answer: "am",
        hint: "Посмотрите на местоимение I.",
        explain: "I + am. Сокращённая форма — I'm.",
        audioText: "I am from Russia."
      },
      {
        id: "a1-01-e02", type: "choice", skill: "grammar",
        prompt: "My sister ___ a student.", options: ["am", "is", "are", "be"], answer: "is",
        hint: "My sister можно заменить на she.",
        explain: "She → is. My sister — единственное число.",
        audioText: "My sister is a student."
      },
      {
        id: "a1-01-e03", type: "gap", skill: "grammar",
        prompt: "We ___ ready.", answer: "are", accept: ["'re"],
        hint: "We — это «мы».",
        explain: "We + are. Сокращение — we're.",
        audioText: "We are ready."
      },
      {
        id: "a1-01-e04", type: "gap", skill: "grammar",
        prompt: "It ___ cold today.", answer: "is",
        hint: "It — для погоды и предметов.",
        explain: "It + is. Сокращение — it's.",
        audioText: "It is cold today."
      },
      {
        id: "a1-01-e05", type: "translate", skill: "grammar",
        prompt: "Я учитель.", answer: "I am a teacher.", accept: ["I'm a teacher."],
        hint: "Начните с I am… Перед профессией нужен артикль.",
        explain: "I am a teacher. Артикль a обязателен перед названием профессии в единственном числе.",
        audioText: "I am a teacher."
      },
      {
        id: "a1-01-e06", type: "translate", skill: "grammar",
        prompt: "Она не из Лондона.", answer: "She is not from London.", accept: ["She isn't from London."],
        hint: "Отрицание: is not после she.",
        explain: "She is not from London. Можно сократить: She isn't from London.",
        audioText: "She is not from London."
      },
      {
        id: "a1-01-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Ты мой друг».",
        words: ["You", "are", "my", "friend"], answer: "You are my friend.",
        hint: "Английское предложение начинается с подлежащего.",
        explain: "You are my friend. Подлежащее → глагол → описание.",
        audioText: "You are my friend."
      },
      {
        id: "a1-01-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "He are my brother.", answer: "He is my brother.",
        explain: "He — единственное число, поэтому is. Are используется с you, we, they.",
        audioText: "He is my brother."
      },
      {
        id: "a1-01-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-01-e09", audioText: "She is at home.",
        options: ["She is at home.", "She is at school.", "He is at home.", "They are at home."],
        answer: "She is at home.",
        explain: "She is at home — «Она дома». At home — устойчивое выражение, без артикля.",
        audioText: "She is at home."
      },
      {
        id: "a1-01-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Ты хочешь спросить у Сэма, являются ли эти люди его родителями. Какой вопрос составлен правильно?",
        options: ["Are these your parents?", "Is these your parents?", "Do these your parents?", "Are these your parent?"],
        answer: "Are these your parents?",
        hint: "These — множественное число. В вопросе to be ставится перед подлежащим.",
        explain: "Are these your parents? — правильный вопрос с to be. Are согласуется с множественным числом."
      },
      {
        id: "a1-01-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Мои родители дома, а я в школе.",
        answer: "My parents are at home, and I am at school.",
        accept: ["My parents are at home, but I am at school."],
        hint: "My parents — they, поэтому are. I — am.",
        explain: "To be согласуется с подлежащим: my parents → are, I → am."
      }
    
    ]
  },
  {
    id: "a1-02", level: "a1", module: "a1-m1",
    title: "Артикли и множественное число",
    subtitle: "Один предмет, много предметов",
    goal: "Могу назвать предмет и сказать о нём в единственном и множественном числе.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Артикль a/an показывает, что речь об одном предмете из многих. Во множественном числе артикль не нужен, но меняется само существительное."
      },
      {
        title: "a или an",
        text: "Выбор зависит от первого звука слова, а не от буквы.",
        bullets: [
          "a book, a table, a university — первый звук согласный.",
          "an apple, an orange, an hour — первый звук гласный.",
          "В hour буква h не читается, поэтому an hour."
        ]
      },
      {
        title: "Множественное число",
        text: "Обычно добавляется -s. Но есть правила и исключения.",
        bullets: [
          "book → books, pen → pens.",
          "После -s, -ss, -sh, -ch, -x, -o: box → boxes, watch → watches.",
          "Согласная + y: city → cities, но day → days.",
          "Исключения: child → children, man → men, woman → women, foot → feet, mouse → mice.",
          "this → these, that → those."
        ]
      }
    ],
    examples: [
      { en: "This is an apple.", ru: "Это яблоко.", note: "Apple начинается с гласного звука." },
      { en: "These are my books.", ru: "Это мои книги.", note: "These — множественное число от this." },
      { en: "There are two children in the garden.", ru: "В саду двое детей.", note: "Child — исключение: children." }
    ],
    mistakes: [
      { wrong: "I have two boxs.", right: "I have two boxes.", why: "После -x добавляется -es." },
      { wrong: "This are my books.", right: "These are my books.", why: "Для множественного числа нужно these, а не this." },
      { wrong: "an university", right: "a university", why: "University начинается со звука /j/, он согласный." }
    ],
    vocab: ["apple", "book", "box", "child", "city"],
    exercises: [
      {
        id: "a1-02-e01", type: "choice", skill: "grammar",
        prompt: "This is ___ apple.", options: ["a", "an", "the", "—"], answer: "an",
        hint: "Apple начинается с гласного звука.",
        explain: "An apple: первый звук гласный. Артикль a с этим словом звучал бы неверно.",
        audioText: "This is an apple."
      },
      {
        id: "a1-02-e02", type: "choice", skill: "grammar",
        prompt: "Two ___ are on the table.", options: ["box", "boxs", "boxes", "a box"], answer: "boxes",
        hint: "После -x во множественном числе добавляется -es.",
        explain: "Box → boxes. После -x, -ch, -sh, -s добавляется -es.",
        audioText: "Two boxes are on the table."
      },
      {
        id: "a1-02-e03", type: "gap", skill: "grammar",
        prompt: "One city — two ___.", answer: "cities",
        hint: "Согласная + y: y меняется на -ies.",
        explain: "City → cities. Если перед y стоит согласная, y заменяется на ies.",
        audioText: "One city, two cities."
      },
      {
        id: "a1-02-e04", type: "gap", skill: "grammar",
        prompt: "One child — two ___.", answer: "children",
        hint: "Это исключение, форму нужно запомнить.",
        explain: "Child → children. Это одно из базовых исключений.",
        audioText: "One child, two children."
      },
      {
        id: "a1-02-e05", type: "translate", skill: "grammar",
        prompt: "Это мои книги.", answer: "These are my books.",
        hint: "«Это» о нескольких предметах — these.",
        explain: "These are my books. This → these, book → books.",
        audioText: "These are my books."
      },
      {
        id: "a1-02-e06", type: "translate", skill: "grammar",
        prompt: "Это яблоко.", answer: "This is an apple.",
        hint: "Один предмет → this; apple → an.",
        explain: "This is an apple. Перед apple — an.",
        audioText: "This is an apple."
      },
      {
        id: "a1-02-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Это мои друзья».",
        words: ["These", "are", "my", "friends"], answer: "These are my friends.",
        hint: "Friends — множественное число, значит these are.",
        explain: "These are my friends. Подлежащее these + are.",
        audioText: "These are my friends."
      },
      {
        id: "a1-02-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "I see two childs.", answer: "I see two children.",
        explain: "Child — исключение: множественное число children, а не childs.",
        audioText: "I see two children."
      },
      {
        id: "a1-02-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-02-e09", audioText: "These are my keys.",
        options: ["These are my keys.", "This is my key.", "Those are my keys.", "They are my keys."],
        answer: "These are my keys.",
        explain: "These are my keys — «Это мои ключи». Эти предметы рядом с говорящим.",
        audioText: "These are my keys."
      },
      {
        id: "a1-02-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Ты впервые упоминаешь яблоко, а затем говоришь о нём снова. I can see ___ apple. ___ apple is green.",
        options: ["an / the", "a / the", "the / an", "an / an"],
        answer: "an / the",
        hint: "Первое упоминание предмета и повторное упоминание требуют разных артиклей.",
        explain: "An используется при первом упоминании одного предмета, начинающегося с гласного звука. The используется, когда говорящий и слушающий уже знают, о каком предмете идёт речь."
      },
      {
        id: "a1-02-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Я вижу одну собаку и трёх кошек.",
        answer: "I can see a dog and three cats.",
        accept: ["I see a dog and three cats."],
        hint: "Перед одним новым предметом нужен a. После three существительное ставится во множественное число.",
        explain: "A dog — один предмет с неопределённым артиклем. Three cats — множественное число с окончанием -s."
      }
    
    ]
  },
  {
    id: "a1-03", level: "a1", module: "a1-m1",
    title: "Present Simple: привычки",
    subtitle: "Что происходит обычно",
    goal: "Могу рассказать о привычках и регулярных действиях.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Present Simple нужен для привычек, фактов и расписаний: I work, she studies, water boils. Это не действие «прямо сейчас», а то, что происходит регулярно или всегда."
      },
      {
        title: "Как устроено",
        text: "Форма зависит от подлежащего.",
        formula: "I / you / we / they + work · he / she / it + works",
        bullets: [
          "I work in an office. They live in Moscow.",
          "She works, he studies, it rains.",
          "После -ch, -sh, -ss, -x, -o: watch → watches, go → goes.",
          "Согласная + y: study → studies.",
          "Have → has: She has a car."
        ]
      },
      {
        title: "Слова-подсказки",
        text: "На Present Simple часто указывают every day, usually, often, sometimes, never, on Mondays.",
        bullets: [
          "I usually get up at seven.",
          "He never drinks coffee.",
          "We go to the cinema on Fridays."
        ]
      }
    ],
    examples: [
      { en: "I work in an office.", ru: "Я работаю в офисе.", note: "I + базовая форма." },
      { en: "She studies English at school.", ru: "Она изучает английский в школе.", note: "She + studies." },
      { en: "Water boils at 100 °C.", ru: "Вода кипит при 100 °C.", note: "Факт, поэтому Present Simple." }
    ],
    mistakes: [
      { wrong: "She go to school.", right: "She goes to school.", why: "С he/she/it к глаголу добавляется -s/-es." },
      { wrong: "He study English.", right: "He studies English.", why: "Согласная + y: study → studies." },
      { wrong: "They works here.", right: "They work here.", why: "С they глагол стоит без окончания -s." }
    ],
    vocab: ["work", "live", "study", "like", "morning"],
    exercises: [
      {
        id: "a1-03-e01", type: "choice", skill: "grammar",
        prompt: "She ___ coffee every morning.", options: ["drinks", "drink", "drinking", "drank"], answer: "drinks",
        hint: "She — третье лицо единственного числа.",
        explain: "She drinks: к глаголу добавляется -s.",
        audioText: "She drinks coffee every morning."
      },
      {
        id: "a1-03-e02", type: "choice", skill: "grammar",
        prompt: "They ___ in a small town.", options: ["live", "lives", "living", "lived"], answer: "live",
        hint: "They — множественное число.",
        explain: "They live: с they глагол без -s.",
        audioText: "They live in a small town."
      },
      {
        id: "a1-03-e03", type: "gap", skill: "grammar",
        prompt: "He ___ (watch) TV in the evening.", answer: "watches",
        hint: "После -ch добавляется -es.",
        explain: "Watch → watches. После -ch, -sh, -ss, -x добавляем -es.",
        audioText: "He watches TV in the evening."
      },
      {
        id: "a1-03-e04", type: "gap", skill: "grammar",
        prompt: "My brother ___ (study) English.", answer: "studies",
        hint: "Перед y стоит согласная d.",
        explain: "Study → studies: согласная + y, y меняется на -ies.",
        audioText: "My brother studies English."
      },
      {
        id: "a1-03-e05", type: "translate", skill: "grammar",
        prompt: "Я работаю в офисе.", answer: "I work in an office.",
        hint: "I + work. В офисе — in an office.",
        explain: "I work in an office. I не требует окончания -s.",
        audioText: "I work in an office."
      },
      {
        id: "a1-03-e06", type: "translate", skill: "grammar",
        prompt: "Она живёт в Москве.", answer: "She lives in Moscow.",
        hint: "She + live + s.",
        explain: "She lives in Moscow. Названия городов употребляются без артикля.",
        audioText: "She lives in Moscow."
      },
      {
        id: "a1-03-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Он играет в футбол по воскресеньям».",
        words: ["He", "plays", "football", "on", "Sundays"], answer: "He plays football on Sundays.",
        hint: "He + play + s; on Sundays — по воскресеньям.",
        explain: "He plays football on Sundays. Play → plays.",
        audioText: "He plays football on Sundays."
      },
      {
        id: "a1-03-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "She go to school every day.", answer: "She goes to school every day.",
        explain: "She + go → goes. После -o добавляется -es.",
        audioText: "She goes to school every day."
      },
      {
        id: "a1-03-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a1-03-e09", audioText: "I get up at seven.",
        options: ["I get up at seven.", "I get up at eleven.", "I got up at seven.", "I am getting up at seven."],
        answer: "I get up at seven.",
        explain: "I get up at seven — «Я встаю в семь». Get up — фразовый глагол «вставать».",
        audioText: "I get up at seven."
      },
      {
      id: "a1-03-e10",
      type: "choice",
      skill: "grammar",
      check: true,
      assesses: ["meaning"],
      prompt: "Какое предложение описывает привычку, а не действие в момент речи?",
      options: ["I get up at seven every day.", "I am getting up now.", "I got up at seven yesterday.", "I will get up at seven tomorrow."],
      answer: "I get up at seven every day.",
      hint: "Привычка повторяется: every day.",
      explain: "Present Simple описывает регулярные действия и привычки. Every day — маркер привычки."
      },
      {
        id: "a1-03-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Мой брат обычно ходит в школу пешком.",
        answer: "My brother usually walks to school.",
        accept: ["My brother normally walks to school."],
        hint: "My brother — he. Регулярные действия выражаются Present Simple.",
        explain: "Present Simple используется для привычек. После подлежащего в третьем лице единственного числа к глаголу добавляется -s."
      }
    
    ]
  }
]);
