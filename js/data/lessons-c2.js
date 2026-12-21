/* Уровень C2 */
VERSTA_ADD_LESSONS([
  {
    id: "c2-01", level: "c2", module: "c2-m1",
    title: "Subjunctive",
    subtitle: "Сослагательное наклонение в формальной речи",
    goal: "Могу использовать сослагательное наклонение после recommend, insist, suggest и в формальных конструкциях.",
    minutes: 10,
    theory: [
      {
        title: "Что такое subjunctive",
        text: "После глаголов требования и предложения (recommend, insist, suggest, demand) в формальном стиле используется базовая форма глагола (без to, без -s).",
        bullets: [
          "I recommend that she see a doctor.",
          "They insisted that he stay.",
          "It is important that everyone be on time."
        ]
      },
      {
        title: "Где ещё встречается",
        text: "В устойчивых фразах: God save the Queen; if I were you; as it were.",
        bullets: [
          "If I were you, I would apologize.",
          "It is essential that the file be saved."
        ]
      },
      {
        title: "Русский эквивалент",
        text: "По-русски часто звучит как «чтобы + глагол»: Я настаиваю, чтобы она пришла.",
        bullets: [
          "The board demanded that he resign.",
          "She requested that the documents be ready."
        ]
      }
    ],
    examples: [
      { en: "The committee insists that every member vote.", ru: "Комитет настаивает, чтобы каждый член проголосовал.", note: "Vote — базовая форма без -s." },
      { en: "It is vital that the data be checked twice.", ru: "Крайне важно, чтобы данные были проверены дважды.", note: "Be — базовая форма." },
      { en: "If I were you, I would accept.", ru: "На твоём месте я бы согласился.", note: "Were в сослагательном, а не was." }
    ],
    mistakes: [
      { wrong: "I recommend that she sees a doctor.", right: "I recommend that she see a doctor.", why: "После recommend — базовая форма: see." },
      { wrong: "It is essential that he is there.", right: "It is essential that he be there.", why: "Formal: be, а не is." },
      { wrong: "If I was you, I would go.", right: "If I were you, I would go.", why: "В сослагательном наклонении — were." }
    ],
    vocab: ["insist", "demand", "essential", "urgency", "mandate"],
    exercises: [
      { id: "c2-01-e01", type: "choice", skill: "grammar", prompt: "I suggest that she ___ earlier.", options: ["arrives", "arrive", "arrived", "has arrived"], answer: "arrive", hint: "Базовая форма после suggest.", explain: "I suggest that she arrive earlier." },
      { id: "c2-01-e02", type: "choice", skill: "grammar", prompt: "They demanded that he ___ his seat.", options: ["leaves", "leave", "left", "has left"], answer: "leave", hint: "Demand + базовая форма.", explain: "They demanded that he leave his seat." },
      { id: "c2-01-e03", type: "gap", skill: "grammar", prompt: "It is vital that the report ___ (be) ready by noon.", answer: "be", hint: "Vital + be.", explain: "It is vital that the report be ready by noon." },
      { id: "c2-01-e04", type: "gap", skill: "grammar", prompt: "I insist that he ___ (apologize).", answer: "apologize", hint: "Базовая форма.", explain: "I insist that he apologize." },
      { id: "c2-01-e05", type: "translate", skill: "grammar", prompt: "Я рекомендую, чтобы она поговорила с врачом.", answer: "I recommend that she speak to a doctor.", hint: "Recommend + базовая форма.", explain: "I recommend that she speak to a doctor." },
      { id: "c2-01-e06", type: "build", skill: "grammar", prompt: "Соберите: «Важно, чтобы все были вовремя».", words: ["It", "is", "important", "that", "everyone", "be", "on", "time"], answer: "It is important that everyone be on time.", hint: "Important + that + be.", explain: "It is important that everyone be on time." },
      { id: "c2-01-e07", type: "fix", skill: "grammar", prompt: "She insisted that he takes a break.", answer: "She insisted that he take a break.", hint: "Базовая форма: take.", explain: "She insisted that he take a break." },
      { id: "c2-01-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "If I ___ you, I would stay calm.", options: ["was", "were", "am", "is"], answer: "were", hint: "Сослагательное: were.", explain: "If I were you, I would stay calm." },
      { id: "c2-01-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "The manager requested that the files ___ (be) sent immediately.", answer: "be", hint: "Request + be.", explain: "The manager requested that the files be sent immediately." },
      { id: "c2-01-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Настаиваю, чтобы он пришёл вовремя.", answer: "I insist that he come on time.", hint: "Insist + базовая форма.", explain: "I insist that he come on time." }
    ]
  },
  {
    id: "c2-02", level: "c2", module: "c2-m1",
    title: "Ellipsis and Substitution",
    subtitle: "Сокращаем без потери смысла",
    goal: "Могу опускать повторяющиеся слова и заменять их so, one, do/does.",
    minutes: 10,
    theory: [
      {
        title: "Эллипсис",
        text: "Повторяющуюся часть предложения можно опустить, если смысл понятен из контекста.",
        bullets: [
          "I like tea, and she likes tea too → I like tea, and she does too.",
          "He can swim, and I can swim → He can swim, and I can too."
        ]
      },
      {
        title: "Замена so / not",
        text: "so заменяет утвердительную мысль, not — отрицательную.",
        bullets: [
          "Is it true? — I think so.",
          "Will it rain? — I hope not."
        ]
      },
      {
        title: "one / ones",
        text: "one заменяет исчисляемое существительное, ones — множественное.",
        bullets: [
          "I need a pen. Do you have one?",
          "I prefer the green ones."
        ]
      }
    ],
    examples: [
      { en: "She speaks French, and her brother does too.", ru: "Она говорит по-французски, и её брат тоже.", note: "Does too вместо speaks French." },
      { en: "Will he come? — I hope so.", ru: "Он придёт? — Надеюсь.", note: "So вместо утверждения." },
      { en: "These shoes are nice, but I want the black ones.", ru: "Эти туфли хорошие, но я хочу чёрные.", note: "Ones заменяет shoes." }
    ],
    mistakes: [
      { wrong: "She likes jazz, and I like.", right: "She likes jazz, and I do too.", why: "Do too вместо повтора like." },
      { wrong: "Will it work? — I hope it.", right: "Will it work? — I hope so.", why: "so после hope." },
      { wrong: "I need some paper; do you have one?", right: "I need some paper; do you have any?", why: "Paper неисчисляемое — any, не one." }
    ],
    vocab: ["omit", "replace", "substitute", "refer", "context"],
    exercises: [
      { id: "c2-02-e01", type: "choice", skill: "grammar", prompt: "He can drive, and she ___ too.", options: ["can", "does", "drives", "is"], answer: "can", hint: "Модальный повтор.", explain: "He can drive, and she can too." },
      { id: "c2-02-e02", type: "choice", skill: "grammar", prompt: "They enjoyed it, and we ___ too.", options: ["did", "do", "enjoyed", "were"], answer: "did", hint: "Прошедшее — did too.", explain: "They enjoyed it, and we did too." },
      { id: "c2-02-e03", type: "gap", skill: "grammar", prompt: "Is the meeting tomorrow? — I think ___.", answer: "so", hint: "So заменяет утверждение.", explain: "I think so." },
      { id: "c2-02-e04", type: "gap", skill: "grammar", prompt: "Which cake do you want? — The chocolate ___.", answer: "one", hint: "one для ед. числа.", explain: "The chocolate one." },
      { id: "c2-02-e05", type: "translate", skill: "grammar", prompt: "Она работает в банке, и я тоже.", answer: "She works in a bank, and I do too.", hint: "Do too.", explain: "She works in a bank, and I do too." },
      { id: "c2-02-e06", type: "build", skill: "grammar", prompt: "Соберите: «Он устал, и я тоже».", words: ["He", "is", "tired", "and", "I", "am", "too"], answer: "He is tired and I am too.", hint: "am too.", explain: "He is tired, and I am too." },
      { id: "c2-02-e07", type: "fix", skill: "grammar", prompt: "Will she help? — I hope it.", answer: "Will she help? — I hope so.", hint: "Hope + so.", explain: "I hope so." },
      { id: "c2-02-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "I don't like this one; show me ___ .", options: ["other", "another", "ones", "one other"], answer: "another", hint: "Другой — another.", explain: "Show me another." },
      {
        id: "c2-02-e09",
        type: "gap",
        skill: "grammar",
        check: true,
        assesses: ["form"],
        prompt: "She sings well, and her sister ___ too.",
        answer: "does",
        hint: "Замени повторение sings well вспомогательным глаголом.",
        explain: "Does заменяет повторяющуюся конструкцию sings well. She sings well, and her sister does too."
      },
      { id: "c2-02-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Купи зелёные яблоки, а не красные.", answer: "Buy the green apples, not the red ones.", hint: "Ones заменяет apples.", explain: "Buy the green apples, not the red ones." }
    ]
  },
  {
    id: "c2-03", level: "c2", module: "c2-m1",
    title: "Phrasal Verbs in Style",
    subtitle: "Фразовые глаголы в формальном и разговорном стиле",
    goal: "Могу выбирать между фразовыми и однословными глаголами по стилю речи.",
    minutes: 10,
    theory: [
      {
        title: "Разговорный и формальный",
        text: "Фразовые глаголы естественны в разговоре, но в официальных текстах часто заменяются однословными синонимами.",
        bullets: [
          "put off → postpone",
          "find out → discover",
          "give up → abandon",
          "carry out → conduct"
        ]
      },
      {
        title: "Разделяемые и нет",
        text: "Некоторые фразовые глаголы разделяются местоимением: turn it on; но look after it (не разделяется).",
        bullets: [
          "Could you turn the light on? / turn it on.",
          "She looks after her brother. (не looks her brother after)"
        ]
      },
      {
        title: "Стиль",
        text: "В письме, отчёте и эссе используем формальные варианты; в разговоре — фразовые.",
        bullets: [
          "The company carried out a survey. (formal)",
          "We found out the truth. (conversational)"
        ]
      }
    ],
    examples: [
      { en: "We need to cut down on expenses.", ru: "Нам нужно сократить расходы.", note: "Cut down on — сокращать." },
      { en: "The committee called off the meeting.", ru: "Комитет отменил встречу.", note: "Call off — отменять." },
      { en: "She brought up an interesting point.", ru: "Она подняла интересный вопрос.", note: "Bring up — поднимать тему." }
    ],
    mistakes: [
      { wrong: "The meeting was put off by the manager.", right: "The meeting was postponed by the manager.", why: "В формальном контексте лучше postpone." },
      { wrong: "She looked her brother after.", right: "She looked after her brother.", why: "look after не разделяется." },
      { wrong: "He gave it up the idea.", right: "He gave up the idea.", why: "give up + объект; it не вставляется между частями." }
    ],
    vocab: ["postpone", "abandon", "conduct", "discover", "expand"],
    exercises: [
      { id: "c2-03-e01", type: "choice", skill: "grammar", prompt: "The event was ___ because of the storm.", options: ["called out", "called off", "called on", "called up"], answer: "called off", hint: "Call off — отменять.", explain: "The event was called off because of the storm." },
      { id: "c2-03-e02", type: "choice", skill: "grammar", prompt: "We need to ___ with a decision.", options: ["come up", "come on", "come by", "come across"], answer: "come up", hint: "Come up with — придумать.", explain: "We need to come up with a decision." },
      { id: "c2-03-e03", type: "gap", skill: "grammar", prompt: "She ___ up the topic during lunch.", answer: "brought", hint: "Bring up — поднять тему.", explain: "She brought up the topic during lunch." },
      { id: "c2-03-e04", type: "gap", skill: "grammar", prompt: "The company carried ___ a full review.", answer: "out", hint: "Carry out — проводить.", explain: "The company carried out a full review." },
      { id: "c2-03-e05", type: "translate", skill: "grammar", prompt: "Мы отложили встречу до понедельника.", answer: "We put off the meeting until Monday.", hint: "Put off — откладывать.", explain: "We put off the meeting until Monday." },
      { id: "c2-03-e06", type: "translate", skill: "grammar", prompt: "Формально: компания провела опрос.", answer: "The company conducted a survey.", hint: "Conduct — провести.", explain: "The company conducted a survey." },
      { id: "c2-03-e07", type: "fix", skill: "grammar", prompt: "She looked her sister after with great care.", answer: "She looked after her sister with great care.", hint: "look after не разделяется.", explain: "She looked after her sister." },
      { id: "c2-03-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "He ___ the offer because it was unfair.", options: ["turned down", "turned off", "turned up", "turned over"], answer: "turned down", hint: "Turn down — отклонять.", explain: "He turned down the offer." },
{ id: "c2-03-e09", type: "gap", skill: "grammar", check: true,
  assesses: ["form"], prompt: "They ___ the meeting because of the storm. (call)", answer: "called off", hint: "Call off — отменить. Здесь Past Simple.", explain: "Called off — Past Simple от фразового глагола call off (отменить)." },
      {
        id: "c2-03-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Мы выяснили, что в отчёте была ошибка.",
        answer: "We found out that there was a mistake in the report.",
        accept: ["We found out there was a mistake in the report."],
        hint: "После find out можно использовать that + придаточное предложение.",
        explain: "Find out that используется для передачи полученной информации. Нельзя использовать find out a mistake в данном значении."
      }
    ]
  },
  {
    id: "c2-04", level: "c2", module: "c2-m2",
    title: "Collocations and Idioms",
    subtitle: "Устойчивые сочетания и идиомы",
    goal: "Могу использовать устойчивые сочетания и идиомы естественно.",
    minutes: 10,
    theory: [
      {
        title: "Коллокации",
        text: "Слова, которые сочетаются «по привычке»: make a decision, take a risk, heavy rain, strong coffee.",
        bullets: [
          "She made a difficult decision.",
          "We took a big risk.",
          "It was heavy rain, not strong rain."
        ]
      },
      {
        title: "Идиомы",
        text: "Выражения с непрямым смыслом: break the ice, piece of cake, hit the nail on the head.",
        bullets: [
          "The game was a piece of cake.",
          "He hit the nail on the head."
        ]
      },
      {
        title: "Глагол + предлог",
        text: "Устойчивые пары: depend on, agree with, apply for, responsible for.",
        bullets: [
          "It depends on the weather.",
          "I agree with you."
        ]
      }
    ],
    examples: [
      { en: "She made a strong impression on everyone.", ru: "Она произвела сильное впечатление на всех.", note: "make an impression — устойчивое." },
      { en: "Don't take what he says seriously.", ru: "Не принимай всерьёз то, что он говорит.", note: "take seriously." },
      { en: "It's not rocket science.", ru: "Это не ракетостроение.", note: "Идиома: это несложно." }
    ],
    mistakes: [
      { wrong: "We made a fault.", right: "We made a mistake.", why: "Со mistake: make, не do." },
      { wrong: "It was strong rain.", right: "It was heavy rain.", why: "С rain — heavy." },
      { wrong: "I agree to you.", right: "I agree with you.", why: "agree with + человек." }
    ],
    vocab: ["impression", "decision", "risk", "responsibility", "opportunity"],
    exercises: [
      { id: "c2-04-e01", type: "choice", skill: "grammar", prompt: "She took a big ___ by investing.", options: ["danger", "risk", "fault", "loss"], answer: "risk", hint: "Take a risk.", explain: "She took a big risk by investing." },
      { id: "c2-04-e02", type: "choice", skill: "grammar", prompt: "We need to ___ a decision soon.", options: ["do", "make", "take", "give"], answer: "make", hint: "Make a decision.", explain: "We need to make a decision soon." },
      { id: "c2-04-e03", type: "gap", skill: "grammar", prompt: "It was ___ rain all night.", answer: "heavy", hint: "Heavy rain.", explain: "It was heavy rain all night." },
      { id: "c2-04-e04", type: "gap", skill: "grammar", prompt: "I completely agree ___ you.", answer: "with", hint: "Agree with.", explain: "I completely agree with you." },
      { id: "c2-04-e05", type: "translate", skill: "grammar", prompt: "Это было несложно.", answer: "It was a piece of cake.", hint: "Идиома piece of cake.", explain: "It was a piece of cake." },
      { id: "c2-04-e06", type: "translate", skill: "grammar", prompt: "Она произвела на меня сильное впечатление.", answer: "She made a strong impression on me.", hint: "Make an impression on.", explain: "She made a strong impression on me." },
      { id: "c2-04-e07", type: "fix", skill: "grammar", prompt: "He did a mistake in the test.", answer: "He made a mistake in the test.", hint: "Make a mistake.", explain: "He made a mistake in the test." },
      { id: "c2-04-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["form"], prompt: "He's responsible ___ the project.", options: ["for", "of", "to", "at"], answer: "for", hint: "Responsible for.", explain: "He's responsible for the project." },
      {
        id: "c2-04-e09",
        type: "choice",
        skill: "grammar",
        check: true,
        assesses: ["meaning"],
        prompt: "What does the idiom 'hit the nail on the head' mean?",
        options: ["To describe exactly what is causing a situation or problem.", "To make a careless mistake.", "To avoid answering a question.", "To work very slowly."],
        answer: "To describe exactly what is causing a situation or problem.",
        hint: "Это идиома. Её значение не нужно понимать буквально.",
        explain: "Hit the nail on the head означает точно определить суть ситуации или сказать что-то совершенно верное."
      },
      {
        id: "c2-04-e10",
        type: "translate",
        skill: "grammar",
        check: true,
        assesses: ["use"],
        prompt: "Она приняла важное решение после разговора.",
        answer: "She made an important decision after the conversation.",
        hint: "Устойчивое сочетание: make a decision.",
        explain: "Make a decision — правильная английская коллокация. В английском нельзя буквально переводить «делать решение» как do a decision."
      }
    ]
  },
  {
    id: "c2-05", level: "c2", module: "c2-m2",
    title: "Register and Formality",
    subtitle: "Меняем стиль речи по ситуации",
    goal: "Могу выбирать регистр: разговорный, нейтральный или формальный.",
    minutes: 10,
    theory: [
      {
        title: "Три регистра",
        text: "Formal — документы и письма; neutral — новости и деловая переписка; informal — разговор с друзьями.",
        bullets: [
          "Formal: We regret to inform you…",
          "Neutral: We are sorry to tell you…",
          "Informal: Sorry, but…"
        ]
      },
      {
        title: "Формальные слова",
        text: "Заменители: ask → request; get → receive; tell → inform; show → demonstrate.",
        bullets: [
          "Please inform us as soon as possible.",
          "We request your immediate attention."
        ]
      },
      {
        title: "Сокращения и фразы",
        text: "В формальном стиле избегаем сокращений (don't → do not) и разговорных вводных.",
        bullets: [
          "Do not hesitate to contact us.",
          "I would appreciate your response."
        ]
      }
    ],
    examples: [
      { en: "Please be informed that the office is closed.", ru: "Просим вас учесть, что офис закрыт.", note: "Be informed — формально." },
      { en: "Could you send it to me asap?", ru: "Скинь мне это как можно скорее.", note: "asap — разговорное." },
      { en: "We would appreciate a quick reply.", ru: "Будем признательны за быстрый ответ.", note: "Formal: would appreciate." }
    ],
    mistakes: [
      { wrong: "Please get our letter.", right: "Please receive our letter.", why: "Receive формальнее get." },
      { wrong: "I wanna say thanks.", right: "I would like to express my gratitude.", why: "В официальном письме — полная форма." },
      { wrong: "Don't talk to me like that.", right: "Please refrain from addressing me in that manner.", why: "Контекст зависит; в формальном — refrain." }
    ],
    vocab: ["inform", "gratitude", "appreciate", "sincerity", "courtesy"],
    exercises: [
      { id: "c2-05-e01", type: "choice", skill: "grammar", prompt: "We ___ to inform you about a change.", options: ["wanna", "regret", "wanna to", "are wanting"], answer: "regret", hint: "Regret to inform — формально.", explain: "We regret to inform you about a change." },
      { id: "c2-05-e02", type: "choice", skill: "grammar", prompt: "Please ___ us your feedback.", options: ["get", "receive", "send", "give to"], answer: "send", hint: "Send — нейтрально и формально.", explain: "Please send us your feedback." },
      { id: "c2-05-e03", type: "gap", skill: "grammar", prompt: "I would ___ your prompt response.", answer: "appreciate", hint: "Would appreciate.", explain: "I would appreciate your prompt response." },
      { id: "c2-05-e04", type: "gap", skill: "grammar", prompt: "Мы просим вас сообщить заранее. — Please ___ us in advance.", answer: "inform", hint: "Inform — формально.", explain: "Please inform us in advance." },
      { id: "c2-05-e05", type: "translate", skill: "grammar", prompt: "Формально: просим вас предоставить документы.", answer: "We request that you provide the documents.", hint: "Request + provide.", explain: "We request that you provide the documents." },
      { id: "c2-05-e06", type: "build", skill: "grammar", prompt: "Соберите формальную фразу: «Будем признательны за быстрый ответ».", words: ["We", "would", "appreciate", "an", "early", "reply"], answer: "We would appreciate an early reply.", hint: "Would appreciate + early reply.", explain: "We would appreciate an early reply." },
      { id: "c2-05-e07", type: "fix", skill: "grammar", prompt: "Don't hesitate to call us. (formal)", answer: "Do not hesitate to contact us.", hint: "Формально — полная форма, contact.", explain: "Do not hesitate to contact us." },
      { id: "c2-05-e08", type: "choice", skill: "grammar", check: true,
        assesses: ["meaning"], prompt: "Выберите формальный вариант: «сообщить»", options: ["let know", "inform", "tell about", "say"], answer: "inform", hint: "Inform — формально.", explain: "inform = сообщить (formal)." },
      { id: "c2-05-e09", type: "gap", skill: "grammar", check: true,
        assesses: ["form"], prompt: "I would like to express my deep ___.", answer: "gratitude", hint: "Gratitude — благодарность.", explain: "I would like to express my deep gratitude." },
      { id: "c2-05-e10", type: "translate", skill: "grammar", check: true,
        assesses: ["use"], prompt: "Формально: сожалеем, что не можем помочь.", answer: "We regret that we are unable to help.", hint: "Regret + unable.", explain: "We regret that we are unable to help." }
    ]
  }
]);