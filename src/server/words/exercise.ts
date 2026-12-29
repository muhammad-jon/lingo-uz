import { STRONG_LEVEL } from './schedule';

// ----------------------------------------------------------------------

/** listen: eshitib tarjimasini tanlash, recall: ovoz chiqarib aytish, type: ruscha yozish */
export type Exercise =
  | { type: 'listen'; options: string[] }
  | { type: 'recall' }
  | { type: 'type' };

type Word = { ru: string; uz: string; audio?: string; level: number };

const OPTIONS = 4;

const MAX_TYPED_WORDS = 3;

/** "bormoq, ketmoq (piyoda)" → ["bormoq", "ketmoq"] */
const getMeanings = (uz: string) =>
  uz
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .split(/[,;/]/)
    .map((part) => part.replace(/[.!?…]/g, '').trim())
    .filter(Boolean);

/** "до́лжен, должна́" yoki "Вы не могли́ бы…?" kabilarni aynan shunday yozish shart emas */
const isTypeable = (ru: string) =>
  /^[а-яё -]+[.!?]?$/i.test(ru.replace(/\u0301/g, '')) && ru.split(' ').length <= MAX_TYPED_WORDS;

function shuffle<T>(list: T[]) {
  return list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value);
}

/** Boshqa so'zlarning tarjimalari. Ma'nosi yaqini olinmaydi: ikkita to'g'ri javob bo'lib qolmasin. */
function getOptions(word: Word, all: Word[]) {
  const options = [word.uz];
  const used = new Set(getMeanings(word.uz));

  shuffle(all).some(({ uz }) => {
    const meanings = getMeanings(uz);
    if (!meanings.some((meaning) => used.has(meaning))) {
      options.push(uz);
      meanings.forEach((meaning) => used.add(meaning));
    }
    return options.length === OPTIONS;
  });

  return options.length === OPTIONS ? shuffle(options) : null;
}

/** So'z mustahkamlangani sari mashq qiyinlashadi: tanish → aytish → yozish */
export function getExercise(word: Word, all: Word[]): Exercise {
  if (word.level === 0 && word.audio) {
    const options = getOptions(word, all);
    if (options) return { type: 'listen', options };
  }

  return { type: word.level >= STRONG_LEVEL && isTypeable(word.ru) ? 'type' : 'recall' };
}
