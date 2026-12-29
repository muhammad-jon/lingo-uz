import { normalize } from '../content/check-answer';

// ----------------------------------------------------------------------

/** Pog'ona bo'yicha: keyingi takrorgacha necha kun. */
export const INTERVALS = [1, 3, 7, 16, 35, 80];

/** Oxirgi oraliqdan keyin ham bilgan so'z o'rganilgan: navbatga boshqa tushmaydi. */
export const LEARNED_LEVEL = INTERVALS.length;

/** Kamida ikki hafta eslab qoladigan so'z */
export const STRONG_LEVEL = 3;

/** Bir o'tirishda: taxminan 5 daqiqa */
export const SESSION_SIZE = 20;

/** Shuncha so'z takrorlansa, me'yor tugamagan bo'lsa ham kun olovga o'tadi */
export const STREAK_WORDS = 10;

/** Bir so'zga o'rtacha 15 soniya */
export const getReviewMinutes = (count: number) => Math.ceil(count / 4);

export const GRADES = ['unknown', 'known', 'easy'] as const;

export type Grade = (typeof GRADES)[number];

const DAY_MS = 24 * 60 * 60 * 1000;

export const addDays = (date: string, count: number) =>
  new Date(Date.parse(date) + count * DAY_MS).toISOString().slice(0, 10);

const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

/** Urg'u yoki tinish belgisi tuzatilsa ham so'zning tarixi saqlanadi. */
export const getWordKey = (ru: string) => normalize(ru);

/**
 * Bilmagan so'z ertaga qaytadi, lekin nolga tushmaydi: ikki pog'ona pastga.
 * "Oson" uch pog'ona sakraydi. `lastSeen`: oxirgi takror yoki so'z o'tilgan kun.
 */
export function gradeWord(level: number, grade: Grade, lastSeen: string, today: string) {
  if (grade === 'unknown') return { level: Math.max(0, level - 2), dueOn: addDays(today, 1) };

  let next = Math.min(level + (grade === 'easy' ? 3 : 1), LEARNED_LEVEL);

  // Kechikib so'ralganda ham eslagan bo'lsa, o'sha tanaffusdan qisqa oraliq kerak emas
  const gap = daysBetween(lastSeen, today);
  while (next < LEARNED_LEVEL - 1 && INTERVALS[next] < gap) next += 1;

  return { level: next, dueOn: addDays(today, INTERVALS[Math.min(next, INTERVALS.length - 1)]) };
}

// ----------------------------------------------------------------------

/**
 * Rejadan tashqari mashqda (kun bo'yicha, qiyin, hammasi) bilgani hech narsani o'zgartirmaydi: ketma-ket
 * takrorlash so'zni "o'rganildi" qilib qo'ymasin. Bilmagani esa ertangi navbatga tushadi, kuniga bir marta.
 */
export const shouldSave = (
  word: { failed: boolean; level: number; dueOn: string; lastSeen: string },
  grade: Grade,
  today: string
) =>
  (word.level < LEARNED_LEVEL && word.dueOn <= today) ||
  (grade === 'unknown' && !(word.failed && word.lastSeen === today));

export type Learned<T> = T & {
  key: string;
  /** So'z o'tilgan kun */
  learnedOn: string;
};

export type WordState = {
  word: string;
  level: number;
  misses: number;
  dueOn: string;
  reviewedOn: string;
};

/** Navbat qancha uzun bo'lsa, kunlik me'yor shuncha katta, lekin 40 tadan oshmaydi */
const getDailyGoal = (total: number) => (total > 120 && 40) || (total > 40 && 30) || 20;

/**
 * Takrorlanadigan so'zlar va bugungi me'yordan qolgani. Tartib: kecha bilmaganlari, keyin oralig'iga
 * nisbatan eng ko'p kechikkani. Shunda vaqt yetmasa, yaxshi bilingan so'zlar kutadi.
 */
export function getReviewPlan<T>(words: Learned<T>[], states: WordState[], today: string) {
  const known = new Map(states.map((state) => [state.word, state]));
  const seen = new Set<string>();

  const all = words
    .filter(({ key }) => !seen.has(key) && seen.add(key))
    .map((word) => {
      const state = known.get(word.key);
      const level = state?.level ?? 0;
      const lastSeen = state?.reviewedOn ?? word.learnedOn;
      // Birinchi oraliqdan boshqa 1 kunlik muddat faqat bilmagan so'zda bo'ladi
      const failed = !!state && state.dueOn <= addDays(state.reviewedOn, 1);
      return {
        ...word,
        level,
        misses: state?.misses ?? 0,
        lastSeen,
        dueOn: state?.dueOn ?? addDays(word.learnedOn, INTERVALS[0]),
        failed,
        strong: level >= STRONG_LEVEL && !failed,
        lateness: daysBetween(lastSeen, today) / (INTERVALS[level] ?? Infinity),
      };
    });

  const due = all
    .filter(({ level, dueOn }) => level < LEARNED_LEVEL && dueOn <= today)
    .sort((a, b) => Number(b.failed) - Number(a.failed) || b.lateness - a.lateness);

  const doneToday = states.filter(({ reviewedOn }) => reviewedOn === today).length;

  const todayCount = Math.max(
    0,
    Math.min(due.length, getDailyGoal(due.length + doneToday) - doneToday)
  );

  // Qiynalgan so'z mustahkam bo'lguncha shu ro'yxatda turadi
  const hard = all
    .filter(({ level, misses, failed }) => failed || (misses > 0 && level < STRONG_LEVEL))
    .sort((a, b) => b.misses - a.misses || a.level - b.level);

  return {
    all,
    due,
    doneToday,
    hard,
    /** Bugungi me'yordan qolgani */
    todayCount,
    /** Dars boshida: kuniga bir o'tirishdan oshmasin, dars cho'zilib ketadi */
    lessonCount: Math.max(0, Math.min(todayCount, SESSION_SIZE - doneToday)),
    total: all.length,
    strong: all.filter(({ strong }) => strong).length,
    learned: all.filter(({ level }) => level >= LEARNED_LEVEL).length,
  };
}
