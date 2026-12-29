import { normalize } from '../content/check-answer';

// ----------------------------------------------------------------------

/** Ketma-ket nechanchi marta bilgani bo'yicha: keyingi takrorgacha necha kun. */
export const INTERVALS = [1, 2, 4, 7, 14, 30, 60];

/** Bir o'tirishda: taxminan 5 daqiqa */
export const SESSION_SIZE = 20;

const DAY_MS = 24 * 60 * 60 * 1000;

export const addDays = (date: string, count: number) =>
  new Date(Date.parse(date) + count * DAY_MS).toISOString().slice(0, 10);

/** Urg'u yoki tinish belgisi tuzatilsa ham so'zning tarixi saqlanadi. */
export const getWordKey = (ru: string) => normalize(ru);

/** `level`: ketma-ket bilgan takrorlar soni. Bilmasa, so'z boshidan boshlaydi va ertaga qaytadi. */
export function gradeWord(level: number, known: boolean, today: string) {
  const next = known ? Math.min(level + 1, INTERVALS.length - 1) : 0;
  return { level: next, dueOn: addDays(today, INTERVALS[next]) };
}

// ----------------------------------------------------------------------

export type Learned<T> = T & {
  key: string;
  /** So'z o'tilgan kun */
  learnedOn: string;
};

export type WordState = { word: string; level: number; dueOn: string };

/** Bugun takrorlanadiganlar: avval muddati eng ko'p o'tgani va yomon bilingani. */
export function getDueWords<T>(words: Learned<T>[], states: WordState[], today: string) {
  const known = new Map(states.map((state) => [state.word, state]));
  const seen = new Set<string>();

  return words
    .filter(({ key }) => !seen.has(key) && seen.add(key))
    .map((word) => {
      const state = known.get(word.key);
      return {
        ...word,
        level: state?.level ?? 0,
        dueOn: state?.dueOn ?? addDays(word.learnedOn, INTERVALS[0]),
      };
    })
    .filter(({ dueOn }) => dueOn <= today)
    .sort((a, b) => (a.dueOn === b.dueOn ? a.level - b.level : a.dueOn < b.dueOn ? -1 : 1));
}
