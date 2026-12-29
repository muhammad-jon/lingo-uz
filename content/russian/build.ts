import type { Build } from '../../src/server/content/format';

import { say } from './voice';

// ----------------------------------------------------------------------

/** Gap o'rtasida ham katta harf bilan yoziladi. Qolgan so'zlar kichik: katta harf javobni aytib qo'ymasin. */
const NAMES = [
  ...['Жасу́р', 'Ди́ма', 'Ле́на', 'О́льга', 'А́нна', 'Серге́евна', 'Нилуфа́р', 'Руста́м'],
  ...['Узбекиста́на', 'Росси́и', 'Москвы́', 'Каза́ни', 'Сама́ры'],
];

const getTiles = (sentence: string) =>
  sentence
    .replace(/[.,!?…«»—:]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (NAMES.includes(word) ? word : word.toLowerCase()));

type Options = {
  /** Ortiqcha so'zlar: "вас ты" */
  extra?: string;
  /** Boshqa to'g'ri tartib */
  also?: string[];
};

/** Bosib gap tuzish: ["Bu — mushuk.", "Э́то кот.", { extra: "я" }] */
export const build = (sentences: [uz: string, ru: string, options?: Options][]): Build => ({
  sentences: sentences.map(([uz, ru, { extra = '', also = [] } = {}]) => ({
    uz,
    ru,
    audio: say(ru),
    answers: [ru, ...also].map(getTiles),
    extra: extra.split(' ').filter(Boolean),
  })),
});
