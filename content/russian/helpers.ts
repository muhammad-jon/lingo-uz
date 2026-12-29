import type { Voice } from './voice';

import { say } from './voice';

// ----------------------------------------------------------------------

/** Variantli savol: `answer` 0 dan */
export const pick = (
  question: string,
  options: string[],
  answer: number,
  explanation: string,
  audio?: string
) => ({ question, options, answer, explanation, audio: audio && say(audio) });

/** Yozma javobli savol: birinchi javob namuna */
export const typed = (
  question: string,
  accept: string | string[],
  explanation: string,
  audio?: string
) => ({ question, accept: [accept].flat(), explanation, audio: audio && say(audio) });

type WordOptions = { hint?: string; example?: string; voice?: Voice; audio?: string };

export const word = (ru: string, uz: string, options: WordOptions = {}) => ({
  ru,
  uz,
  hint: options.hint,
  example: options.example,
  audio: say(options.audio ?? ru, options.voice),
});

/** Ovozli gap: daftardagi ko'chirish va eshitib yozish uchun */
export const phrase = (ru: string, uz: string) => ({ ru, uz, audio: say(ru) });

const SPEAKERS = {
  jasur: 'Jasur',
  dima: 'Dima',
  anna: 'Anna Sergeyevna',
  nilufar: 'Nilufar',
  madina: 'Madina',
  lena: 'Lena',
  olga: 'Olga',
  viktor: 'Viktor',
  rustam: 'Rustam aka',
  sveta: 'Svetlana',
  svetafast: 'Svetlana',
};

export const line = (
  voice: keyof typeof SPEAKERS,
  ru: string,
  uz: string,
  speaker = SPEAKERS[voice]
) => ({ speaker, ru, uz, audio: say(ru, voice) });
