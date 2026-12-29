import type { Question } from 'src/server/content/format';

// ----------------------------------------------------------------------

/**
 * Katta-kichik harf, urg'u, ё/е, tinish belgisi va ortiqcha bo'shliq xato hisoblanmaydi.
 * Raqamni qanday bo'lib yozish ham: "38-06" = "3 8 0 6" = "3806".
 */
export const normalize = (value: string) =>
  value
    .normalize('NFC')
    .toLowerCase()
    .replace(/\u0301/g, '')
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/g, ' ')
    .replace(/(\d) (?=\d)/g, '$1')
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
