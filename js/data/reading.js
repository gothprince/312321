/* Верста — тексты для чтения */
(function () {
  "use strict";
  var texts = [
    {
      id: "r1", level: "a1", title: "Обычное утро", minutes: 4,
      lead: "Короткий рассказ о рабочем дне.",
      paragraphs: [
        "My name is Lena. I am from Kazan, but I live in Moscow. I work in a small office near the centre.",
        "On weekdays I get up early at seven in the morning. I have breakfast and drink a cup of tea. Then I walk to the metro. It takes twenty minutes. I start work at nine.",
        "At lunch I usually eat in a café with my friend Dima. I finish at six and go home. In the evening I read or watch a film. I go to bed at eleven."
      ],
      glossary: ["morning", "work", "friend", "usually", "early"],
      questions: [
        { id: "r1-q1", prompt: "Где живёт Лена?", options: ["В Москве", "В Казани", "В Санкт-Петербурге", "В Лондоне"], answer: "В Москве", explain: "«I am from Kazan, but I live in Moscow» — она из Казани, но живёт в Москве." },
        { id: "r1-q2", prompt: "Во сколько она встаёт?", options: ["В семь", "В девять", "В шесть", "В одиннадцать"], answer: "В семь", explain: "«I get up at seven» — встаёт в семь." },
        { id: "r1-q3", prompt: "Как она добирается до работы?", options: ["Идёт пешком до метро", "Едет на машине", "Едет на автобусе", "Идёт пешком всю дорогу"], answer: "Идёт пешком до метро", explain: "«Then I walk to the metro» — сначала идёт до метро." },
        { id: "r1-q4", prompt: "Что она делает вечером?", options: ["Читает или смотрит фильм", "Работает в офисе", "Готовит ужин для друзей", "Идёт в спортзал"], answer: "Читает или смотрит фильм", explain: "«In the evening I read or watch a film»." }
      ]
    },
    {
      id: "r2", level: "a1", title: "Моя квартира", minutes: 4,
      lead: "Описание дома и любимой комнаты.",
      paragraphs: [
        "I live in a small flat with my family. There are two rooms, a kitchen and a bathroom. My favourite room is the kitchen.",
        "There is a big table near the window. We have breakfast there together. My room is small, but I like it. There is a bed, a desk and a lot of books. My cat likes to sleep under the desk.",
        "From my window I can see a park. In summer it is very green."
      ],
      glossary: ["kitchen", "table", "window", "under"],
      questions: [
        { id: "r2-q1", prompt: "Сколько комнат в квартире?", options: ["Две", "Три", "Одна", "Четыре"], answer: "Две", explain: "«There are two rooms, a kitchen and a bathroom» — две комнаты, кухня и ванная." },
        { id: "r2-q2", prompt: "Где стоит большой стол?", options: ["У окна", "Под столом", "В спальне", "Между стульями"], answer: "У окна", explain: "«There is a big table near the window»." },
        { id: "r2-q3", prompt: "Где любит спать кот?", options: ["Под столом", "На кровати", "У окна", "На кухне"], answer: "Под столом", explain: "«My cat likes to sleep under the desk»." },
        { id: "r2-q4", prompt: "Что видно из окна?", options: ["Парк", "Школу", "Реку", "Магазин"], answer: "Парк", explain: "«From my window I can see a park»." }
      ]
    },
    {
      id: "r3", level: "a2", title: "Выходные в горах", minutes: 5,
      lead: "Небольшая история о поездке и внезапном дожде.",
      paragraphs: [
        "Last summer my friend Pavel and I went to the mountains for a weekend. We left Moscow on Friday evening and arrived at a small hotel late at night.",
        "On Saturday morning we got up early and walked to a lake. The weather was sunny, but in the afternoon it suddenly started to rain. While we were waiting for the bus, we saw a small café. We went in, drank hot tea and waited for the rain to stop.",
        "On Sunday we climbed a hill and took a lot of photos. We came home tired but happy."
      ],
      glossary: ["arrive", "suddenly", "rain", "while", "see"],
      questions: [
        { id: "r3-q1", prompt: "Когда они выехали из Москвы?", options: ["В пятницу вечером", "В субботу утром", "В воскресенье", "В пятницу утром"], answer: "В пятницу вечером", explain: "«We left Moscow on Friday evening»." },
        { id: "r3-q2", prompt: "Что случилось днём?", options: ["Начался дождь", "Они опоздали на автобус", "Они потеряли ключи", "Они вернулись домой"], answer: "Начался дождь", explain: "«In the afternoon it suddenly started to rain»." },
        { id: "r3-q3", prompt: "Где они были, когда увидели кафе?", options: ["Ждали автобус", "Шли к озеру", "Поднимались на холм", "Сидели в отеле"], answer: "Ждали автобус", explain: "«We were waiting for the bus when we saw a small café»." },
        { id: "r3-q4", prompt: "Какими они вернулись домой?", options: ["Усталыми, но счастливыми", "Злыми и голодными", "Весёлыми и отдохнувшими", "Грустными"], answer: "Усталыми, но счастливыми", explain: "«We came home tired but happy»." }
      ]
    },
    {
      id: "r4", level: "a2", title: "Новая работа", minutes: 5,
      lead: "История о смене работы и собеседовании.",
      paragraphs: [
        "Anna worked as a teacher for five years. Last month she decided to change her job. She saw an advertisement for a small language school and sent her CV.",
        "A week later the school invited her for an interview. Anna was nervous, but the interview went well. The director asked her about her experience and her plans. She said she wanted to work with children and learn new methods.",
        "On Monday the school called and offered her the job. Anna was very happy. She is going to start next month."
      ],
      glossary: ["work", "experience", "decide", "plan"],
      questions: [
        { id: "r4-q1", prompt: "Сколько лет Анна работала учителем?", options: ["Пять лет", "Один год", "Пять месяцев", "Десять лет"], answer: "Пять лет", explain: "«Anna worked as a teacher for five years»." },
        { id: "r4-q2", prompt: "Почему она отправила резюме?", options: ["Увидела объявление языковой школы", "Ей позвонил директор", "Подруга попросила", "Она хотела переехать"], answer: "Увидела объявление языковой школы", explain: "«She saw an advertisement for a small language school and sent her CV»." },
        { id: "r4-q3", prompt: "Как прошло собеседование?", options: ["Хорошо", "Плохо", "Его отменили", "Она не пришла"], answer: "Хорошо", explain: "«The interview went well»." },
        { id: "r4-q4", prompt: "Когда она собирается начать?", options: ["В следующем месяце", "На следующей неделе", "Завтра", "Через год"], answer: "В следующем месяце", explain: "«She is going to start next month»." }
      ]
    },
    {
      id: "r5", level: "b1", title: "Учиться на ошибках", minutes: 6,
      lead: "Почему ошибки — часть обучения, а не приговор.",
      paragraphs: [
        "Many people are afraid of making mistakes when they learn a language. They think that a mistake shows that they are not good at it. In fact, mistakes are a normal part of learning.",
        "When you speak and someone does not understand you, you have a chance to notice what went wrong and try again. Researchers who study memory say that we remember things better when we have to work for them.",
        "This does not mean that we should make mistakes on purpose. It means that we should not stop speaking because we are afraid. A useful habit is to write down two or three mistakes after a lesson and build a short correct sentence with the right form. Next time the same situation will be easier."
      ],
      glossary: ["study", "speak", "build"],
      questions: [
        { id: "r5-q1", prompt: "Что многие думают об ошибках?", options: ["Что они показывают плохое знание языка", "Что они помогают учиться", "Что их легко избежать", "Что они не важны"], answer: "Что они показывают плохое знание языка", explain: "«They think that a mistake shows that they are not good at it»." },
        { id: "r5-q2", prompt: "Что происходит, когда собеседник вас не понимает?", options: ["Можно заметить ошибку и попробовать снова", "Нужно прекратить разговор", "Нужно перейти на русский", "Ничего не происходит"], answer: "Можно заметить ошибку и попробовать снова", explain: "«You have a chance to notice what went wrong and try again»." },
        { id: "r5-q3", prompt: "Что текст говорит о памяти?", options: ["Мы лучше помним то, над чем поработали", "Память не связана с обучением", "Ошибки ухудшают память", "Память работает только во сне"], answer: "Мы лучше помним то, над чем поработали", explain: "«We remember things better when we have to work for them»." },
        { id: "r5-q4", prompt: "Какую привычку советует текст?", options: ["Записывать ошибки и составлять правильные предложения", "Не говорить до полной уверенности", "Учить только правила", "Избегать сложных тем"], answer: "Записывать ошибки и составлять правильные предложения", explain: "«Write down two or three mistakes… and build a short correct sentence»." }
      ]
    },
    {
      id: "r6", level: "b1", title: "Город без машин", minutes: 6,
      lead: "Как центр испанского города изменился, когда закрыли его для автомобилей.",
      paragraphs: [
        "Pontevedra is a small city in Spain. In the 1990s its centre was full of cars, and the streets were noisy and dirty. The local government decided to change the situation.",
        "They closed the historic centre to most cars and built new car parks outside the city centre. They also made the streets wider for people who walk and ride bicycles. At first some shop owners were worried. They thought that people would stop coming to the centre.",
        "But the opposite happened. Today the centre is full of people, cafés and small shops. The city is quieter and cleaner, and many tourists come to see it. Other cities are now interested in the same idea."
      ],
      glossary: ["city", "build", "interesting"],
      questions: [
        { id: "r6-q1", prompt: "Каким был центр в 1990-х?", options: ["Полным машин, шумным и грязным", "Тихим и зелёным", "Пустым и тёмным", "Новым и современным"], answer: "Полным машин, шумным и грязным", explain: "«Its centre was full of cars, and the streets were noisy and dirty»." },
        { id: "r6-q2", prompt: "Что сделало правительство?", options: ["Закрыло центр для большинства машин", "Построило новые дороги в центре", "Запретило магазины", "Убрало все парки"], answer: "Закрыло центр для большинства машин", explain: "«They closed the historic centre to most cars and built new car parks outside»." },
        { id: "r6-q3", prompt: "Почему владельцы магазинов волновались?", options: ["Думали, что люди перестанут приезжать", "У них не было машин", "Им не нравились туристы", "Они хотели больше парковок"], answer: "Думали, что люди перестанут приезжать", explain: "«They thought that people would stop coming to the centre»." },
        { id: "r6-q4", prompt: "Что произошло в итоге?", options: ["Центр наполнился людьми, город стал тише и чище", "Магазины закрылись", "Туристы перестали приезжать", "Город вернул машины в центр"], answer: "Центр наполнился людьми, город стал тише и чище", explain: "«Today the centre is full of people… The city is quieter and cleaner»." }
      ]
    },
    {
      id: "r7", level: "b2", title: "Как мы запоминаем", minutes: 6,
      lead: "Короткий текст о памяти и привычках.",
      paragraphs: [
        "Memory works better when we repeat information at intervals. Psychologists call this spaced repetition. If you meet a word once, you will probably forget it quickly. If you review it after a day, then after a week, it moves into long-term memory.",
        "Another useful trick is retrieval. Instead of reading the word again, try to recall it. Scientists found that even a small test after learning helps people remember more. The same idea is used in many language apps.",
        "However, there is a difference between understanding and remembering. You may understand a rule perfectly in the lesson and still make mistakes next week. That is normal: the brain needs practice, not just explanation.",
        "So the best routine is short regular practice: a little every day, with words or rules that come back at the right moment."
      ],
      glossary: ["memory", "repeat", "recall", "rule", "practice"],
      questions: [
        { id: "r7-q1", prompt: "Что помогает запоминать информацию?", options: ["Повторение с интервалами", "Многократное чтение без пауз", "Запись длинных текстов", "Объяснение один раз"], answer: "Повторение с интервалами", explain: "Spaced repetition — повторение с интервалами: через день, затем через неделю." },
        { id: "r7-q2", prompt: "Что такое retrieval?", options: ["Попытка вспомнить информацию", "Заучивание вслух", "Запись правил", "Просмотр видео"], answer: "Попытка вспомнить информацию", explain: "Retrieval — вместо перечитывания попытаться вспомнить." },
        { id: "r7-q3", prompt: "Что сказано о понимании и запоминании?", options: ["Понимание не значит запоминание", "Понимание всегда ведёт к запоминанию", "Они одинаковы", "Память не зависит от практики"], answer: "Понимание не значит запоминание", explain: "Disparity: понимание правила не гарантирует, что через неделю не будет ошибок." },
        { id: "r7-q4", prompt: "Какой режим лучше?", options: ["Короткая регулярная практика", "Несколько часов раз в месяц", "Только чтение", "Никаких повторений"], answer: "Короткая регулярная практика", explain: "Ключевая рекомендация: немного каждый день." }
      ]
    },
    {
      id: "r8", level: "b2", title: "Город будущего", minutes: 6,
      lead: "Размышление о том, как города будут меняться.",
      paragraphs: [
        "Cities are growing, and planners have to think about transport, housing and the environment at the same time. Many experts believe that the future belongs to mixed districts: places where people can live, work and shop without long journeys.",
        "Technology will play a large role. Traffic lights will be connected to cars, and public transport will react to demand. If a bus is full, another one will be sent automatically. This sounds futuristic, but some systems already work in pilot projects.",
        "There is also a risk. If we do not design carefully, technology can make cities less equal. People without access to the network might feel excluded. That is why the most important part is not the device but the citizen.",
        "In short, a good city of the future is not the one with the most gadgets. It is the one where people can move easily, breathe clean air and meet each other."
      ],
      glossary: ["planner", "environment", "journey", "network", "citizen"],
      questions: [
        { id: "r8-q1", prompt: "Что считается будущим для городов?", options: ["Смешанные районы", "Только небоскрёбы", "Города без транспорта", "Полный запрет машин"], answer: "Смешанные районы", explain: "Mixed districts — где можно жить, работать и покупать без долгих поездок." },
        { id: "r8-q2", prompt: "Что может делать транспорт будущего?", options: ["Реагировать на спрос", "Работать только ночью", "Обслуживать один район", "Не использовать сеть"], answer: "Реагировать на спрос", explain: "Public transport will react to demand — например, дополнительный автобус." },
        { id: "r8-q3", prompt: "Какой риск упомянут?", options: ["Неравенство из-за технологий", "Слишком много парков", "Отказ от интернета", "Резкое похолодание"], answer: "Неравенство из-за технологий", explain: "Если не продумать, технологии могут исключить людей без доступа к сети." },
        { id: "r8-q4", prompt: "Что главное в городе будущего?", options: ["Люди, а не устройства", "Количество гаджетов", "Скорость машин", "Красота фасадов"], answer: "Люди, а не устройства", explain: "Главное не самый высокотехнологичный город, а удобный для людей." }
      ]
    },
    {
      id: "r9", level: "c1", title: "Сила рассказов", minutes: 6,
      lead: "Почему истории запоминаются лучше фактов.",
      paragraphs: [
        "Stories are everywhere. We use them at work, at home and in the news. But why do we remember a good story so easily? The answer is not only about interest: a story gives events a sequence and a reason. When our brain sees before and after, it builds a clearer memory.",
        "Narrative tenses help to keep this sequence clear. Past Continuous creates the background, Past Simple marks the main events, and Past Perfect shows what happened earlier. With this toolkit, a speaker can place every action in the right moment.",
        "Yet precision has a price. If we over-explain, the story loses energy. The skill is to choose the moment that matters and leave the rest out. After all, the most memorable details are often the ones we consciously omit.",
        "So the next time you present an idea, try a small story. Keep it short, keep the sequence clear, and trust your listener's imagination."
      ],
      glossary: ["eventually", "previously", "afterwards", "finally", "outcome"],
      questions: [
        { id: "r9-q1", prompt: "Почему истории запоминаются?", options: ["У них есть последовательность и причина", "Они всегда длинные", "Они содержат факты", "Они не требуют внимания"], answer: "У них есть последовательность и причина", explain: "История даёт событиям последовательность и причину — мозг строит более ясную память." },
        { id: "r9-q2", prompt: "Что делает Past Continuous в рассказе?", options: ["Создаёт фон", "Показывает главные события", "Заменяет Past Perfect", "Всегда стоит первым"], answer: "Создаёт фон", explain: "Past Continuous создаёт фон, Past Simple отмечает события, Past Perfect — более раннее." },
        { id: "r9-q3", prompt: "Какая цена точности упомянута?", options: ["История теряет энергию от чрезмерных объяснений", "Точность всегда бесполезна", "Фон исчезает", "События путаются"], answer: "История теряет энергию от чрезмерных объяснений", explain: "Если переобъяснять, история теряет энергию; важно выбирать момент." },
        { id: "r9-q4", prompt: "Что советует автор при презентации?", options: ["Рассказать короткую историю с ясной последовательностью", "Привести как можно больше цифр", "Прочитать текст дословно", "Убрать примеры"], answer: "Рассказать короткую историю с ясной последовательностью", explain: "Попробуйте маленькую историю: коротко, с ясной последовательностью." }
      ]
    },
    {
      id: "r10", level: "c2", title: "Язык вежливости", minutes: 6,
      lead: "Как регистр меняет смысл одних и тех же слов.",
      paragraphs: [
        "The same idea can sound different depending on the register. 'Send me the report' is direct; 'Could you possibly send me the report?' is softer; 'We would appreciate receiving the report' sounds formal. None of these is wrong — each fits a different relationship.",
        "In international workplaces, formality is a tool of respect, not distance. People often choose hedged forms to leave room for negotiation: 'This might be a problem' invites discussion, while 'This is a problem' closes it.",
        "Collocations also carry style. 'Make a decision' and 'take a decision' both exist, but one sounds natural in one office and odd in another. The same with idioms: a piece of cake is friendly, rocket science is a joke, but in a legal contract you need precision instead.",
        "Mastery means having all three registers ready. The goal is not to sound formal all the time, but to choose the right distance at the right moment."
      ],
      glossary: ["inform", "gratitude", "appreciate", "sincerity", "courtesy"],
      questions: [
        { id: "r10-q1", prompt: "Что определяет выбор фразы?", options: ["Регистр и отношения", "Только длина предложения", "Количество слов", "Скорость речи"], answer: "Регистр и отношения", explain: "Одна и та же мысль звучит по-разному в зависимости от регистра и отношений." },
        { id: "r10-q2", prompt: "Зачем используют смягчённые формы?", options: ["Оставить пространство для обсуждения", "Сделать текст короче", "Убрать грамматику", "Показать слабость"], answer: "Оставить пространство для обсуждения", explain: "Hedged forms оставляют место для переговоров — 'might be a problem' приглашает к дискуссии." },
        { id: "r10-q3", prompt: "Почему коллокации важны?", options: ["Они несут стилистический оттенок", "Они всегда формальны", "Они делают речь медленнее", "Они заменяют грамматику"], answer: "Они несут стилистический оттенок", explain: "Make a decision и take a decision звучат по-разному в разных коллективах." },
        { id: "r10-q4", prompt: "Что значит мастерство по мнению автора?", options: ["Иметь все три регистра и выбирать нужный", "Всегда говорить формально", "Избегать идиом", "Использовать только разговорный стиль"], answer: "Иметь все три регистра и выбирать нужный", explain: "Цель — не быть формальным всегда, а выбирать нужную дистанцию." }
      ]
    }
  ];

  window.VERSTA_COURSE.readings.push.apply(window.VERSTA_COURSE.readings, texts);
})();
