'use server';

import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getDb } from '../db';
import { requireUser } from '../current-user';
import { getStreak } from '../queries/courses';
import { getDayScore } from '../answers/queries';
import { days, courses, modules, dayCompletions } from '../db/schema';

// ----------------------------------------------------------------------

/** Tugatilganda bayram oynasi uchun natijani qaytaradi */
export async function setDayDone(courseSlug: string, daySlug: string, done: boolean) {
  const { id: userId } = await requireUser();
  const db = getDb();

  const [day] = await db
    .select({ id: days.id })
    .from(days)
    .innerJoin(modules, eq(modules.id, days.moduleId))
    .innerJoin(courses, eq(courses.id, modules.courseId))
    .where(
      and(
        eq(courses.slug, String(courseSlug)),
        eq(days.slug, String(daySlug)),
        eq(courses.status, 'published')
      )
    );

  if (!day) throw new Error('Kun topilmadi');

  if (done) {
    await db.insert(dayCompletions).values({ userId, dayId: day.id }).onConflictDoNothing();
  } else {
    await db
      .delete(dayCompletions)
      .where(and(eq(dayCompletions.userId, userId), eq(dayCompletions.dayId, day.id)));
  }

  revalidatePath('/[locale]/dashboard', 'layout');

  if (!done) return null;

  const [streak, score] = await Promise.all([getStreak(), getDayScore(day.id)]);
  return { streak, score };
}

export type DayResult = NonNullable<Awaited<ReturnType<typeof setDayDone>>>;
