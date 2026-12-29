'use server';

import { z } from 'zod';
import { sql } from 'drizzle-orm';

import { getDb } from '../db';
import { getWordPlan } from './queries';
import { wordReviews } from '../db/schema';
import { requireUser } from '../current-user';
import { getTashkentTime } from '../reminders/schedule';
import { GRADES, gradeWord, shouldSave } from './schedule';

import type { Grade } from './schedule';

// ----------------------------------------------------------------------

const inputSchema = z.object({
  courseSlug: z.string().max(100),
  word: z.string().max(200),
  grade: z.enum(GRADES),
});

/** Qayta yuborilgan javob oraliqni ikki marta uzaytirmaydi (shouldSave). */
export async function saveWordReview(courseSlug: string, word: string, grade: Grade) {
  const { id: userId } = await requireUser();
  const input = inputSchema.parse({ courseSlug, word, grade });
  const { today } = getTashkentTime(new Date());

  const { all } = await getWordPlan(input.courseSlug);
  const current = all.find(({ key }) => key === input.word);
  if (!current || !shouldSave(current, input.grade, today)) return;

  const next = {
    ...gradeWord(current.level, input.grade, current.lastSeen, today),
    misses: current.misses + (input.grade === 'unknown' ? 1 : 0),
  };

  await getDb()
    .insert(wordReviews)
    .values({ userId, word: input.word, ...next })
    .onConflictDoUpdate({
      target: [wordReviews.userId, wordReviews.word],
      set: { ...next, reviewedAt: sql`now()` },
      // Shu orada boshqa so'rov yozib ulgurgan bo'lsa
      ...(input.grade !== 'unknown' && { setWhere: sql`${wordReviews.dueOn} <= ${today}` }),
    });
}
