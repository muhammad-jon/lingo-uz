import 'server-only';
import { or, eq, and, asc, sql, isNull, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { loadWordPlan } from './plan';
import { getWordKey } from './schedule';
import { getExercise } from './exercise';
import { getPictures } from '../achievements';
import { days, dayItems } from '../db/schema';
import { requireUser } from '../current-user';

import type { Exercise } from './exercise';
import type { Words } from '../content/format';
import type { Roadmap } from '../queries/courses';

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

/** Kursdagi rasmli so'zlar, hafta bo'yicha: o'tilmagani ham. Rasmi yo'q hafta chiqmaydi. */
export async function getCollection(roadmap: Roadmap) {
  const { goal } = await requireUser();

  if (!roadmap.modules.length) return [];

  const [plan, rows] = await Promise.all([
    getWordPlan(roadmap.slug),
    getDb()
      .select({ moduleId: days.moduleId, data: dayItems.data })
      .from(dayItems)
      .innerJoin(days, eq(days.id, dayItems.dayId))
      .where(
        and(
          inArray(
            days.moduleId,
            roadmap.modules.map(({ id }) => id)
          ),
          eq(dayItems.type, 'words'),
          sql`(${dayItems.data} ->> 'vocab')::boolean`,
          or(isNull(dayItems.goal), eq(dayItems.goal, goal))
        )
      )
      .orderBy(asc(days.position), asc(dayItems.position)),
  ]);

  return roadmap.modules
    .map(({ id, title }) => ({
      id,
      title,
      pictures: getPictures(
        rows
          .filter(({ moduleId }) => moduleId === id)
          .flatMap(({ data }) => (data as Words).words)
          .map(({ ru, uz, image, audio }) => ({ key: getWordKey(ru), ru, uz, image, audio })),
        plan.all
      ),
    }))
    .filter(({ pictures }) => pictures.length);
}

export type Collection = Awaited<ReturnType<typeof getCollection>>;
