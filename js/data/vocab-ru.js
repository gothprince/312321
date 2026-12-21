/* Верста — русская транскрипция слов (как читать по-русски) */
(function () {
  "use strict";
  var RU = {
    hello: "хэлло́у", name: "нэйм", friend: "фрэнд", student: "стью́дэнт", teacher: "ти́тчэ",
    apple: "эпл", book: "бук", box: "бокс", child: "чайлд", city: "си́ти",
    work: "уо́рк", live: "лив", study: "ста́ди", like: "лайк", morning: "мо́онинг",
    always: "о́луэйз", usually: "ю́жуэли", never: "не́вэ", sometimes: "са́мтаймз", early: "э́ли",
    kitchen: "ки́тчин", table: "тэйбл", window: "уи́ндоу", under: "а́ндэ", between: "битуи́н",
    swim: "свим", cook: "кук", drive: "драйв", speak: "спик", help: "хэлп",
    yesterday: "е́стэдэй", ago: "эго́у", buy: "бай", meet: "мит", see: "си",
    while: "уайл", when: "уэн", suddenly: "са́дэнли", rain: "рэйн", sleep: "слип",
    plan: "плэн", decide: "диса́йд", tomorrow: "тэмо́роу", probably: "про́бэбли", promise: "про́мис",
    fast: "фаст", expensive: "икспэ́нсив", tall: "тол", bad: "бэд", interesting: "и́нтрэстинг",
    ever: "э́вэ", already: "олрэ́ди", yet: "йет", just: "джаст", since: "синс",
    recently: "ри́сэнтли", last: "ласт", experience: "икспи́эриэнс", abroad: "эбро́д", lose: "луз",
    if: "иф", unless: "энлэ́с", arrive: "эра́йв", hurry: "ха́ри", miss: "мис",
    must: "маст", should: "шуд", allowed: "эла́уд", uniform: "ю́нифом", advance: "эдва́нс",
    build: "билд", write: "райт", invent: "инвэ́нт", use: "юз", grow: "гро́у",
    claim: "клэйм", admit: "эдми́т", deny: "дина́й", mention: "мэ́ншн",
    provided: "прэва́йдид", regret: "ригрэ́т", warn: "уо́н", suppose: "сэпо́уз",
    whose: "хуз", alternatively: "олтэ́нэтивли", however: "хауэ́вэ", relative: "рэ́лэтив", where: "уэ́э",
    suggest: "сэджэ́ст", recommend: "рэкэмэ́нд", avoid: "эво́йд", offer: "о́фэ", manage: "мэ́нидж",
    might: "майт", doubt: "даут", certainly: "сэ́тэнли", deduce: "дидью́с", perhaps: "пэхэ́пс",
    memory: "мэ́мэри", repeat: "рипи́т", recall: "рико́л", rule: "рул", practice: "прэ́ктис",
    planner: "плэ́нэ", environment: "инва́йрэнмэнт", journey: "джэ́ни", network: "нэ́туо́к", citizen: "си́тизн",
    meanwhile: "ми́нуайл", eventually: "ивэ́нчуэли", previously: "при́виэсли", afterwards: "а́фтэуэдз", finally: "фа́йнэли",
    barely: "бэ́эли", hardly: "ха́дли", scarcely: "скэ́эсли", seldom: "сэ́лдэм", rarely: "рэ́эли",
    otherwise: "а́зэуайз", possibility: "посэби́лэти", assumption: "эса́мпшн", outcome: "а́уткам", coincidence: "коуи́нсидэнс",
    emphasis: "э́мфэсис", highlight: "ха́йлайт", focus: "фо́укэс", crucial: "кру́шэл", priority: "прайо́рэти",
    arguably: "а́гюэбли", roughly: "ра́фли", apparently: "эпэ́рэнтли", presumably: "призью́мэбли", somewhat: "са́муот",
    insist: "инси́ст", demand: "дима́нд", essential: "исэ́ншэл", urgency: "э́джэнси", mandate: "мэ́ндэйт",
    omit: "оми́т", replace: "риплэ́йс", substitute: "са́бститьют", refer: "рифэ́", context: "ко́нтекст",
    postpone: "постпо́ун", abandon: "эбэ́ндэн", conduct: "кэнда́кт", discover: "диска́вэ", expand: "икспэ́нд",
    impression: "импрэ́шн", decision: "диси́жн", risk: "риск",
    responsibility: "риспонсэби́лэти", opportunity: "опэтью́нэти",
    inform: "инфо́м", gratitude: "грэ́титъюд", appreciate: "эпри́шиэйт", sincerity: "синсэ́рэти", courtesy: "кэ́тэси"
  };

  var C = window.VERSTA_COURSE;
  if (!C || !Array.isArray(C.vocabulary)) return;
  C.vocabulary.forEach(function (w) {
    if (RU[w.id]) w.ru = RU[w.id];
  });
})();
