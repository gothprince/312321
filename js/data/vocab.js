/* Верста — словарь курса: 75 единиц */
(function () {
  "use strict";
  var words = [
    { id: "hello", word: "hello", translation: "привет", transcription: "/həˈləʊ/", pos: "междометие", example: "Hello! Nice to meet you.", exampleRu: "Привет! Приятно познакомиться.", category: "Знакомство и люди", level: "a1", accept: ["hi"] },
    { id: "name", word: "name", translation: "имя", transcription: "/neɪm/", pos: "существительное", example: "My name is Anna.", exampleRu: "Меня зовут Анна.", category: "Знакомство и люди", level: "a1", note: "My name is… — буквально «моё имя есть…»." },
    { id: "friend", word: "friend", translation: "друг", transcription: "/frend/", pos: "существительное", example: "Tom is my best friend.", exampleRu: "Том — мой лучший друг.", category: "Знакомство и люди", level: "a1" },
    { id: "student", word: "student", translation: "студент", transcription: "/ˈstjuːdənt/", pos: "существительное", example: "She is a student at university.", exampleRu: "Она студентка университета.", category: "Знакомство и люди", level: "a1" },
    { id: "teacher", word: "teacher", translation: "учитель", transcription: "/ˈtiːtʃə/", pos: "существительное", example: "Our teacher speaks English.", exampleRu: "Наш учитель говорит по-английски.", category: "Знакомство и люди", level: "a1" },

    { id: "apple", word: "apple", translation: "яблоко", transcription: "/ˈæpl/", pos: "существительное", example: "I eat an apple every day.", exampleRu: "Я ем яблоко каждый день.", category: "Еда", level: "a1" },
    { id: "book", word: "book", translation: "книга", transcription: "/bʊk/", pos: "существительное", example: "This book is very interesting.", exampleRu: "Эта книга очень интересная.", category: "Учёба и работа", level: "a1", note: "Book — ещё и глагол «бронировать»: to book a table." },
    { id: "box", word: "box", translation: "коробка", transcription: "/bɒks/", pos: "существительное", example: "The box is on the table.", exampleRu: "Коробка на столе.", category: "Дом и город", level: "a1" },
    { id: "child", word: "child", translation: "ребёнок", transcription: "/tʃaɪld/", pos: "существительное", example: "The child is playing in the garden.", exampleRu: "Ребёнок играет в саду.", category: "Знакомство и люди", level: "a1", accept: ["kid"], note: "Множественное число — children." },
    { id: "city", word: "city", translation: "город", transcription: "/ˈsɪti/", pos: "существительное", example: "Moscow is a big city.", exampleRu: "Москва — большой город.", category: "Дом и город", level: "a1" },

    { id: "work", word: "work", translation: "работать", transcription: "/wɜːk/", pos: "глагол", example: "I work in an office.", exampleRu: "Я работаю в офисе.", category: "Учёба и работа", level: "a1", note: "Work — также существительное «работа»." },
    { id: "live", word: "live", translation: "жить", transcription: "/lɪv/", pos: "глагол", example: "They live in a small town.", exampleRu: "Они живут в маленьком городе.", category: "Быт", level: "a1" },
    { id: "study", word: "study", translation: "учиться", transcription: "/ˈstʌdi/", pos: "глагол", example: "I study English every day.", exampleRu: "Я изучаю английский каждый день.", category: "Учёба и работа", level: "a1", note: "Study — и «изучать», и «учиться»." },
    { id: "like", word: "like", translation: "нравиться", transcription: "/laɪk/", pos: "глагол", example: "I like coffee in the morning.", exampleRu: "Я люблю кофе по утрам.", category: "Чувства", level: "a1", note: "Like — ещё «похожий»: He is like his father." },
    { id: "morning", word: "morning", translation: "утро", transcription: "/ˈmɔːnɪŋ/", pos: "существительное", example: "I drink tea every morning.", exampleRu: "Я пью чай каждое утро.", category: "Время", level: "a1", note: "In the morning — утром." },

    { id: "always", word: "always", translation: "всегда", transcription: "/ˈɔːlweɪz/", pos: "наречие", example: "She always arrives on time.", exampleRu: "Она всегда приходит вовремя.", category: "Время", level: "a1" },
    { id: "usually", word: "usually", translation: "обычно", transcription: "/ˈjuːʒuəli/", pos: "наречие", example: "We usually have lunch at one.", exampleRu: "Мы обычно обедаем в час.", category: "Время", level: "a1" },
    { id: "never", word: "never", translation: "никогда", transcription: "/ˈnevə/", pos: "наречие", example: "He never drinks coffee.", exampleRu: "Он никогда не пьёт кофе.", category: "Время", level: "a1" },
    { id: "sometimes", word: "sometimes", translation: "иногда", transcription: "/ˈsʌmtaɪmz/", pos: "наречие", example: "Sometimes I walk to work.", exampleRu: "Иногда я хожу на работу пешком.", category: "Время", level: "a1" },
    { id: "early", word: "early", translation: "рано", transcription: "/ˈɜːli/", pos: "наречие", example: "I get up early on weekdays.", exampleRu: "Я встаю рано по будням.", category: "Время", level: "a1" },

    { id: "kitchen", word: "kitchen", translation: "кухня", transcription: "/ˈkɪtʃɪn/", pos: "существительное", example: "Our kitchen is small but bright.", exampleRu: "Наша кухня маленькая, но светлая.", category: "Дом и город", level: "a1" },
    { id: "table", word: "table", translation: "стол", transcription: "/ˈteɪbl/", pos: "существительное", example: "The keys are on the table.", exampleRu: "Ключи на столе.", category: "Дом и город", level: "a1" },
    { id: "window", word: "window", translation: "окно", transcription: "/ˈwɪndəʊ/", pos: "существительное", example: "Open the window, please.", exampleRu: "Открой окно, пожалуйста.", category: "Дом и город", level: "a1" },
    { id: "under", word: "under", translation: "под", transcription: "/ˈʌndə/", pos: "предлог", example: "The cat is under the chair.", exampleRu: "Кошка под стулом.", category: "Дом и город", level: "a1" },
    { id: "between", word: "between", translation: "между", transcription: "/bɪˈtwiːn/", pos: "предлог", example: "The bank is between the shop and the café.", exampleRu: "Банк между магазином и кафе.", category: "Дом и город", level: "a1" },

    { id: "swim", word: "swim", translation: "плавать", transcription: "/swɪm/", pos: "глагол", example: "I can swim but I can't dive.", exampleRu: "Я умею плавать, но не умею нырять.", category: "Умения", level: "a1" },
    { id: "cook", word: "cook", translation: "готовить", transcription: "/kʊk/", pos: "глагол", example: "My dad can cook very well.", exampleRu: "Мой папа очень хорошо готовит.", category: "Умения", level: "a1" },
    { id: "drive", word: "drive", translation: "водить машину", transcription: "/draɪv/", pos: "глагол", example: "She can drive a car.", exampleRu: "Она умеет водить машину.", category: "Умения", level: "a1" },
    { id: "speak", word: "speak", translation: "говорить", transcription: "/spiːk/", pos: "глагол", example: "Can you speak English?", exampleRu: "Ты говоришь по-английски?", category: "Умения", level: "a1" },
    { id: "help", word: "help", translation: "помогать", transcription: "/help/", pos: "глагол", example: "Can you help me, please?", exampleRu: "Можешь помочь мне, пожалуйста?", category: "Умения", level: "a1", note: "Help — также существительное «помощь»." },

    { id: "yesterday", word: "yesterday", translation: "вчера", transcription: "/ˈjestədeɪ/", pos: "наречие", example: "I saw her yesterday.", exampleRu: "Я видел её вчера.", category: "Время", level: "a2" },
    { id: "ago", word: "ago", translation: "назад", transcription: "/əˈɡəʊ/", pos: "наречие", example: "We moved here two years ago.", exampleRu: "Мы переехали сюда два года назад.", category: "Время", level: "a2", note: "Ago ставится после периода: two years ago." },
    { id: "buy", word: "buy", translation: "покупать", transcription: "/baɪ/", pos: "глагол", example: "I want to buy a new phone.", exampleRu: "Я хочу купить новый телефон.", category: "Быт", level: "a2", accept: ["purchase"], note: "Прошедшая форма — bought." },
    { id: "meet", word: "meet", translation: "встречать", transcription: "/miːt/", pos: "глагол", example: "Nice to meet you.", exampleRu: "Приятно познакомиться.", category: "Общение", level: "a2", note: "Meet — и «встречать», и «знакомиться»." },
    { id: "see", word: "see", translation: "видеть", transcription: "/siː/", pos: "глагол", example: "I can see the sea from my window.", exampleRu: "Я вижу море из окна.", category: "Действия", level: "a2", note: "See — видеть; watch — смотреть." },

    { id: "while", word: "while", translation: "пока", transcription: "/waɪl/", pos: "союз", example: "While I was cooking, she was reading.", exampleRu: "Пока я готовил, она читала.", category: "Грамматика", level: "a2" },
    { id: "when", word: "when", translation: "когда", transcription: "/wen/", pos: "союз", example: "I was walking home when it started to rain.", exampleRu: "Я шёл домой, когда начался дождь.", category: "Грамматика", level: "a2" },
    { id: "suddenly", word: "suddenly", translation: "внезапно", transcription: "/ˈsʌdənli/", pos: "наречие", example: "Suddenly, the lights went out.", exampleRu: "Внезапно свет погас.", category: "Время", level: "a2" },
    { id: "rain", word: "rain", translation: "дождь", transcription: "/reɪn/", pos: "существительное", example: "The rain is very heavy today.", exampleRu: "Сегодня очень сильный дождь.", category: "Погода", level: "a2", note: "Rain — также глагол «идти (о дожде)»." },
    { id: "sleep", word: "sleep", translation: "спать", transcription: "/sliːp/", pos: "глагол", example: "I sleep eight hours every night.", exampleRu: "Я сплю восемь часов каждую ночь.", category: "Быт", level: "a2" },

    { id: "plan", word: "plan", translation: "план", transcription: "/plæn/", pos: "существительное", example: "We have a plan for the weekend.", exampleRu: "У нас есть план на выходные.", category: "Планы", level: "a2", note: "Plan — также глагол «планировать»." },
    { id: "decide", word: "decide", translation: "решать", transcription: "/dɪˈsaɪd/", pos: "глагол", example: "I can't decide what to order.", exampleRu: "Я не могу решить, что заказать.", category: "Планы", level: "a2" },
    { id: "tomorrow", word: "tomorrow", translation: "завтра", transcription: "/təˈmɒrəʊ/", pos: "наречие", example: "I will call you tomorrow.", exampleRu: "Я позвоню тебе завтра.", category: "Время", level: "a2" },
    { id: "probably", word: "probably", translation: "вероятно", transcription: "/ˈprɒbəbli/", pos: "наречие", example: "It will probably rain later.", exampleRu: "Вероятно, позже пойдёт дождь.", category: "Время", level: "a2" },
    { id: "promise", word: "promise", translation: "обещать", transcription: "/ˈprɒmɪs/", pos: "глагол", example: "I promise I won't be late.", exampleRu: "Обещаю, я не опоздаю.", category: "Общение", level: "a2", note: "Promise — также существительное «обещание»." },

    { id: "fast", word: "fast", translation: "быстрый", transcription: "/fɑːst/", pos: "прилагательное", example: "This train is fast.", exampleRu: "Этот поезд быстрый.", category: "Сравнения", level: "a2", accept: ["quick"], note: "Fast — и прилагательное, и наречие." },
    { id: "expensive", word: "expensive", translation: "дорогой", transcription: "/ɪkˈspensɪv/", pos: "прилагательное", example: "This watch is very expensive.", exampleRu: "Эти часы очень дорогие.", category: "Сравнения", level: "a2" },
    { id: "tall", word: "tall", translation: "высокий", transcription: "/tɔːl/", pos: "прилагательное", example: "My brother is very tall.", exampleRu: "Мой брат очень высокий.", category: "Сравнения", level: "a2", note: "Tall — о людях и зданиях; high — о горах и уровнях." },
    { id: "bad", word: "bad", translation: "плохой", transcription: "/bæd/", pos: "прилагательное", example: "The weather is bad today.", exampleRu: "Сегодня плохая погода.", category: "Сравнения", level: "a2", note: "Сравнения: worse — the worst." },
    { id: "interesting", word: "interesting", translation: "интересный", transcription: "/ˈɪntrəstɪŋ/", pos: "прилагательное", example: "This book is very interesting.", exampleRu: "Эта книга очень интересная.", category: "Сравнения", level: "a2" },

    { id: "ever", word: "ever", translation: "когда-либо", transcription: "/ˈevə/", pos: "наречие", example: "Have you ever been to London?", exampleRu: "Ты когда-нибудь был в Лондоне?", category: "Опыт", level: "a2" },
    { id: "already", word: "already", translation: "уже", transcription: "/ɔːlˈredi/", pos: "наречие", example: "She has already finished her work.", exampleRu: "Она уже закончила работу.", category: "Опыт", level: "a2" },
    { id: "yet", word: "yet", translation: "ещё", transcription: "/jet/", pos: "наречие", example: "He hasn't called me yet.", exampleRu: "Он ещё не позвонил мне.", category: "Опыт", level: "a2", note: "В отрицаниях — «ещё не», в вопросах — «уже»." },
    { id: "just", word: "just", translation: "только что", transcription: "/dʒʌst/", pos: "наречие", example: "I have just finished the book.", exampleRu: "Я только что закончил книгу.", category: "Опыт", level: "a2" },
    { id: "since", word: "since", translation: "с", transcription: "/sɪns/", pos: "предлог", example: "We have known each other since school.", exampleRu: "Мы знакомы со школы.", category: "Опыт", level: "a2", note: "Since + точка отсчёта, for + период." },

    { id: "recently", word: "recently", translation: "недавно", transcription: "/ˈriːsəntli/", pos: "наречие", example: "I have recently started a new course.", exampleRu: "Я недавно начал новый курс.", category: "Время", level: "b1" },
    { id: "last", word: "last", translation: "прошлый", transcription: "/lɑːst/", pos: "прилагательное", example: "I saw him last week.", exampleRu: "Я видел его на прошлой неделе.", category: "Время", level: "b1", note: "Last — прошлый; последний; длиться." },
    { id: "experience", word: "experience", translation: "опыт", transcription: "/ɪkˈspɪəriəns/", pos: "существительное", example: "She has a lot of teaching experience.", exampleRu: "У неё большой опыт преподавания.", category: "Опыт", level: "b1", note: "Experience — опыт; впечатление." },
    { id: "abroad", word: "abroad", translation: "за границей", transcription: "/əˈbrɔːd/", pos: "наречие", example: "Have you ever worked abroad?", exampleRu: "Ты когда-нибудь работал за границей?", category: "Путешествия", level: "b1" },
    { id: "lose", word: "lose", translation: "терять", transcription: "/luːz/", pos: "глагол", example: "I don't want to lose my keys.", exampleRu: "Я не хочу потерять ключи.", category: "Быт", level: "b1", note: "Прошедшая форма — lost; третья — lost." },

    { id: "if", word: "if", translation: "если", transcription: "/ɪf/", pos: "союз", example: "If it rains, we will stay at home.", exampleRu: "Если пойдёт дождь, мы останемся дома.", category: "Грамматика", level: "b1" },
    { id: "unless", word: "unless", translation: "если не", transcription: "/ənˈles/", pos: "союз", example: "Unless you study, you won't pass.", exampleRu: "Если не будешь учиться, не сдашь.", category: "Грамматика", level: "b1" },
    { id: "arrive", word: "arrive", translation: "прибывать", transcription: "/əˈraɪv/", pos: "глагол", example: "I'll text you when I arrive.", exampleRu: "Я напишу тебе, когда приеду.", category: "Путешествия", level: "b1" },
    { id: "hurry", word: "hurry", translation: "торопиться", transcription: "/ˈhʌri/", pos: "глагол", example: "If you don't hurry, you'll miss the train.", exampleRu: "Если не поторопишься, опоздаешь на поезд.", category: "Действия", level: "b1", accept: ["rush"] },
    { id: "miss", word: "miss", translation: "пропустить", transcription: "/mɪs/", pos: "глагол", example: "Hurry up or you'll miss the bus.", exampleRu: "Поторопись, иначе опоздаешь на автобус.", category: "Действия", level: "b1", note: "Miss — пропустить; скучать по кому-то." },

    { id: "must", word: "must", translation: "должен", transcription: "/mʌst/", pos: "модальный глагол", example: "You must show your passport.", exampleRu: "Вы должны показать паспорт.", category: "Грамматика", level: "b1" },
    { id: "should", word: "should", translation: "следует", transcription: "/ʃʊd/", pos: "модальный глагол", example: "You should rest more.", exampleRu: "Тебе следует больше отдыхать.", category: "Грамматика", level: "b1" },
    { id: "allowed", word: "allowed", translation: "разрешено", transcription: "/əˈlaʊd/", pos: "прилагательное", example: "You are not allowed to park here.", exampleRu: "Здесь нельзя парковаться.", category: "Грамматика", level: "b1", accept: ["permitted"] },
    { id: "uniform", word: "uniform", translation: "форма", transcription: "/ˈjuːnɪfɔːm/", pos: "существительное", example: "We have to wear a uniform at school.", exampleRu: "Мы должны носить форму в школе.", category: "Быт", level: "b1" },
    { id: "advance", word: "advance", translation: "заранее", transcription: "/ədˈvɑːns/", pos: "существительное", example: "You have to book a table in advance.", exampleRu: "Столик нужно бронировать заранее.", category: "Время", level: "b1", note: "In advance — заранее." },

    { id: "build", word: "build", translation: "строить", transcription: "/bɪld/", pos: "глагол", example: "They plan to build a new school.", exampleRu: "Они планируют построить новую школу.", category: "Действия", level: "b1", accept: ["construct"], note: "Build → built → built." },
    { id: "write", word: "write", translation: "писать", transcription: "/raɪt/", pos: "глагол", example: "I write emails every day.", exampleRu: "Я пишу письма каждый день.", category: "Действия", level: "b1", note: "Write → wrote → written." },
    { id: "invent", word: "invent", translation: "изобретать", transcription: "/ɪnˈvent/", pos: "глагол", example: "Scientists invent new things.", exampleRu: "Учёные изобретают новые вещи.", category: "Действия", level: "b1" },
    { id: "use", word: "use", translation: "использовать", transcription: "/juːz/", pos: "глагол", example: "I use this app every day.", exampleRu: "Я использую это приложение каждый день.", category: "Действия", level: "b1", note: "Use — использовать; пользование." },
    { id: "grow", word: "grow", translation: "выращивать", transcription: "/ɡrəʊ/", pos: "глагол", example: "Farmers grow coffee in Brazil.", exampleRu: "Фермеры выращивают кофе в Бразилии.", category: "Действия", level: "b1", note: "Grow — расти и выращивать." }
  ];

  window.VERSTA_COURSE.vocabulary.push.apply(window.VERSTA_COURSE.vocabulary, words);
})();
