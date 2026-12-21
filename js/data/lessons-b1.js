/* Уровень B1 */
VERSTA_ADD_LESSONS([
  {
    id: "b1-01", level: "b1", module: "b1-m1",
    title: "Present Perfect против Past Simple",
    subtitle: "Результат или законченное время",
    goal: "Могу выбрать правильное прошедшее время и объяснить выбор.",
    minutes: 10,
    theory: [
      {
        title: "Главное различие",
        text: "Past Simple — законченное действие в известный момент прошлого. Present Perfect — опыт или результат, важный сейчас, без точного времени."
      },
      {
        title: "Маркеры",
        text: "Слова помогают выбрать время.",
        bullets: [
          "Past Simple: yesterday, last week, in 2019, two days ago, when?",
          "Present Perfect: ever, never, already, yet, just, since, for, recently.",
          "I saw him yesterday. — есть точное время.",
          "I have seen him recently. — время не названо."
        ]
      },
      {
        title: "Since и for",
        text: "Оба указывают на длительность, но по-разному.",
        bullets: [
          "since + точка отсчёта: since 2020, since Monday, since school.",
          "for + период: for five years, for two months.",
          "I have lived here since 2020. = I have lived here for several years."
        ]
      }
    ],
    examples: [
      { en: "I have lost my keys, so I can't open the door.", ru: "Я потерял ключи, поэтому не могу открыть дверь.", note: "Результат важен сейчас." },
      { en: "She went to Rome in 2019.", ru: "Она ездила в Рим в 2019 году.", note: "In 2019 — законченное время." },
      { en: "We have known each other since school.", ru: "Мы знакомы со школы.", note: "Since + точка отсчёта." }
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "Yesterday требует Past Simple." },
      { wrong: "I live here since 2020.", right: "I have lived here since 2020.", why: "Длительность до настоящего — Present Perfect." },
      { wrong: "When have you bought it?", right: "When did you buy it?", why: "When спрашивает о конкретном моменте в прошлом." }
    ],
    vocab: ["recently", "last", "experience", "abroad", "lose"],
    exercises: [
      {
        id: "b1-01-e01", type: "choice", skill: "grammar",
        prompt: "I ___ my keys, so I can't open the door.", options: ["lost", "have lost", "lose", "am losing"], answer: "have lost",
        hint: "Результат важен сейчас: дверь закрыта.",
        explain: "I have lost my keys — результат в настоящем. Past Simple lost тоже возможен, но здесь подчёркнут результат.",
        audioText: "I have lost my keys, so I can't open the door."
      },
      {
        id: "b1-01-e02", type: "choice", skill: "grammar",
        prompt: "She ___ to Rome in 2019.", options: ["has gone", "went", "goes", "was going"], answer: "went",
        hint: "In 2019 — законченное время.",
        explain: "In 2019 → Past Simple: she went.",
        audioText: "She went to Rome in 2019."
      },
      {
        id: "b1-01-e03", type: "gap", skill: "grammar",
        prompt: "We ___ (know) each other since school.", answer: "have known",
        hint: "Since school — длительность до настоящего.",
        explain: "We have known each other since school.",
        audioText: "We have known each other since school."
      },
      {
        id: "b1-01-e04", type: "gap", skill: "grammar",
        prompt: "He ___ (finish) the report yesterday.", answer: "finished",
        hint: "Yesterday → Past Simple.",
        explain: "He finished the report yesterday.",
        audioText: "He finished the report yesterday."
      },
      {
        id: "b1-01-e05", type: "translate", skill: "grammar",
        prompt: "Я живу здесь с 2020 года.", answer: "I have lived here since 2020.", accept: ["I've lived here since 2020."],
        hint: "Have lived + since 2020.",
        explain: "I have lived here since 2020. Действие началось в прошлом и продолжается.",
        audioText: "I have lived here since 2020."
      },
      {
        id: "b1-01-e06", type: "translate", skill: "grammar",
        prompt: "Мы видели этот фильм в прошлом году.", answer: "We saw this film last year.",
        hint: "Last year → Past Simple.",
        explain: "We saw this film last year. Есть точное законченное время.",
        audioText: "We saw this film last year."
      },
      {
        id: "b1-01-e07", type: "build", skill: "grammar",
        prompt: "Соберите вопрос: «Ты когда-нибудь работал за границей?»",
        words: ["Have", "you", "ever", "worked", "abroad"], answer: "Have you ever worked abroad?",
        hint: "Have + you + ever + V3.",
        explain: "Have you ever worked abroad? Ever — когда-либо.",
        audioText: "Have you ever worked abroad?"
      },
      {
        id: "b1-01-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "I have seen him yesterday.", answer: "I saw him yesterday.",
        explain: "Yesterday — законченное время, поэтому Past Simple saw.",
        audioText: "I saw him yesterday."
      },
      {
        id: "b1-01-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.b1-01-e09", audioText: "She has just sent the email.",
        options: ["She has just sent the email.", "She just sent the email.", "She has already sent the email.", "She sent the email yesterday."],
        answer: "She has just sent the email.",
        explain: "She has just sent the email — «Она только что отправила письмо».",
        audioText: "She has just sent the email."
      },
      {
        id: "b1-01-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "When ___ you buy that jacket?", options: ["did", "do", "have", "are"], answer: "did",
        explain: "When спрашивает о конкретном моменте, поэтому Past Simple: When did you buy…?",
        audioText: "When did you buy that jacket?"
      },
      {
        id: "b1-01-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Я видел этот фильм раньше, но вчера посмотрел его снова.",
        answer: "I have seen this film before, but I watched it again yesterday.",
        accept: ["I've seen this film before, but I watched it again yesterday."],
        hint: "Опыт без конкретного времени — Present Perfect. Вчера — Past Simple.",
        explain: "Present Perfect описывает предыдущий опыт, а Past Simple — действие, произошедшее в конкретный момент прошлого."
      }
    
    ]
  },
  {
    id: "b1-02", level: "b1", module: "b1-m1",
    title: "First Conditional",
    subtitle: "Если…, то…",
    goal: "Могу говорить об условиях и последствиях в будущем.",
    minutes: 9,
    theory: [
      {
        title: "Как устроено",
        text: "После if используется Present Simple, а в главной части — will. В русском мы говорим «если будет», но по-английски will в условии не ставится.",
        formula: "If + Present Simple, will + глагол",
        bullets: [
          "If it rains, we will stay at home.",
          "If you need help, ask me. — главная часть может быть повелительной.",
          "Unless = if not: Unless you study, you won't pass.",
          "When и as soon as тоже не требуют will в придаточной части: I'll text you when I arrive."
        ]
      },
      {
        title: "Порядок частей",
        text: "Условие может стоять до или после главной части.",
        bullets: [
          "If it rains, we will stay at home.",
          "We will stay at home if it rains.",
          "Запятая нужна, если if-часть стоит первой."
        ]
      }
    ],
    examples: [
      { en: "If I find time, I will call you.", ru: "Если я найду время, я позвоню тебе.", note: "If + present, will." },
      { en: "Unless we leave now, we will be late.", ru: "Если мы не выйдем сейчас, мы опоздаем.", note: "Unless = if not." },
      { en: "I'll text you when I arrive.", ru: "Я напишу тебе, когда приеду.", note: "When + present." }
    ],
    mistakes: [
      { wrong: "If it will rain, we will cancel the trip.", right: "If it rains, we will cancel the trip.", why: "В if-части не используется will." },
      { wrong: "Unless you don't study, you won't pass.", right: "Unless you study, you won't pass.", why: "Unless уже содержит отрицание." },
      { wrong: "If I will see him, I will tell him.", right: "If I see him, I will tell him.", why: "После if — Present Simple." }
    ],
    vocab: ["if", "unless", "arrive", "hurry", "miss"],
    exercises: [
      {
        id: "b1-02-e01", type: "choice", skill: "grammar",
        prompt: "If it ___ tomorrow, we will stay at home.", options: ["rains", "will rain", "rained", "is raining"], answer: "rains",
        hint: "После if — Present Simple.",
        explain: "If it rains, we will stay at home. Will не ставится после if.",
        audioText: "If it rains tomorrow, we will stay at home."
      },
      {
        id: "b1-02-e02", type: "choice", skill: "grammar",
        prompt: "I'll call you as soon as I ___ home.", options: ["get", "will get", "got", "am getting"], answer: "get",
        hint: "As soon as — как и if, требует настоящего времени.",
        explain: "I'll call you as soon as I get home.",
        audioText: "I'll call you as soon as I get home."
      },
      {
        id: "b1-02-e03", type: "gap", skill: "grammar",
        prompt: "If you don't hurry, you ___ (miss) the train.", answer: "will miss", accept: ["'ll miss"],
        hint: "Главная часть — will + miss.",
        explain: "If you don't hurry, you will miss the train.",
        audioText: "If you don't hurry, you will miss the train."
      },
      {
        id: "b1-02-e04", type: "gap", skill: "grammar",
        prompt: "___ you study, you won't pass the exam.", answer: "Unless",
        hint: "«Если не» — одно слово.",
        explain: "Unless you study, you won't pass. Unless = if not.",
        audioText: "Unless you study, you won't pass the exam."
      },
      {
        id: "b1-02-e05", type: "translate", skill: "grammar",
        prompt: "Если я найду время, я позвоню тебе.", answer: "If I find time, I will call you.", accept: ["If I find time, I'll call you."],
        hint: "If + find, will + call.",
        explain: "If I find time, I will call you.",
        audioText: "If I find time, I will call you."
      },
      {
        id: "b1-02-e06", type: "translate", skill: "grammar",
        prompt: "Мы пойдём гулять, если не будет дождя.", answer: "We will go for a walk if it doesn't rain.", accept: ["We'll go for a walk if it doesn't rain.", "We will go for a walk if it does not rain."],
        hint: "Главная часть + if + doesn't rain.",
        explain: "We will go for a walk if it doesn't rain.",
        audioText: "We will go for a walk if it doesn't rain."
      },
      {
        id: "b1-02-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Если тебе нужна помощь, попроси меня».",
        words: ["If", "you", "need", "help", "ask", "me"], answer: "If you need help, ask me.",
        hint: "После if — need, главная часть — ask.",
        explain: "If you need help, ask me. Повелительное наклонение в главной части.",
        audioText: "If you need help, ask me."
      },
      {
        id: "b1-02-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "If it will rain, we will cancel the trip.", answer: "If it rains, we will cancel the trip.",
        explain: "После if не ставится will: if it rains.",
        audioText: "If it rains, we will cancel the trip."
      },
      {
        id: "b1-02-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.b1-02-e09", audioText: "I'll text you when I arrive.",
        options: ["I'll text you when I arrive.", "I'll text you when I will arrive.", "I text you when I arrive.", "I'll call you when I arrive."],
        answer: "I'll text you when I arrive.",
        explain: "I'll text you when I arrive. После when — Present Simple.",
        audioText: "I'll text you when I arrive."
      },
      {
        id: "b1-02-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "Unless we leave now, we ___ late.", options: ["will be", "are", "be", "would be"], answer: "will be",
        explain: "Главная часть: will be. Unless = if not.",
        audioText: "Unless we leave now, we will be late."
      },
      {
        id: "b1-02-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Если завтра будет солнечно, мы поедем на пляж.",
        answer: "If it is sunny tomorrow, we will go to the beach.",
        accept: ["If it is sunny tomorrow, we'll go to the beach."],
        hint: "После if в First Conditional используется Present Simple, в главной части — will.",
        explain: "First Conditional описывает реальную возможную ситуацию в будущем: if + Present Simple, will + V1."
      }
    
    ]
  },
  {
    id: "b1-03", level: "b1", module: "b1-m2",
    title: "Must, have to, should",
    subtitle: "Обязанности, правила и советы",
    goal: "Могу сказать, что обязан, что разрешено и что стоит сделать.",
    minutes: 10,
    theory: [
      {
        title: "Три разных смысла",
        text: "Must — сильная личная обязанность или правило. Have to — внешняя необходимость. Should — совет, не обязанность."
      },
      {
        title: "Как устроено",
        text: "После модальных глаголов — базовая форма без to. Have to требует to.",
        formula: "must + глагол · have to + глагол · should + глагол",
        bullets: [
          "You must show your passport. — правило.",
          "I have to work on Saturdays. — так сложилось, это требование извне.",
          "You should rest more. — совет.",
          "Mustn't = запрещено. Don't have to = не обязательно."
        ]
      },
      {
        title: "Важное различие",
        text: "Mustn't и don't have to — не одно и то же.",
        bullets: [
          "You mustn't park here. — Здесь нельзя парковаться.",
          "You don't have to come tomorrow. — Тебе не обязательно приходить завтра (можно не приходить).",
          "Shouldn't — не следует, мягкий запрет или совет."
        ]
      }
    ],
    examples: [
      { en: "You must show your passport.", ru: "Вы должны показать паспорт.", note: "Правило." },
      { en: "I have to work on Saturdays.", ru: "Мне приходится работать по субботам.", note: "Внешняя необходимость." },
      { en: "You should rest more.", ru: "Тебе следует больше отдыхать.", note: "Совет." }
    ],
    mistakes: [
      { wrong: "He should to study more.", right: "He should study more.", why: "После should не нужен to." },
      { wrong: "You mustn't to park here.", right: "You mustn't park here.", why: "После mustn't — базовая форма." },
      { wrong: "You don't have to smoke here.", right: "You mustn't smoke here.", why: "Don't have to — не обязательно, а здесь запрет." }
    ],
    vocab: ["must", "should", "allowed", "uniform", "advance"],
    exercises: [
      {
        id: "b1-03-e01", type: "choice", skill: "grammar",
        prompt: "You ___ smoke here. It's forbidden.", options: ["mustn't", "don't have to", "shouldn't", "needn't"], answer: "mustn't",
        hint: "Forbidden — строгий запрет.",
        explain: "You mustn't smoke here. Mustn't — запрещено.",
        audioText: "You mustn't smoke here."
      },
      {
        id: "b1-03-e02", type: "choice", skill: "grammar",
        prompt: "I ___ work on Saturdays. It's my schedule.", options: ["must", "have to", "should", "can"], answer: "have to",
        hint: "Это внешнее требование, расписание.",
        explain: "I have to work on Saturdays. Have to — необходимость извне.",
        audioText: "I have to work on Saturdays."
      },
      {
        id: "b1-03-e03", type: "gap", skill: "grammar",
        prompt: "You look tired. You ___ go to bed earlier.", answer: "should",
        hint: "Это совет.",
        explain: "You should go to bed earlier. Should — совет.",
        audioText: "You should go to bed earlier."
      },
      {
        id: "b1-03-e04", type: "gap", skill: "grammar",
        prompt: "We ___ wear a uniform at school. (обязаны)", answer: "have to",
        hint: "Обязанность извне — have to.",
        explain: "We have to wear a uniform at school.",
        audioText: "We have to wear a uniform at school."
      },
      {
        id: "b1-03-e05", type: "translate", skill: "grammar",
        prompt: "Тебе не нужно приходить завтра.", answer: "You don't have to come tomorrow.", accept: ["You do not have to come tomorrow."],
        hint: "«Не обязательно» — don't have to, не mustn't.",
        explain: "You don't have to come tomorrow. Это не запрет, а отсутствие необходимости.",
        audioText: "You don't have to come tomorrow."
      },
      {
        id: "b1-03-e06", type: "translate", skill: "grammar",
        prompt: "Тебе следует больше отдыхать.", answer: "You should rest more.",
        hint: "Should + rest.",
        explain: "You should rest more. Совет.",
        audioText: "You should rest more."
      },
      {
        id: "b1-03-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Ты должен показать паспорт в аэропорту».",
        words: ["You", "must", "show", "your", "passport", "at", "the", "airport"], answer: "You must show your passport at the airport.",
        hint: "Must + show, без to.",
        explain: "You must show your passport at the airport.",
        audioText: "You must show your passport at the airport."
      },
      {
        id: "b1-03-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "He should to study more.", answer: "He should study more.",
        explain: "После should не нужен to.",
        audioText: "He should study more."
      },
      {
        id: "b1-03-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.b1-03-e09", audioText: "You have to book a table in advance.",
        options: ["You have to book a table in advance.", "You must book a table in advance.", "You should book a table in advance.", "You don't have to book a table."],
        answer: "You have to book a table in advance.",
        explain: "You have to book a table in advance — «Столик нужно бронировать заранее».",
        audioText: "You have to book a table in advance."
      },
      {
        id: "b1-03-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "You ___ park here. It's not allowed.", options: ["mustn't", "don't have to", "shouldn't", "needn't"], answer: "mustn't",
        explain: "Not allowed — запрещено, поэтому mustn't.",
        audioText: "You mustn't park here."
      },
      {
        id: "b1-03-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Тебе не обязательно приходить рано, но тебе следует принести паспорт.",
        answer: "You don't have to come early, but you should bring your passport.",
        accept: ["You do not have to come early, but you should bring your passport."],
        hint: "Отсутствие обязанности — don't have to. Совет — should.",
        explain: "Don't have to означает отсутствие необходимости, а should используется для рекомендации или совета."
      }
    
    ]
  },
  {
    id: "b1-04", level: "b1", module: "b1-m2",
    title: "Passive Voice",
    subtitle: "Когда действие важнее исполнителя",
    goal: "Могу сказать, что действие выполнено, не называя исполнителя.",
    minutes: 10,
    theory: [
      {
        title: "Зачем это нужно",
        text: "Пассив используют, когда исполнитель неизвестен, неважен или очевиден: «Дом был построен в 1990 году». В фокусе — действие и объект."
      },
      {
        title: "Как устроено",
        text: "Форма be меняется по времени, смысловой глагол стоит в третьей форме.",
        formula: "be + V3",
        bullets: [
          "Present Simple: The room is cleaned every day.",
          "Past Simple: The house was built in 1990.",
          "Множественное число: The letters were sent yesterday.",
          "Исполнитель с by: The letter was written by Tom."
        ]
      },
      {
        title: "Что важно помнить",
        text: "Пассив возможен только с переходными глаголами — теми, после которых может стоять объект.",
        bullets: [
          "They built the house → The house was built by them.",
          "The telephone was invented in 1876. — invent → invented.",
          "Coffee is grown in Brazil. — grow → grown.",
          "He arrived. — Arrive непереходный, пассив невозможен.",
          "Вопрос: Was the letter sent? — Yes, it was."
        ]
      }
    ],
    examples: [
      { en: "This bridge was built in 1998.", ru: "Этот мост был построен в 1998 году.", note: "Past Simple Passive." },
      { en: "English is spoken all over the world.", ru: "На английском говорят по всему миру.", note: "Present Simple Passive." },
      { en: "The letter was written by Tom.", ru: "Письмо было написано Томом.", note: "Исполнитель с by." }
    ],
    mistakes: [
      { wrong: "The letter was wrote by Tom.", right: "The letter was written by Tom.", why: "После be нужна третья форма written." },
      { wrong: "This bridge is build in 1998.", right: "This bridge was built in 1998.", why: "Прошлое → was; build → built." },
      { wrong: "He was arrived yesterday.", right: "He arrived yesterday.", why: "Arrive непереходный, пассив не используется." }
    ],
    vocab: ["build", "write", "invent", "use", "grow"],
    exercises: [
      {
        id: "b1-04-e01", type: "choice", skill: "grammar",
        prompt: "This bridge ___ in 1998.", options: ["built", "was built", "is built", "has built"], answer: "was built",
        hint: "1998 — прошлое; мост не строит сам себя.",
        explain: "This bridge was built in 1998. Past Simple Passive.",
        audioText: "This bridge was built in 1998."
      },
      {
        id: "b1-04-e02", type: "choice", skill: "grammar",
        prompt: "English ___ all over the world.", options: ["speaks", "is spoken", "is speaking", "spoke"], answer: "is spoken",
        hint: "Язык не говорит сам — на нём говорят.",
        explain: "English is spoken all over the world. Present Simple Passive.",
        audioText: "English is spoken all over the world."
      },
      {
        id: "b1-04-e03", type: "gap", skill: "grammar",
        prompt: "The letters ___ (send) yesterday.", answer: "were sent",
        hint: "Letters — множественное число, yesterday — прошлое.",
        explain: "The letters were sent yesterday.",
        audioText: "The letters were sent yesterday."
      },
      {
        id: "b1-04-e04", type: "gap", skill: "grammar",
        prompt: "This song ___ (write) by a famous singer.", answer: "was written",
        hint: "Write → written.",
        explain: "This song was written by a famous singer.",
        audioText: "This song was written by a famous singer."
      },
      {
        id: "b1-04-e05", type: "translate", skill: "grammar",
        prompt: "Эту книгу читают во многих странах.", answer: "This book is read in many countries.",
        hint: "Present Passive: is + read (V3).",
        explain: "This book is read in many countries. Read — третья форма совпадает с базовой.",
        audioText: "This book is read in many countries."
      },
      {
        id: "b1-04-e06", type: "translate", skill: "grammar",
        prompt: "Дом был построен в прошлом году.", answer: "The house was built last year.",
        hint: "Was + built.",
        explain: "The house was built last year. Past Simple Passive.",
        audioText: "The house was built last year."
      },
      {
        id: "b1-04-e07", type: "build", skill: "grammar",
        prompt: "Соберите предложение: «Комнату убирают каждое утро».",
        words: ["The", "room", "is", "cleaned", "every", "morning"], answer: "The room is cleaned every morning.",
        hint: "Is + cleaned.",
        explain: "The room is cleaned every morning. Present Simple Passive.",
        audioText: "The room is cleaned every morning."
      },
      {
        id: "b1-04-e08", type: "fix", skill: "grammar", check: true,
        assesses: ["form"],
        prompt: "The letter was wrote by Tom.", answer: "The letter was written by Tom.",
        explain: "Write → written. После was нужна третья форма.",
        audioText: "The letter was written by Tom."
      },
      {
        id: "b1-04-e09", type: "listen", skill: "listening", check: false,
        prompt: "Что вы услышали?",
        audio: "listen.b1-04-e09", audioText: "The tickets are sold online.",
        options: ["The tickets are sold online.", "The tickets sell online.", "The tickets were sold online.", "The ticket is sold online."],
        answer: "The tickets are sold online.",
        explain: "The tickets are sold online — «Билеты продаются онлайн».",
        audioText: "The tickets are sold online."
      },
      {
        id: "b1-04-e10", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"],
        prompt: "The museum ___ by thousands of people every year.", options: ["is visited", "visits", "visited", "is visiting"], answer: "is visited",
        explain: "Музей не посещает сам — его посещают. Present Simple Passive: is visited.",
        audioText: "The museum is visited by thousands of people every year."
      },
      {
        id: "b1-04-e11",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Эти письма отправляют каждый понедельник.",
        answer: "These letters are sent every Monday.",
        hint: "Письма получают действие. Для Present Simple Passive используется are + V3.",
        explain: "Passive Voice используется, когда важно действие над объектом, а не тот, кто его выполняет. Present Simple Passive: am/is/are + V3."
      }
    
    ]
  }
]);
