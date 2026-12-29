import { createHash } from 'crypto';

import type { Quiz, Dialog, Question } from '../content/format';

// ----------------------------------------------------------------------

/** Izoh va bezakdan tashqari hammasi: izoh tuzatilsa natijalar saqlanadi, savol o'zgarsa yangi savol. */
export function getQuestionKey({ explanation, sign, image, ...question }: Question) {
  const sorted = Object.entries(question)
    .filter(([, value]) => value !== undefined)
    // jsonb kalitlar tartibini o'zgartirishi mumkin
    .sort(([a], [b]) => (a < b ? -1 : 1));

  return createHash('sha256').update(JSON.stringify(sorted)).digest('hex').slice(0, 24);
}

export type KeyedQuestion = { key: string; question: Question };

/** Mashg'ulotdagi savollar, ekrandagi tartibda. */
export function getQuestions({ type, data }: { type: string; data: unknown }): KeyedQuestion[] {
  let questions: Question[] = [];

  if (type === 'quiz') {
    ({ questions } = data as Quiz);
  } else if (type === 'dialog') {
    const { choice } = data as Dialog;
    if (choice) questions = [choice];
  }

  return questions.map((question) => ({ key: getQuestionKey(question), question }));
}
