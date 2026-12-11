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
    }
  ];

  window.VERSTA_COURSE.readings.push.apply(window.VERSTA_COURSE.readings, texts);
})();
