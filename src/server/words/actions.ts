'use server';

import { z } from 'zod';
import { sql } from 'drizzle-orm';

import { getDb } from '../db';
import { getWordPlan } from './queries';
import { wordReviews } from '../db/schema';
import { requireUser } from '../current-user';
import { GRADES, gradeWord } from './schedule';
import { getTashkentTime } from '../reminders/schedule';

import type { Grade } from './schedule';

// ----------------------------------------------------------------------

const inputSchema = z.object({
  courseSlug: z.string().max(100),
  word: z.string().max(200),
  grade: z.enum(GRADES),
});

/** Bugun navbatda bo'lmagan so'z o'zgarmaydi: qayta yuborilgan javob oraliqni ikki marta uzaytirmaydi. */
export async function saveWordReview(courseSlug: string, word: string, grade: Grade) {
  const { id: userId } = await requireUser();
  const input = inputSchema.parse({ courseSlug, word, grade });
  const { today } = getTashkentTime(new Date());

  const { due } = await getWordPlan(input.courseSlug);
  const current = due.find(({ key }) => key === input.word);
  if (!current) return;

  const next = gradeWord(current.level, input.grade, current.lastSeen, today);

  await getDb()
    .insert(wordReviews)
    .values({ userId, word: input.word, ...next })
    .onConflictDoUpdate({
      target: [wordReviews.userId, wordReviews.word],
      set: { ...next, reviewedAt: sql`now()` },
      // Shu orada boshqa so'rov yozib ulgurgan bo'lsa
      setWhere: sql`${wordReviews.dueOn} <= ${today}`,
    });
}
