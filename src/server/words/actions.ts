'use server';

import { z } from 'zod';
import { eq, and, sql } from 'drizzle-orm';

import { getDb } from '../db';
import { gradeWord } from './schedule';
import { getReviewQueue } from './queries';
import { wordReviews } from '../db/schema';
import { requireUser } from '../current-user';
import { getTashkentTime } from '../reminders/schedule';

// ----------------------------------------------------------------------

const inputSchema = z.object({
  courseSlug: z.string().max(100),
  word: z.string().max(200),
  known: z.boolean(),
});

/** Bugun navbatda bo'lmagan so'z o'zgarmaydi: qayta yuborilgan javob oraliqni ikki marta uzaytirmaydi. */
export async function saveWordReview(courseSlug: string, word: string, known: boolean) {
  const { id: userId } = await requireUser();
  const input = inputSchema.parse({ courseSlug, word, known });
  const { today } = getTashkentTime(new Date());

  const queue = await getReviewQueue(input.courseSlug);
  if (!queue.some(({ key }) => key === input.word)) return;

  const db = getDb();

  const [state] = await db
    .select({ level: wordReviews.level })
    .from(wordReviews)
    .where(and(eq(wordReviews.userId, userId), eq(wordReviews.word, input.word)));

  const next = gradeWord(state?.level ?? 0, input.known, today);

  await db
    .insert(wordReviews)
    .values({ userId, word: input.word, ...next })
    .onConflictDoUpdate({
      target: [wordReviews.userId, wordReviews.word],
      set: { ...next, reviewedAt: sql`now()` },
      // Shu orada boshqa so'rov yozib ulgurgan bo'lsa
      setWhere: sql`${wordReviews.dueOn} <= ${today}`,
    });
}
