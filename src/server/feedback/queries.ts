import 'server-only';
import { eq, desc } from 'drizzle-orm';

import { getDb } from '../db';
import { days, users, courses, modules, feedback } from '../db/schema';

// ----------------------------------------------------------------------

export type FeedbackRow = Awaited<ReturnType<typeof getAllFeedback>>[number];

/** Faqat admin uchun: chaqirishdan oldin rol tekshiriladi. */
export async function getAllFeedback() {
  const rows = await getDb()
    .select({
      id: feedback.id,
      item: feedback.item,
      note: feedback.note,
      status: feedback.status,
      hidden: feedback.hidden,
      createdAt: feedback.createdAt,
      author: users.displayName,
      day: days.title,
      daySlug: days.slug,
      courseSlug: courses.slug,
    })
    .from(feedback)
    .innerJoin(users, eq(users.id, feedback.userId))
    .innerJoin(days, eq(days.id, feedback.dayId))
    .innerJoin(modules, eq(modules.id, days.moduleId))
    .innerJoin(courses, eq(courses.id, modules.courseId))
    .orderBy(desc(feedback.createdAt))
    .limit(500);

  // Kalit "tur:sarlavha": adminga sarlavhaning o'zi yetarli
  return rows.map((row) => ({ ...row, item: row.item.slice(row.item.indexOf(':') + 1) }));
}
