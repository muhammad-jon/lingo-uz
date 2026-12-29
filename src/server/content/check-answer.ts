import type { Question } from 'src/server/content/format';

// ----------------------------------------------------------------------

/** Katta-kichik harf, urg'u, ё/е, tinish belgisi va ortiqcha bo'shliq xato hisoblanmaydi. */
export const normalize = (value: string) =>
  value
    .normalize('NFC')
    .toLowerCase()
    .replace(/\u0301/g, '')
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/g, ' ')
    .trim();

export const isAnswered = (answer: string | undefined) => !!answer?.trim();

export function isCorrect(question: Question, answer: string | undefined) {
  if (answer === undefined) return false;
  return 'accept' in question
    ? question.accept.some((accepted) => normalize(accepted) === normalize(answer))
    : Number(answer) === question.answer;
}

export const correctAnswer = (question: Question) =>
  'accept' in question ? question.accept[0] : question.options[question.answer];
