import type { CourseContent } from '../../src/server/content/format';

import { getWordKey } from '../../src/server/words/schedule';

// ----------------------------------------------------------------------

/** Chizilishi: scripts/art. Faqat rasmi ma'nosini aniq ko'rsatadigan so'zlar. */
const WORDS: Record<string, string> = {
  метро: 'metro',
  касса: 'kassa',
  ресторан: 'restoran',
  театр: 'teatr',
  сок: 'sok',
  торт: 'tort',
  мама: 'mama',
  кот: 'kot',
  паспорт: 'pasport',
  такси: 'taksi',
  парк: 'park',
  аптека: 'apteka',
  хостел: 'hostel',
  вода: 'voda',
  работа: 'rabota',
  магазин: 'magazin',
  чай: 'chay',
  кофе: 'kofe',
  ключ: 'klyuch',
  телефон: 'telefon',
  центр: 'tsentr',
  гость: 'gost',
  'доброе утро': 'utro',
  'добрый день': 'den',
  'добрый вечер': 'vecher',
  друг: 'drug',
  подруга: 'podruga',
  студент: 'student',
  студентка: 'studentka',
  администратор: 'administrator',
  россия: 'rossiya',
  узбекистан: 'uzbekistan',
  город: 'gorod',
  номер: 'nomer',
  врач: 'vrach',
  учитель: 'uchitel',
  водитель: 'voditel',
  повар: 'povar',
  продавец: 'prodavets',
  строитель: 'stroitel',
  официант: 'ofitsiant',
  семья: 'semya',
  папа: 'papa',
  брат: 'brat',
  сестра: 'sestra',
  сын: 'syn',
  дочь: 'doch',
  муж: 'muzh',
  жена: 'zhena',
  бабушка: 'babushka',
  дедушка: 'dedushka',
  окно: 'okno',
  комната: 'komnata',
  стол: 'stol',
  сумка: 'sumka',
  деньги: 'dengi',
  машина: 'mashina',
  ребенок: 'rebyonok',
  дети: 'deti',
  ручка: 'ruchka',
  книга: 'kniga',
  документ: 'dokument',
  вещи: 'veshchi',
  зарядка: 'zaryadka',
  вопрос: 'vopros',
  работать: 'rabotat',
  читать: 'chitat',
  слушать: 'slushat',
  смотреть: 'smotret',
  отдыхать: 'otdykhat',
  завтракать: 'zavtrakat',
  обедать: 'obedat',
  ужинать: 'uzhinat',
  думать: 'dumat',
  гулять: 'gulyat',
  играть: 'igrat',
  говорить: 'govorit',
  быстро: 'bystro',
  медленно: 'medlenno',
  утром: 'utro',
  днем: 'den',
  вечером: 'vecher',
  ночью: 'noch',
  'каждый день': 'kazhdyy-den',
  много: 'mnogo',
  мало: 'malo',
  коллега: 'kollega',
  начальник: 'rustam',
  смена: 'smena',
  перерыв: 'pereryv',
  выходной: 'vykhodnoy',
  зарплата: 'zarplata',
  можно: 'mozhno',
  нельзя: 'nelzya',
};

const SPEAKERS: Record<string, string> = {
  Jasur: 'jasur',
  Dima: 'dima',
  'Anna Sergeyevna': 'anna',
  Nilufar: 'nilufar',
  Madina: 'madina',
  Lena: 'lena',
  Olga: 'olga',
  Viktor: 'viktor',
  'Rustam aka': 'rustam',
  Svetlana: 'svetlana',
};

export const picture = (name: string) => `/images/course/${name}.webp`;

const find = (names: Record<string, string>, key: string) =>
  names[key] ? { image: picture(names[key]) } : {};

/** Lug'atdagi so'zlarga rasm, dialogdagi qahramonlarga yuz qo'shadi */
export const withPictures = (modules: CourseContent['modules']): CourseContent['modules'] =>
  modules.map((module) => ({
    ...module,
    days: module.days.map((day) => ({
      ...day,
      items: day.items.map((item) => {
        if (item.type === 'words' && item.data.vocab) {
          const words = item.data.words.map((word) => ({
            ...word,
            ...find(WORDS, getWordKey(word.ru)),
          }));
          return { ...item, data: { ...item.data, words } };
        }
        if (item.type === 'dialog') {
          const scenes = item.data.scenes.map((scene) => ({
            ...scene,
            lines: scene.lines.map((line) => ({ ...line, ...find(SPEAKERS, line.speaker) })),
          }));
          return { ...item, data: { ...item.data, scenes } };
        }
        return item;
      }),
    })),
  }));
