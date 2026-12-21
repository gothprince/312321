/* Уровень C1 */
VERSTA_ADD_LESSONS([
  {
    id: "c1-01", level: "c1", module: "c1-m1",
    title: "Narrative Tenses",
    subtitle: "Рассказываем о прошлом точно",
    goal: "Могу выстроить последовательность событий в прошлом: past simple, past continuous, past perfect.",
    minutes: 10,
    theory: [
      {
        title: "Три времени для рассказа",
        text: "Past Simple — главные события по порядку. Past Continuous — фон и процесс. Past Perfect — то, что случилось раньше других событий.",
        formula: "Past Simple: V2 · Past Continuous: was/were + V-ing · Past Perfect: had + V3",
        bullets: [
          "When I arrived, she was cooking. (фон)",
          "She had already eaten. (раньше)",
          "Then we watched a film. (события по порядку)"
        ]
      },
      {
        title: "Past Perfect для «до»",
        text: "Если нужно показать, что действие закончилось до другого события, используем had + V3.",
        formula: "had + V3  (She had left before I arrived.)",
        bullets: [
          "He had left before I arrived.",
          "By the time we got there, the show had started."
        ]
      },
      {
        title: "Past Perfect Continuous",
        text: "Для длительного действия до другого события: had been + -ing.",
        formula: "had been + V-ing  (had been waiting)",
        bullets: [
          "She had been working for hours when I called.",
          "They had been waiting for 40 minutes."
        ]
      }
    ],
    examples: [
      { en: "The film had already started when we arrived.", ru: "Фильм уже начался, когда мы пришли.", note: "Раньше — had started, потом — arrived." },
      { en: "She had been living in Rome for five years before she moved.", ru: "Она жила в Риме пять лет, прежде чем переехала.", note: "Длительное действие до другого — had been living." },
      { en: "While he was driving, his phone rang.", ru: "Пока он вёл машину, зазвонил телефон.", note: "Процесс — was driving, событие — rang." }
    ],
    mistakes: [
      { wrong: "When I arrived, she cooked dinner.", right: "When I arrived, she was cooking dinner.", why: "Действие в момент прихода — процесс, нужен Past Continuous." },
      { wrong: "He left before I arrived, so I never saw him.", right: "He had left before I arrived, so I never saw him.", why: "Он ушёл раньше — до другого события, нужен Past Perfect." },
      { wrong: "She had been working there since 2015 when she retired.", right: "She had worked there since 2015 when she retired.", why: "С since для статичного факта обычно Past Perfect, не Continuous." }
    ],
    vocab: ["meanwhile", "eventually", "previously", "afterwards", "finally"],
    exercises: [
      { id: "c1-01-e01", type: "choice", skill: "grammar", prompt: "When I got home, my brother ___ a game.", options: ["played", "was playing", "has played", "had played"], answer: "was playing", hint: "Фон в прошлом — Past Continuous.", explain: "When I got home, my brother was playing a game." },
      { id: "c1-01-e02", type: "choice", skill: "grammar", prompt: "By the time we arrived, the concert ___.", options: ["started", "starts", "had started", "was starting"], answer: "had started", hint: "До другого события — Past Perfect.", explain: "By the time we arrived, the concert had started." },
      { id: "c1-01-e03", type: "gap", skill: "grammar", prompt: "She ___ (worked) for the company for ten years before she left.", answer: "had worked", hint: "Раньше другого события — had + V3.", explain: "She had worked for the company for ten years before she left." },
      { id: "c1-01-e04", type: "gap", skill: "grammar", prompt: "They ___ (walk) for hours when it started to rain.", answer: "had been walking", hint: "Длительное действие до события — had been + -ing.", explain: "They had been walking for hours when it started to rain." },
      { id: "c1-01-e05", type: "translate", skill: "grammar", prompt: "Она уже закончила работу, когда я позвонил.", answer: "She had already finished the work when I called.", hint: "Раньше — had finished, потом — called.", explain: "She had already finished the work when I called." },
      { id: "c1-01-e06", type: "build", skill: "grammar", prompt: "Соберите: «К тому времени как мы пришли, фильм начался».", words: ["By", "the", "time", "we", "arrived", "the", "film", "had", "started"], answer: "By the time we arrived the film had started.", hint: "Раньше — had started.", explain: "By the time we arrived, the film had started." },
      { id: "c1-01-e07", type: "fix", skill: "grammar", prompt: "He was knowing the answer all along.", answer: "He had known the answer all along.", hint: "Know — не длится, had known.", explain: "С know обычно простой/перфект, не Continuous." },
      { id: "c1-01-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "While she ___, the alarm went off.", options: ["slept", "was sleeping", "had slept", "sleeps"], answer: "was sleeping", hint: "Фон — Past Continuous.", explain: "While she was sleeping, the alarm went off." },
      { id: "c1-01-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "They ___ (wait) for an hour before the bus came.", answer: "had been waiting", hint: "Длительное действие до события.", explain: "They had been waiting for an hour before the bus came." },
      {
        id: "c1-01-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "К тому времени, как мы приехали, поезд уже ушёл.",
        answer: "By the time we arrived, the train had already left.",
        accept: ["By the time we got there, the train had already left."],
        hint: "Одно событие произошло раньше другого события в прошлом.",
        explain: "Past Perfect показывает, что поезд ушёл раньше нашего приезда. Past Simple описывает более позднее событие."
      }
    ]
  },
  {
    id: "c1-02", level: "c1", module: "c1-m1",
    title: "Inversion",
    subtitle: "Меняем порядок слов для выразительности",
    goal: "Могу использовать инверсию после отрицательных наречий и в условных предложениях.",
    minutes: 10,
    theory: [
      {
        title: "Инверсия после отрицательных наречий",
        text: "После never, hardly, rarely, not only, no sooner ставим вспомогательный глагол перед подлежащим.",
        bullets: [
          "Never have I seen such a view.",
          "Hardly had we left when it started to rain.",
          "Not only did she pass, she got the highest mark."
        ]
      },
      {
        title: "Инверсия в условиях",
        text: "В formal стиле if можно убрать и поставить глагол или had перед подлежащим.",
        bullets: [
          "Had I known, I would have told you.",
          "Should you need help, call us.",
          "Were I you, I would accept."
        ]
      },
      {
        title: "So / Such",
        text: "So + прилагательное или such + существительное в начале предложения требует инверсию.",
        bullets: [
          "So tired was she that she fell asleep.",
          "Such was his anger that he left."
        ]
      }
    ],
    examples: [
      { en: "Never have I seen such a beautiful sunset.", ru: "Никогда не видел такого красивого заката.", note: "Never + have + подлежащее." },
      { en: "No sooner had he sat down than the phone rang.", ru: "Не успел он сесть, как зазвонил телефон.", note: "No sooner had + подлежащее." },
      { en: "Had she studied more, she would have passed.", ru: "Если бы она занималась больше, она бы сдала.", note: "Условное без if — had + подлежащее." }
    ],
    mistakes: [
      { wrong: "Never I have seen such a view.", right: "Never have I seen such a view.", why: "После never вспомогательный глагол перед подлежащим." },
      { wrong: "If I knew, I would tell you. (in formal)", right: "Were I to know, I would tell you.", why: "Formal инверсия: were + подлежащее + to." },
      { wrong: "No sooner I had left than it rained.", right: "No sooner had I left than it rained.", why: "No sooner had + подлежащее." }
    ],
    vocab: ["barely", "hardly", "scarcely", "seldom", "rarely"],
    exercises: [
      { id: "c1-02-e01", type: "choice", skill: "grammar", prompt: "Never ___ such a delicious meal.", options: ["I have tasted", "have I tasted", "I tasted", "did I taste"], answer: "have I tasted", hint: "Never + have + подлежащее.", explain: "Never have I tasted such a delicious meal." },
      { id: "c1-02-e02", type: "choice", skill: "grammar", prompt: "Hardly ___ when the lights went out.", options: ["we had arrived", "had we arrived", "we arrived", "did we arrive"], answer: "had we arrived", hint: "Hardly had + подлежащее.", explain: "Hardly had we arrived when the lights went out." },
      { id: "c1-02-e03", type: "gap", skill: "grammar", prompt: "Not only ___ she (lose) her keys, she also missed the bus.", answer: "did she lose", hint: "Not only did + подлежащее + глагол.", explain: "Not only did she lose her keys, she also missed the bus." },
      { id: "c1-02-e04", type: "gap", skill: "grammar", prompt: "___ I known, I would have called you.", answer: "Had", hint: "Условное без if: Had + подлежащее + V3.", explain: "Had I known, I would have called you." },
      { id: "c1-02-e05", type: "translate", skill: "grammar", prompt: "Никогда не видел я такого умного студента.", answer: "Never have I seen such a clever student.", hint: "Never + have + подлежащее.", explain: "Never have I seen such a clever student." },
      { id: "c1-02-e06", type: "build", skill: "grammar", prompt: "Соберите: «Не успели мы выйти, как начался дождь».", words: ["Hardly", "had", "we", "left", "when", "it", "started", "to", "rain"], answer: "Hardly had we left when it started to rain.", hint: "Hardly had + подлежащее.", explain: "Hardly had we left when it started to rain." },
      { id: "c1-02-e07", type: "fix", skill: "grammar", prompt: "Not only he passed the exam, he got an A.", answer: "Not only did he pass the exam, he got an A.", hint: "Not only did + подлежащее.", explain: "Not only did he pass the exam, he got an A." },
      {
        id: "c1-02-e08",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "Что означает предложение «Never have I seen such a beautiful view»?",
        options: ["Я никогда не видел такого красивого вида.", "Я всегда вижу этот красивый вид.", "Я увидел этот вид только что.", "Я хотел бы увидеть этот вид снова."],
        answer: "Я никогда не видел такого красивого вида.",
        hint: "Never — «никогда». Инверсия усиливает отрицание, но смысл не меняет.",
        explain: "Инверсия после Never усиливает высказывание: «Никогда я не видел такого вида», то есть «Я никогда не видел такого красивого вида»."
      },
      { id: "c1-02-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "So tired ___ she that she fell asleep.", answer: "was", hint: "So + прил. + was + подлежащее.", explain: "So tired was she that she fell asleep." },
      { id: "c1-02-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Если бы я был на твоём месте, я бы согласился.", answer: "Were I you, I would accept.", hint: "Formal: were + подлежащее.", explain: "Were I you, I would accept." }
    ]
  },
  {
    id: "c1-03", level: "c1", module: "c1-m1",
    title: "Mixed Conditionals",
    subtitle: "Комбинируем время и условие",
    goal: "Могу строить смешанные условия: прошлое условие — настоящее следствие и наоборот.",
    minutes: 10,
    theory: [
      {
        title: "Смешанные условия",
        text: "Обычные условные связывают одно время. Mixed соединяют прошлое условие с настоящим результатом или настоящее условие с прошлым результатом.",
        bullets: [
          "If I had studied (past), I would be fluent now (present).",
          "If she were more careful (present), she wouldn't have broken it (past)."
        ]
      },
      {
        title: "Прошлое условие → настоящее следствие",
        text: "If + Past Perfect (had + V3), would + инфинитив.",
        formula: "If + had + V3, would + V1",
        bullets: [
          "If I had saved more, I would be rich now.",
          "If he had taken the job, he would live abroad."
        ]
      },
      {
        title: "Настоящее условие → прошлое следствие",
        text: "If + Past Simple, would have + V3.",
        formula: "If + V2, would have + V3",
        bullets: [
          "If she were organized, she wouldn't have lost the file.",
          "If I were braver, I would have spoken up."
        ]
      }
    ],
    examples: [
      { en: "If I had learned to drive, I would drive to work now.", ru: "Если бы я научился водить, я бы сейчас ездил на работу.", note: "Условие в прошлом, следствие в настоящем." },
      { en: "If he weren't so lazy, he would have finished.", ru: "Если бы он не был таким ленивым, он бы закончил.", note: "Свойство в настоящем, результат в прошлом." },
      { en: "If they had booked earlier, they would have a room now.", ru: "Если бы они забронировали раньше, у них сейчас была бы комната.", note: "Прошлое условие → настоящее следствие." }
    ],
    mistakes: [
      { wrong: "If I studied, I would be fluent now.", right: "If I had studied, I would be fluent now.", why: "Условие в прошлом — if + had + V3." },
      { wrong: "If she were careful, she didn't break it.", right: "If she were careful, she wouldn't have broken it.", why: "Прошлый результат — would have + V3." },
      { wrong: "If I had money now, I would have bought it yesterday.", right: "If I had money now, I would buy it.", why: "Настоящее условие → настоящее следствие, а не прошлое." }
    ],
    vocab: ["otherwise", "possibility", "assumption", "outcome", "coincidence"],
    exercises: [
      { id: "c1-03-e01", type: "choice", skill: "grammar", prompt: "If I ___ more careful, I wouldn't have made that mistake.", options: ["was", "had been", "were", "am"], answer: "had been", hint: "Прошлое условие — had + V3.", explain: "If I had been more careful, I wouldn't have made that mistake." },
      { id: "c1-03-e02", type: "choice", skill: "grammar", prompt: "If she ___ more organized, she would keep her desk tidy now.", options: ["had been", "is", "were", "has been"], answer: "were", hint: "Свойство в настоящем — were.", explain: "If she were more organized, she would keep her desk tidy now." },
      { id: "c1-03-e03", type: "gap", skill: "grammar", prompt: "If he ___ (save) more, he would have a house now.", answer: "had saved", hint: "Прошлое условие — had + V3.", explain: "If he had saved more, he would have a house now." },
      { id: "c1-03-e04", type: "gap", skill: "grammar", prompt: "If I were you, I ___ (not / miss) that chance last year.", answer: "wouldn't have missed", hint: "Настоящее условие → прошлый результат.", explain: "If I were you, I wouldn't have missed that chance last year." },
      { id: "c1-03-e05", type: "translate", skill: "grammar", prompt: "Если бы я знал её адрес, я бы сейчас написал ей.", answer: "If I knew her address, I would write to her now.", hint: "Настоящее условие → настоящее следствие.", explain: "If I knew her address, I would write to her now." },
      { id: "c1-03-e06", type: "build", skill: "grammar", prompt: "Соберите: «Если бы он пришёл раньше, он бы сейчас был здесь».", words: ["If", "he", "had", "come", "earlier", "he", "would", "be", "here", "now"], answer: "If he had come earlier he would be here now.", hint: "Прошлое условие → настоящее следствие.", explain: "If he had come earlier, he would be here now." },
      { id: "c1-03-e07", type: "fix", skill: "grammar", prompt: "If I had money, I would have bought it now.", answer: "If I had money, I would buy it now.", hint: "Настоящее следствие — would + инфинитив.", explain: "If I had money, I would buy it now." },
      { id: "c1-03-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "If he hadn't missed the train, he ___ at the meeting now.", options: ["would be", "would have been", "will be", "was"], answer: "would be", hint: "Прошлое условие → настоящее следствие.", explain: "If he hadn't missed the train, he would be at the meeting now." },
      { id: "c1-03-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "If she ___ (be) braver, she would have spoken up.", answer: "were", hint: "Свойство в настоящем — were.", explain: "If she were braver, she would have spoken up." },
      {
        id: "c1-03-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Если бы он был внимательнее, он бы не допустил эту ошибку вчера.",
        answer: "If he were more careful, he wouldn't have made that mistake yesterday.",
        accept: ["If he were more careful, he would not have made that mistake yesterday."],
        hint: "Условие описывает настоящее свойство, а результат — прошлое событие.",
        explain: "Это Mixed Conditional: if + Past Simple, would have + V3. Настоящее условие влияет на результат в прошлом."
      }
    ]
  },
  {
    id: "c1-04", level: "c1", module: "c1-m2",
    title: "Cleft Sentences",
    subtitle: "Выделяем важное в предложении",
    goal: "Могу выделить главное с помощью It is… that/who, What… is и конструкции с all.",
    minutes: 10,
    theory: [
      {
        title: "It was … that/who",
        text: "Чтобы выделить человека или предмет: It was/who + выделенная часть + that/who + остальное.",
        bullets: [
          "It was Alice who called me.",
          "It was the rain that delayed us."
        ]
      },
      {
        title: "What … is",
        text: "Чтобы выделить действие: What + подлежащее + делать + be + важное.",
        bullets: [
          "What I need is a break.",
          "What she said surprised everyone."
        ]
      },
      {
        title: "Слово all",
        text: "All + that/относительное местоимение можно опустить в значении «всё, что».",
        bullets: [
          "All (that) I want is some peace.",
          "All she did was laugh."
        ]
      }
    ],
    examples: [
      { en: "It was the manager who approved the plan.", ru: "Именно менеджер одобрил план.", note: "Выделяем менеджера." },
      { en: "What I really enjoy is travelling.", ru: "Что мне действительно нравится — это путешествовать.", note: "What … is + действие." },
      { en: "All I need is a good night's sleep.", ru: "Всё, что мне нужно, — это хороший сон.", note: "All (that) I need is…" }
    ],
    mistakes: [
      { wrong: "It was Alice who she called me.", right: "It was Alice who called me.", why: "Не нужно второе подлежащее." },
      { wrong: "What I need is a break.", right: "What I need is a break.", why: "Корректно, акцент на действии." },
      { wrong: "All what I want is freedom.", right: "All I want is freedom.", why: "После all относительное that опускается; what не используется." }
    ],
    vocab: ["emphasis", "highlight", "focus", "crucial", "priority"],
    exercises: [
      { id: "c1-04-e01", type: "choice", skill: "grammar", prompt: "It was my brother ___ broke the vase.", options: ["which", "who", "what", "whose"], answer: "who", hint: "Человек — who.", explain: "It was my brother who broke the vase." },
      { id: "c1-04-e02", type: "choice", skill: "grammar", prompt: "___ I appreciate most is honesty.", options: ["It", "That", "What", "All what"], answer: "What", hint: "Выделяем действие/объект: What … is.", explain: "What I appreciate most is honesty." },
      { id: "c1-04-e03", type: "gap", skill: "grammar", prompt: "It was in Paris ___ they first met.", answer: "that", hint: "Выделяем место: that.", explain: "It was in Paris that they first met." },
      { id: "c1-04-e04", type: "gap", skill: "grammar", prompt: "All I want ___ some quiet time.", answer: "is", hint: "All I want is…", explain: "All I want is some quiet time." },
      { id: "c1-04-e05", type: "translate", skill: "grammar", prompt: "Именно погода испортила наш день.", answer: "It was the weather that ruined our day.", hint: "It was … that + остальное.", explain: "It was the weather that ruined our day." },
      { id: "c1-04-e06", type: "build", skill: "grammar", prompt: "Соберите: «Что мне нравится — это тишина».", words: ["What", "I", "like", "is", "silence"], answer: "What I like is silence.", hint: "What … is + важное.", explain: "What I like is silence." },
      { id: "c1-04-e07", type: "fix", skill: "grammar", prompt: "It was the bus which she missed.", answer: "It was the bus that she missed.", hint: "Для вещи обычно that/which; здесь that.", explain: "It was the bus that she missed." },
  { id: "c1-04-e08", type: "choice", skill: "grammar", check: true,
  assesses: ["meaning"], prompt: "В предложении «What surprised everyone was his calmness» что именно выделено?", options: ["его спокойствие", "все люди", "удивление", "он сам"], answer: "его спокойствие", hint: "Конструкция What … was выделяет то, что стоит после was.", explain: "Cleft sentence «What surprised everyone was his calmness» выделяет именно его спокойствие как причину удивления." },
      { id: "c1-04-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "It ___ my colleague who suggested the idea.", answer: "was", hint: "It was … who.", explain: "It was my colleague who suggested the idea." },
      { id: "c1-04-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Всё, что она сделала, — это улыбнулась.", answer: "All she did was smile.", hint: "All + подлежащее + did + was + инфинитив.", explain: "All she did was smile." }
    ]
  },
  {
    id: "c1-05", level: "c1", module: "c1-m2",
    title: "Hedging and Vagueness",
    subtitle: "Смягчаем и уточняем высказывания",
    goal: "Могу смягчать категоричные утверждения и говорить о вероятности без резкости.",
    minutes: 10,
    theory: [
      {
        title: "Зачем смягчать",
        text: "В академической и деловой речи прямое «It is wrong» звучит резко. Используем seems, tends to, I'd say, arguably.",
        bullets: [
          "It seems that the data are incomplete.",
          "This tends to happen in winter.",
          "I'd say the results are promising."
        ]
      },
      {
        title: "Модальные слова вероятности",
        text: "might, may, could, perhaps, possibly снижают уверенность.",
        bullets: [
          "The project may be delayed.",
          "This could be due to a technical issue."
        ]
      },
      {
        title: "Приблизительность",
        text: "sort of, kind of, roughly, about, or so делают речь менее формальной, в разговорной речи — естественной.",
        bullets: [
          "We have roughly twenty minutes.",
          "It's kind of complicated."
        ]
      }
    ],
    examples: [
      { en: "The results seem to suggest a clear pattern.", ru: "Результаты, похоже, указывают на ясную закономерность.", note: "Seem to смягчает утверждение." },
      { en: "This could be a sign of a bigger problem.", ru: "Это может быть признаком более серьёзной проблемы.", note: "Could + be для вероятности." },
      { en: "It's roughly a ten-minute walk.", ru: "Это примерно десятиминутная прогулка.", note: "Roughly — приблизительно." }
    ],
    mistakes: [
      { wrong: "This is definitely the only reason.", right: "This is arguably the main reason.", why: "В дискуссии лучше смягчить: arguably, may be." },
      { wrong: "He is completely wrong.", right: "He may have a point, but…", why: "Мягче указать на частичное несогласие." },
      { wrong: "We have exactly 20 minutes.", right: "We have about 20 minutes.", why: "About/or so — естественная приблизительность." }
    ],
    vocab: ["arguably", "roughly", "apparently", "presumably", "somewhat"],
    exercises: [
      { id: "c1-05-e01", type: "choice", skill: "grammar", prompt: "The situation ___ to be improving.", options: ["seems", "seem", "is seeming", "seemed to"], answer: "seems", hint: "Seem + to + инфинитив.", explain: "The situation seems to be improving." },
      { id: "c1-05-e02", type: "choice", skill: "grammar", prompt: "This ___ be due to a simple error.", options: ["must", "might", "needn't", "shall"], answer: "might", hint: "Снижаем уверенность.", explain: "This might be due to a simple error." },
      { id: "c1-05-e03", type: "gap", skill: "grammar", prompt: "It's ___ (roughly) ten minutes from here.", answer: "roughly", hint: "Приблизительно — roughly/about.", explain: "It's roughly ten minutes from here." },
      { id: "c1-05-e04", type: "gap", skill: "grammar", prompt: "___ speaking, the plan is solid.", answer: "Generally", hint: "Generally speaking — в целом.", explain: "Generally speaking, the plan is solid." },
      { id: "c1-05-e05", type: "translate", skill: "grammar", prompt: "Похоже, это лучшее решение.", answer: "This seems to be the best solution.", hint: "Seem + to be.", explain: "This seems to be the best solution." },
      { id: "c1-05-e06", type: "build", skill: "grammar", prompt: "Соберите: «Это, возможно, займёт около часа».", words: ["This", "might", "take", "roughly", "an", "hour"], answer: "This might take roughly an hour.", hint: "Might + глагол, roughly + время.", explain: "This might take roughly an hour." },
      { id: "c1-05-e07", type: "fix", skill: "grammar", prompt: "He is definitely the only candidate.", answer: "He is arguably the strongest candidate.", hint: "Смягчаем: arguably.", explain: "He is arguably the strongest candidate." },
      { id: "c1-05-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "It's ___ of a long story.", options: ["kind", "sortly", "rough", "some"], answer: "kind", hint: "Kind of — разговорное смягчение.", explain: "It's kind of a long story." },
      { id: "c1-05-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "The delay was ___ (apparent) due to bad weather.", answer: "apparently", hint: "Apparently — по-видимому.", explain: "The delay was apparently due to bad weather." },
      { id: "c1-05-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Я бы сказал, что цена немного завышена.", answer: "I'd say the price is somewhat overpriced.", hint: "I'd say + somewhat.", explain: "I'd say the price is somewhat overpriced." }
    ]
  }
]);