import 'server-only';
import { eq, or, and, asc, sql, isNull } from 'drizzle-orm';

import { getDb } from '../db';
import { requireUser } from '../current-user';
import { getWordKey, getReviewPlan } from './schedule';
import { getTashkentTime } from '../reminders/schedule';
import { days, courses, modules, dayItems, wordReviews, dayCompletions } from '../db/schema';

import type { Learned } from './schedule';
import type { Words } from '../content/format';

// ----------------------------------------------------------------------

type Word = Words['words'][number];

export type DueWord = Pick<Word, 'ru' | 'uz' | 'example' | 'audio'> & { key: string };

/** Brauzerga faqat keraklisi yuboriladi */
export const toDueWord = ({ key, ru, uz, example, audio }: DueWord): DueWord => ({
  key,
  ru,
  uz,
  example,
  audio,
});

/** O'quvchi tugatgan kunlardagi lug'at: hammasi, bugungi va qiyin so'zlar, me'yor va natija. */
export async function getWordPlan(courseSlug: string) {
  const { id: userId, goal } = await requireUser();
  const db = getDb();

  const [items, states] = await Promise.all([
    db
      .select({
        data: dayItems.data,
        daySlug: days.slug,
        learnedOn: sql<string>`to_char(${dayCompletions.completedAt} at time zone 'Asia/Tashkent', 'YYYY-MM-DD')`,
      })
      .from(dayItems)
      .innerJoin(days, eq(days.id, dayItems.dayId))
      .innerJoin(modules, eq(modules.id, days.moduleId))
      .innerJoin(courses, eq(courses.id, modules.courseId))
      .innerJoin(
        dayCompletions,
        and(eq(dayCompletions.dayId, days.id), eq(dayCompletions.userId, userId))
      )
      .where(
        and(
          eq(courses.slug, courseSlug),
          eq(courses.status, 'published'),
          eq(dayItems.type, 'words'),
          sql`(${dayItems.data} ->> 'vocab')::boolean`,
          or(isNull(dayItems.goal), eq(dayItems.goal, goal))
        )
      )
      .orderBy(asc(modules.position), asc(days.position), asc(dayItems.position)),
    db
      .select({
        word: wordReviews.word,
        level: wordReviews.level,
        misses: wordReviews.misses,
        dueOn: wordReviews.dueOn,
        reviewedOn: sql<string>`to_char(${wordReviews.reviewedAt} at time zone 'Asia/Tashkent', 'YYYY-MM-DD')`,
      })
      .from(wordReviews)
      .where(eq(wordReviews.userId, userId)),
  ]);

  const words = items.flatMap(({ data, daySlug, learnedOn }) =>
    (data as Words).words.map(
      (word): Learned<Word & { daySlug: string }> => ({
        ...word,
        daySlug,
        learnedOn,
        key: getWordKey(word.ru),
      })
    )
  );

  return getReviewPlan(words, states, getTashkentTime(new Date()).today);
}
