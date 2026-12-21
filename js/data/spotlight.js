/* Верста — программа учебника Spotlight (2–11 классы).
   Структура модулей соответствует учебникам «Английский в фокусе» (Spotlight).
   Поле topics — темы сайта, которые закрывают грамматику модуля. */
(function () {
  "use strict";
  var grades = [
    {
      grade: 2, book: "Spotlight 2", authors: "Быкова, Дули, Поспелова, Эванс",
      modules: [
        { n: 1, title: "Let's Go!", grammar: "To be: I am / you are", vocab: "Приветствие, буквы, цвета", topics: ["pronouns-to-be"] },
        { n: 2, title: "My Family", grammar: "Have got, притяжательные", vocab: "Семья", topics: ["pronouns-to-be"] },
        { n: 3, title: "My Home", grammar: "There is / There are", vocab: "Дом, комнаты", topics: ["there-is-are"] },
        { n: 4, title: "My Birthday", grammar: "Числа, множественное число", vocab: "День рождения, еда", topics: ["articles-plural"] },
        { n: 5, title: "Yummy Chocolate!", grammar: "Present Simple: like", vocab: "Еда, вкусы", topics: ["present-simple"] },
        { n: 6, title: "My Favourite Food!", grammar: "Do you like…?", vocab: "Любимая еда", topics: ["questions-negatives"] },
        { n: 7, title: "My Toys!", grammar: "Предлоги места, this/that", vocab: "Игрушки", topics: ["there-is-are"] },
        { n: 8, title: "We Love Summer!", grammar: "Can, действия", vocab: "Лето, каникулы", topics: ["can"] }
      ]
    },
    {
      grade: 3, book: "Spotlight 3", authors: "Быкова, Дули, Поспелова, Эванс",
      modules: [
        { n: 0, title: "Welcome Back!", grammar: "Повторение: to be, have got", vocab: "Знакомство, цвета", topics: ["pronouns-to-be"] },
        { n: 1, title: "School Days", grammar: "Present Simple, -s/-es", vocab: "Школа, предметы", topics: ["present-simple"] },
        { n: 2, title: "A New Friend", grammar: "Артикли, множественное число", vocab: "Друзья, внешность", topics: ["articles-plural"] },
        { n: 3, title: "My Home", grammar: "There is / There are", vocab: "Дом, мебель", topics: ["there-is-are"] },
        { n: 4, title: "My Day", grammar: "Present Simple, время", vocab: "Распорядок дня", topics: ["present-simple"] },
        { n: 5, title: "At the Zoo", grammar: "Can / can't", vocab: "Животные", topics: ["can"] },
        { n: 6, title: "In the Park", grammar: "Предлоги места", vocab: "Парк, игры", topics: ["there-is-are"] },
        { n: 7, title: "My Week", grammar: "Present Simple, дни недели", vocab: "Дни недели, занятия", topics: ["present-simple"] },
        { n: 8, title: "Day by Day", grammar: "Наречия частотности", vocab: "Повседневные дела", topics: ["present-simple"] }
      ]
    },
    {
      grade: 4, book: "Spotlight 4", authors: "Быкова, Дули, Поспелова, Эванс",
      modules: [
        { n: 0, title: "Back Together!", grammar: "Повторение: to be, have got, can", vocab: "Знакомство, хобби", topics: ["pronouns-to-be"] },
        { n: 1, title: "A Working Day!", grammar: "Present Simple, профессии", vocab: "Работа, время", topics: ["present-simple"] },
        { n: 2, title: "Tasty Treats!", grammar: "Like / don't like, some/any", vocab: "Еда", topics: ["present-simple"] },
        { n: 3, title: "At the Zoo!", grammar: "Can, степени сравнения", vocab: "Животные", topics: ["can", "comparatives"] },
        { n: 4, title: "Where Were You Yesterday?", grammar: "Past Simple: was/were", vocab: "Вчера, места", topics: ["past-simple"] },
        { n: 5, title: "Tell the Tale!", grammar: "Past Simple: правильные глаголы", vocab: "Сказки, герои", topics: ["past-simple"] },
        { n: 6, title: "Days to Remember!", grammar: "Past Simple: неправильные глаголы", vocab: "Воспоминания", topics: ["past-simple"] },
        { n: 7, title: "Places to Go!", grammar: "Going to", vocab: "Планы, путешествия", topics: ["future-plans"] }
      ]
    },
    {
      grade: 5, book: "Spotlight 5", authors: "Ваулина, Дули, Подоляко, Эванс",
      modules: [
        { n: 1, title: "School Days", grammar: "Present Simple, a/an", vocab: "Школа, предметы", topics: ["present-simple"] },
        { n: 2, title: "That's Me", grammar: "Have got, притяжательные", vocab: "Внешность, характер", topics: ["pronouns-to-be"] },
        { n: 3, title: "My Home, My Castle", grammar: "There is/are, предлоги", vocab: "Дом, мебель", topics: ["there-is-are"] },
        { n: 4, title: "Who's Who", grammar: "Can, must, притяжательный падеж", vocab: "Семья, люди", topics: ["can", "modals"] },
        { n: 5, title: "World Animals", grammar: "Present Simple, -s/-es", vocab: "Животные", topics: ["present-simple"] },
        { n: 6, title: "Round the Clock", grammar: "Наречия, Present Simple", vocab: "Время, распорядок", topics: ["present-simple"] },
        { n: 7, title: "In All Weathers", grammar: "Present Continuous", vocab: "Погода, одежда", topics: ["present-simple"] },
        { n: 8, title: "Special Days", grammar: "Some/any, исчисляемые", vocab: "Праздники, еда", topics: ["articles-plural"] },
        { n: 9, title: "Modern Living", grammar: "Степени сравнения", vocab: "Город, магазины", topics: ["comparatives"] },
        { n: 10, title: "Holidays", grammar: "Past Simple", vocab: "Каникулы, путешествия", topics: ["past-simple"] }
      ]
    },
    {
      grade: 6, book: "Spotlight 6", authors: "Ваулина, Дули, Подоляко, Эванс",
      modules: [
        { n: 1, title: "Who's Who?", grammar: "Have got, внешность", vocab: "Люди, характер", topics: ["pronouns-to-be"] },
        { n: 2, title: "Here We Are", grammar: "Предлоги, there is/are", vocab: "Дом, район", topics: ["there-is-are"] },
        { n: 3, title: "Getting Around", grammar: "Can, повелительное наклонение", vocab: "Транспорт, дорога", topics: ["can"] },
        { n: 4, title: "Day After Day", grammar: "Present Simple", vocab: "Распорядок дня", topics: ["present-simple"] },
        { n: 5, title: "Feasts", grammar: "Present Continuous", vocab: "Праздники, еда", topics: ["present-simple"] },
        { n: 6, title: "Leisure Activities", grammar: "Present Continuous, like", vocab: "Свободное время", topics: ["present-simple"] },
        { n: 7, title: "Now & Then", grammar: "Past Simple", vocab: "Прошлое, история", topics: ["past-simple"] },
        { n: 8, title: "Rules & Regulations", grammar: "Must / mustn't, can", vocab: "Правила, обязанности", topics: ["modals"] },
        { n: 9, title: "Food & Refreshments", grammar: "Исчисляемые/неисчисляемые", vocab: "Еда, напитки", topics: ["articles-plural"] },
        { n: 10, title: "Holiday Time", grammar: "Going to / will", vocab: "Каникулы, планы", topics: ["future-plans"] }
      ]
    },
    {
      grade: 7, book: "Spotlight 7", authors: "Ваулина, Дули, Подоляко, Эванс",
      modules: [
        { n: 1, title: "Lifestyles", grammar: "Present Simple / Continuous", vocab: "Образ жизни, город", topics: ["present-simple"] },
        { n: 2, title: "Tale Time", grammar: "Past Simple", vocab: "Истории, книги", topics: ["past-simple"] },
        { n: 3, title: "Profiles", grammar: "Past Simple, характер", vocab: "Биографии, люди", topics: ["past-simple"] },
        { n: 4, title: "In the News", grammar: "Past Continuous", vocab: "Новости, события", topics: ["past-continuous"] },
        { n: 5, title: "What the Future Holds", grammar: "Future forms: will, going to", vocab: "Будущее, технологии", topics: ["future-plans"] },
        { n: 6, title: "Having Fun", grammar: "Present Perfect", vocab: "Развлечения, хобби", topics: ["present-perfect"] },
        { n: 7, title: "In the Spotlight", grammar: "Степени сравнения", vocab: "Кино, музыка", topics: ["comparatives"] },
        { n: 8, title: "Green Issues", grammar: "Present Perfect, модальные", vocab: "Экология", topics: ["present-perfect"] },
        { n: 9, title: "Shopping Time", grammar: "Quantifiers, артикли", vocab: "Покупки, магазины", topics: ["articles-plural"] },
        { n: 10, title: "Healthy Body, Healthy Mind", grammar: "Модальные глаголы", vocab: "Здоровье, спорт", topics: ["modals"] }
      ]
    },
    {
      grade: 8, book: "Spotlight 8", authors: "Ваулина, Дули, Подоляко, Эванс",
      modules: [
        { n: 1, title: "Breaking News", grammar: "Past Simple / Continuous", vocab: "Новости, медиа", topics: ["past-continuous"] },
        { n: 2, title: "Food & Shopping", grammar: "Present Perfect", vocab: "Еда, покупки", topics: ["present-perfect"] },
        { n: 3, title: "Great Minds", grammar: "Past Perfect", vocab: "Изобретения, наука", topics: ["narrative-tenses"] },
        { n: 4, title: "Be Yourself", grammar: "Модальные: must, should, have to", vocab: "Характер, одежда", topics: ["modals"] },
        { n: 5, title: "Global Issues", grammar: "Conditionals 0/1", vocab: "Экология, проблемы", topics: ["first-conditional"] },
        { n: 6, title: "Culture Exchange", grammar: "Reported Speech", vocab: "Культура, обмен", topics: ["reported-speech"] },
        { n: 7, title: "Education", grammar: "Modal verbs", vocab: "Образование", topics: ["modals"] },
        { n: 8, title: "Pastimes", grammar: "Conditionals 2/3", vocab: "Хобби, спорт", topics: ["conditionals-2-3"] }
      ]
    },
    {
      grade: 9, book: "Spotlight 9", authors: "Ваулина, Дули, Подоляко, Эванс",
      modules: [
        { n: 1, title: "Celebrations", grammar: "Present tenses", vocab: "Праздники, традиции", topics: ["present-perfect"] },
        { n: 2, title: "Life & Living", grammar: "Future forms", vocab: "Жизнь, планы", topics: ["future-plans"] },
        { n: 3, title: "See It to Believe It", grammar: "Past tenses", vocab: "Загадочное, события", topics: ["past-continuous"] },
        { n: 4, title: "Technology", grammar: "Conditionals", vocab: "Технологии", topics: ["conditionals-2-3"] },
        { n: 5, title: "Art & Literature", grammar: "Reported Speech", vocab: "Искусство, книги", topics: ["reported-speech"] },
        { n: 6, title: "Town & Community", grammar: "Passive Voice", vocab: "Город, сообщество", topics: ["passive"] },
        { n: 7, title: "Stay Safe", grammar: "Модальные глаголы", vocab: "Безопасность", topics: ["modals"] },
        { n: 8, title: "Challenges", grammar: "Фразовые глаголы, повторение", vocab: "Преодоление, спорт", topics: ["phrasal-verbs"] }
      ]
    },
    {
      grade: 10, book: "Spotlight 10", authors: "Афанасьева, Дули, Михеева, Эванс",
      modules: [
        { n: 1, title: "Strong Ties", grammar: "Present tenses", vocab: "Отношения, семья", topics: ["present-perfect"] },
        { n: 2, title: "Living & Spending", grammar: "Future & conditionals", vocab: "Деньги, покупки", topics: ["conditionals-2-3"] },
        { n: 3, title: "Schooldays & Work", grammar: "Passive Voice", vocab: "Школа, работа", topics: ["passive"] },
        { n: 4, title: "Earth Alert!", grammar: "Conditionals, модальные", vocab: "Экология", topics: ["first-conditional"] },
        { n: 5, title: "Holidays", grammar: "Narrative tenses", vocab: "Путешествия", topics: ["narrative-tenses"] },
        { n: 6, title: "Food & Health", grammar: "Модальные глаголы", vocab: "Еда, здоровье", topics: ["modals"] },
        { n: 7, title: "Let's Have Fun", grammar: "Reported Speech", vocab: "Развлечения", topics: ["reported-speech"] },
        { n: 8, title: "Technology", grammar: "Relative Clauses", vocab: "Технологии", topics: ["relative-clauses"] }
      ]
    },
    {
      grade: 11, book: "Spotlight 11", authors: "Афанасьева, Дули, Михеева, Эванс",
      modules: [
        { n: 1, title: "Relationships", grammar: "Present Perfect / Continuous", vocab: "Отношения, чувства", topics: ["present-perfect"] },
        { n: 2, title: "Where There's a Will, There's a Way", grammar: "Mixed Conditionals", vocab: "Цели, характер", topics: ["mixed-conditionals"] },
        { n: 3, title: "Responsibility", grammar: "Passive, reported structures", vocab: "Ответственность", topics: ["passive", "reported-speech"] },
        { n: 4, title: "Danger!", grammar: "Modals of deduction", vocab: "Риск, безопасность", topics: ["modals-deduction"] },
        { n: 5, title: "Who Are You?", grammar: "Relative Clauses", vocab: "Личность, общество", topics: ["relative-clauses"] },
        { n: 6, title: "Communication", grammar: "Reported Speech", vocab: "Общение, медиа", topics: ["reported-speech"] },
        { n: 7, title: "In Days to Come", grammar: "Inversion, future forms", vocab: "Будущее", topics: ["inversion"] },
        { n: 8, title: "Travel", grammar: "Cleft sentences, emphasis", vocab: "Путешествия", topics: ["cleft-sentences"] }
      ]
    }
  ];
  window.VERSTA_SPOTLIGHT = grades;
})();
