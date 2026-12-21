/* Уровень A2 — модуль 2 и 3 */
VERSTA_ADD_LESSONS([
  {
    id: "a2-03", level: "a2", module: "a2-m2",
    title: "Будущее: going to и will",
    subtitle: "Планы, решения и предсказания",
    goal: "Могу рассказать о планах и спонтанных решениях.",
    minutes: 9,
    theory: [
      {
        title: "Две конструкции",
        text: "В английском будущее не всегда выражается одним способом. Going to — для заранее принятых планов и очевидных признаков. Will — для спонтанных решений, обещаний и предсказаний."
      },
      {
        title: "Going to",
        text: "План уже существует до момента речи.",
        formula: "am / is / are + going to + глагол",
        bullets: [
          "I am going to learn Spanish. — Я собираюсь учить испанский.",
          "We are going to visit our friends this weekend.",
          "Look at those clouds! It is going to rain. — очевидный признак."
        ]
      },
      {
        title: "Will",
        text: "Решение принимается прямо сейчас или это обещание/предсказание.",
        formula: "will + глагол",
        bullets: [
          "I'll help you. — Я помогу (решил сейчас).",
          "I promise I won't be late.",
          "I think it will rain tomorrow. — мнение о будущем."
        ]
      }
    ],
    examples: [
      { en: "We are going to move to Berlin.", ru: "Мы собираемся переехать в Берлин.", note: "План." },
      { en: "I'll call you tonight.", ru: "Я позвоню тебе вечером.", note: "Спонтанное решение или обещание." },
      { en: "Look! It is going to snow.", ru: "Смотри! Сейчас пойдёт снег.", note: "Признак уже виден." }
    ],
    mistakes: [
      { wrong: "We will going to travel.", right: "We are going to travel.", why: "Нельзя соединять will и going to." },
      { wrong: "I am go to study.", right: "I am going to study.", why: "После am нужно going to, а не go to." },
      { wrong: "She going to start a job.", right: "She is going to start a job.", why: "Пропущен вспомогательный is." }
    ],
    vocab: ["plan", "decide", "tomorrow", "probably", "promise"],
    exercises: [
      {
        id: "a2-03-e01", type: "choice", skill: "grammar",
        prompt: "We ___ visit our friends this weekend. (план)", options: ["will", "are going to", "go", "going"], answer: "are going to",
        hint: "План уже есть — going to.",
        explain: "We are going to visit… План на выходные.",
        audioText: "We are going to visit our friends this weekend."
      },
      {
        id: "a2-03-e02", type: "choice", skill: "grammar",
        prompt: "I think it ___ rain tomorrow.", options: ["will", "is going to", "rains", "going"], answer: "will",
        hint: "I think… — мнение о будущем.",
        explain: "I think it will rain tomorrow. Will используется для предсказания-мнения.",
        audioText: "I think it will rain tomorrow."
      },
      {
        id: "a2-03-e03", type: "gap", skill: "grammar",
        prompt: "She ___ (start) a new job next month.", answer: "is going to start",
        hint: "She → is; план → going to.",
        explain: "She is going to start a new job next month.",
        audioText: "She is going to start a new job next month."
      },
      {
        id: "a2-03-e04", type: "gap", skill: "grammar",
        prompt: "Don't worry, I ___ help you.", answer: "will",
        hint: "Решение помочь принимается сейчас.",
        explain: "I will help you. Спонтанное решение.",
        audioText: "Don't worry, I will help you."
      },
      {
        id: "a2-03-e05", type: "translate", skill: "grammar",
        prompt: "Я собираюсь учить испанский.", answer: "I am going to learn Spanish.", accept: ["I'm going to learn Spanish."],
        hint: "I am going to + learn.",
        explain: "I am going to learn Spanish. План.",
        audioText: "I am going to learn Spanish."
      },
      {
        id: "a2-03-e06", type: "translate", skill: "grammar",
        prompt: "Обещаю, я не опоздаю.", answer: "I promise I won't be late.", accept: ["I promise I will not be late."],
        hint: "Обещание → will; отрицание won't.",
        explain: "I promise I won't be late. Won't = will not.",
        audioText: "I promise I won't be late."
      },
      {
        id: "a2-03-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Они собираются переехать в Берлин».",
        words: ["They", "are", "going", "to", "move", "to", "Berlin"], answer: "They are going to move to Berlin.",
        hint: "They are going to + move.",
        explain: "They are going to move to Berlin. План.",
        audioText: "They are going to move to Berlin."
      },
      {
        id: "a2-03-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "We will going to travel in June.", answer: "We are going to travel in June.",
        explain: "Will и going to не используются вместе. Для плана — are going to.",
        audioText: "We are going to travel in June."
      },
      {
        id: "a2-03-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a2-03-e09", audioText: "I'm going to call her tonight.",
        options: ["I'm going to call her tonight.", "I'll call her tonight.", "I'm calling her tonight.", "I called her tonight."],
        answer: "I'm going to call her tonight.",
        explain: "I'm going to call her tonight — «Я собираюсь позвонить ей вечером».",
        audioText: "I'm going to call her tonight."
      },
      {
        id: "a2-03-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "Look at those clouds! It ___ snow.", options: ["will", "is going to", "rains", "snows"], answer: "is going to",
        explain: "Признак уже виден, поэтому is going to snow, а не will.",
        audioText: "Look at those clouds! It is going to snow."
      },
      {
        id: "a2-03-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Я обещаю, что помогу тебе после школы.",
        answer: "I promise I will help you after school.",
        accept: ["I promise I'll help you after school."],
        hint: "Обещание, данное в момент речи, обычно выражается через will.",
        explain: "Will используется для обещаний, спонтанных решений и предсказаний. Going to чаще используется для заранее намеченных планов."
      }
    
    ]
  },
  {
    id: "a2-04", level: "a2", module: "a2-m2",
    title: "Степени сравнения",
    subtitle: "Больше, лучше, самый интересный",
    goal: "Могу сравнить людей и предметы.",
    minutes: 9,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Сравнения нужны постоянно: этот город больше, эта книга интереснее, он самый высокий. Форма зависит от длины прилагательного."
      },
      {
        title: "Сравнительная степень",
        text: "Короткие прилагательные получают -er, длинные — more.",
        formula: "short + er · more + long",
        bullets: [
          "fast → faster, tall → taller, big → bigger.",
          "interesting → more interesting, expensive → more expensive.",
          "Сравнение с чем-то: than. She is taller than me.",
          "Равенство: as tall as."
        ]
      },
      {
        title: "Превосходная степень",
        text: "Самый-самый: the + -est или the most.",
        bullets: [
          "the fastest, the tallest, the biggest.",
          "the most interesting, the most expensive.",
          "Исключения: good → better → the best; bad → worse → the worst.",
          "Нельзя говорить more taller или the most best."
        ]
      }
    ],
    examples: [
      { en: "This city is bigger than mine.", ru: "Этот город больше, чем мой.", note: "Big → bigger." },
      { en: "London is more expensive than Paris.", ru: "Лондон дороже Парижа.", note: "Длинное слово → more." },
      { en: "She is the tallest in her family.", ru: "Она самая высокая в семье.", note: "The + tallest." }
    ],
    mistakes: [
      { wrong: "He is more taller than me.", right: "He is taller than me.", why: "Нельзя соединять more и -er." },
      { wrong: "She is the most best student.", right: "She is the best student.", why: "Best уже превосходная степень." },
      { wrong: "This book is interestinger.", right: "This book is more interesting.", why: "Длинные прилагательные сравниваются через more." }
    ],
    vocab: ["fast", "expensive", "tall", "bad", "interesting"],
    exercises: [
      {
        id: "a2-04-e01", type: "choice", skill: "grammar",
        prompt: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting", "more interestingly"], answer: "more interesting",
        hint: "Interesting — длинное прилагательное.",
        explain: "More interesting than — сравнительная степень длинного прилагательного.",
        audioText: "This book is more interesting than that one."
      },
      {
        id: "a2-04-e02", type: "choice", skill: "grammar",
        prompt: "She is the ___ student in the class.", options: ["best", "better", "good", "most good"], answer: "best",
        hint: "Good — исключение.",
        explain: "Good → better → the best.",
        audioText: "She is the best student in the class."
      },
      {
        id: "a2-04-e03", type: "gap", skill: "grammar",
        prompt: "My car is ___ (fast) than yours.", answer: "faster",
        hint: "Fast + er.",
        explain: "Fast → faster. Than — «чем».",
        audioText: "My car is faster than yours."
      },
      {
        id: "a2-04-e04", type: "gap", skill: "grammar",
        prompt: "It was the ___ (bad) day of the year.", answer: "worst",
        hint: "Bad — исключение.",
        explain: "Bad → worse → the worst.",
        audioText: "It was the worst day of the year."
      },
      {
        id: "a2-04-e05", type: "translate", skill: "grammar",
        prompt: "Этот город больше, чем мой.", answer: "This city is bigger than mine.", accept: ["This city is bigger than my city."],
        hint: "Big удваивает согласную: bigger.",
        explain: "This city is bigger than mine. Mine = my city.",
        audioText: "This city is bigger than mine."
      },
      {
        id: "a2-04-e06", type: "translate", skill: "grammar",
        prompt: "Она самая высокая в семье.", answer: "She is the tallest in her family.",
        hint: "Tall → the tallest.",
        explain: "She is the tallest in her family. Превосходная степень с the.",
        audioText: "She is the tallest in her family."
      },
      {
        id: "a2-04-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Лондон дороже Парижа».",
        words: ["London", "is", "more", "expensive", "than", "Paris"], answer: "London is more expensive than Paris.",
        hint: "More + expensive + than.",
        explain: "London is more expensive than Paris.",
        audioText: "London is more expensive than Paris."
      },
      {
        id: "a2-04-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "He is more taller than me.", answer: "He is taller than me.",
        explain: "Нельзя использовать more и -er одновременно.",
        audioText: "He is taller than me."
      },
      {
        id: "a2-04-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a2-04-e09", audioText: "This is the best coffee in town.",
        options: ["This is the best coffee in town.", "This is better coffee in town.", "This is the worst coffee in town.", "This coffee is the best in town."],
        answer: "This is the best coffee in town.",
        explain: "This is the best coffee in town — «Это лучший кофе в городе».",
        audioText: "This is the best coffee in town."
      },
      {
        id: "a2-04-e10",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Есть три маршрута: A — 20 км, B — 15 км, C — 30 км. Как правильно сказать, что маршрут B самый короткий?",
        options: ["Route B is the shortest of the three.", "Route B is shorter of the three.", "Route B is the most short of the three.", "Route B is shorter than all the three."],
        answer: "Route B is the shortest of the three.",
        hint: "При сравнении одного предмета со всей группой используется превосходная степень.",
        explain: "The shortest — превосходная степень короткого прилагательного. Она используется при сравнении с группой из трёх и более объектов."
      },
      {
        id: "a2-04-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Из трёх книг эта самая интересная, но та толще этой.",
        answer: "Of the three books, this one is the most interesting, but that one is thicker than this one.",
        accept: ["This is the most interesting of the three books, but that one is thicker than this one."],
        hint: "Для сравнения двух предметов используй comparative, для выбора из группы — superlative.",
        explain: "More interesting — превосходная степень длинного прилагательного с the. Thicker than — сравнительная степень короткого прилагательного."
      }
    
    ]
  },
  {
    id: "a2-05", level: "a2", module: "a2-m3",
    title: "Present Perfect: опыт",
    subtitle: "Have/has + третья форма",
    goal: "Могу рассказать об опыте и недавних результатах.",
    minutes: 10,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Present Perfect связывает прошлое с настоящим: опыт («Я бывал в Японии»), результат («Я потерял ключи, поэтому не могу войти») или недавнее действие («Я только что закончил»)."
      },
      {
        title: "Как устроено",
        text: "Have для I, you, we, they. Has для he, she, it. Смысловой глагол — третья форма (V3).",
        formula: "have / has + V3",
        bullets: [
          "I have seen this film. She has finished her work.",
          "Правильные глаголы: V3 = V+ed. Visit → visited.",
          "Неправильные: see → seen, eat → eaten, be → been, go → gone, write → written.",
          "Отрицание: haven't / hasn't + V3.",
          "Вопрос: Have you ever…? Has she…?"
        ]
      },
      {
        title: "Маркеры",
        text: "Ever — когда-либо, never — никогда, already — уже, yet — ещё (не), just — только что, since — с, for — в течение.",
        bullets: [
          "Have you ever been to London?",
          "I have already finished. / I haven't finished yet.",
          "I have known her since 2020. / for five years."
        ]
      }
    ],
    examples: [
      { en: "I have just finished the book.", ru: "Я только что закончил книгу.", note: "Just — только что." },
      { en: "Have you ever been to London?", ru: "Ты когда-нибудь был в Лондоне?", note: "Ever — когда-либо." },
      { en: "She has already finished her work.", ru: "Она уже закончила работу.", note: "She → has." }
    ],
    mistakes: [
      { wrong: "She have visited Rome.", right: "She has visited Rome.", why: "С she используется has." },
      { wrong: "I have saw this film.", right: "I have seen this film.", why: "See → seen, а не saw." },
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "Yesterday — законченное время, нужен Past Simple." }
    ],
    vocab: ["ever", "already", "yet", "just", "since"],
    exercises: [
      {
        id: "a2-05-e01", type: "choice", skill: "grammar",
        prompt: "I ___ never been to Japan.", options: ["have", "has", "had", "am"], answer: "have",
        hint: "I → have.",
        explain: "I have never been to Japan. С I — have.",
        audioText: "I have never been to Japan."
      },
      {
        id: "a2-05-e02", type: "choice", skill: "grammar",
        prompt: "She ___ already finished her work.", options: ["have", "has", "is", "did"], answer: "has",
        hint: "She → has.",
        explain: "She has already finished her work.",
        audioText: "She has already finished her work."
      },
      {
        id: "a2-05-e03", type: "gap", skill: "grammar",
        prompt: "Have you ever ___ (eat) sushi?", answer: "eaten",
        hint: "Eat → eaten.",
        explain: "Eat → eaten. Третья форма после have.",
        audioText: "Have you ever eaten sushi?"
      },
      {
        id: "a2-05-e04", type: "gap", skill: "grammar",
        prompt: "He hasn't called me ___.", answer: "yet",
        hint: "«Ещё не» в конце предложения.",
        explain: "He hasn't called me yet. Yet ставится в конце отрицания.",
        audioText: "He has not called me yet."
      },
      {
        id: "a2-05-e05", type: "translate", skill: "grammar",
        prompt: "Я только что закончил книгу.", answer: "I have just finished the book.", accept: ["I've just finished the book."],
        hint: "Have + just + finished.",
        explain: "I have just finished the book. Just — только что.",
        audioText: "I have just finished the book."
      },
      {
        id: "a2-05-e06", type: "translate", skill: "grammar",
        prompt: "Ты когда-нибудь был в Лондоне?", answer: "Have you ever been to London?",
        hint: "Have you ever been to…?",
        explain: "Have you ever been to London? Been — третья форма be.",
        audioText: "Have you ever been to London?"
      },
      {
        id: "a2-05-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Они живут здесь пять лет».",
        words: ["They", "have", "lived", "here", "for", "five", "years"], answer: "They have lived here for five years.",
        hint: "For + период времени.",
        explain: "They have lived here for five years. For five years — в течение пяти лет.",
        audioText: "They have lived here for five years."
      },
      {
        id: "a2-05-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "She have visited Rome.", answer: "She has visited Rome.",
        explain: "She → has. Have используется с I, you, we, they.",
        audioText: "She has visited Rome."
      },
      {
        id: "a2-05-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.a2-05-e09", audioText: "I've already seen this film.",
        options: ["I've already seen this film.", "I already saw this film.", "I've just seen this film.", "I haven't seen this film."],
        answer: "I've already seen this film.",
        explain: "I've already seen this film — «Я уже видел этот фильм».",
        audioText: "I've already seen this film."
      },
      {
        id: "a2-05-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "We haven't seen him ___ Monday.", options: ["since", "for", "ago", "yet"], answer: "since",
        explain: "Since + точка отсчёта (Monday). For + период (for three days).",
        audioText: "We haven't seen him since Monday."
      },
      {
        id: "a2-05-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Я никогда не был в Лондоне, но всегда хотел туда поехать.",
        answer: "I have never been to London, but I have always wanted to go there.",
        accept: ["I've never been to London, but I've always wanted to go there."],
        hint: "Опыт и желание, актуальные к настоящему моменту: have/has + V3.",
        explain: "Present Perfect используется для описания жизненного опыта и действий, связанных с настоящим."
      }
    
    ]
  }
]);
