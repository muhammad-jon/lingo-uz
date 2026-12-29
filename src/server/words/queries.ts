import 'server-only';

import { loadWordPlan } from './plan';
import { getExercise } from './exercise';
import { requireUser } from '../current-user';

import type { Exercise } from './exercise';
import type { Words } from '../content/format';

// ----------------------------------------------------------------------

type Word = Words['words'][number];

export type DueWord = Pick<Word, 'ru' | 'uz' | 'example' | 'audio' | 'image'> & {
  key: string;
  exercise: Exercise;
};

export async function getWordPlan(courseSlug: string) {
  const plan = await loadWordPlan(await requireUser(), courseSlug);

  return {
    ...plan,
    /** Mashq turi bilan. Brauzerga faqat keraklisi yuboriladi. */
    toQuestions: (words: typeof plan.all) =>
      words.map(
        (word): DueWord => ({
          key: word.key,
          ru: word.ru,
          uz: word.uz,
          example: word.example,
          audio: word.audio,
          image: word.image,
          exercise: getExercise(word, plan.all),
        })
      ),
  };
}
