/* eslint-disable no-restricted-syntax, no-await-in-loop -- xabarlar ketma-ket yuboriladi: Telegram tezlikni cheklaydi */
import 'server-only';
import { eq, or, lt, and, asc, sql, gte, lte, isNull, isNotNull } from 'drizzle-orm';

import { getDb } from '../db';
import { loadWordPlan } from '../words/plan';
import { reviewMessage, reminderMessage } from './messages';
import { callTelegram, isUnreachable } from '../telegram/api';
import { LATE_HOURS, planReminder, getTashkentTime } from './schedule';
import {
  days,
  users,
  courses,
  modules,
  dayItems,
  quizAnswers,
  wordReviews,
  dayCompletions,
} from '../db/schema';

// ----------------------------------------------------------------------

const toDate = (column: unknown) =>
  sql<string | null>`to_char(max(${column}) at time zone 'Asia/Tashkent', 'YYYY-MM-DD')`;

type User = typeof users.$inferSelect;

async function getNextLesson(userId: string, goal: User['goal']) {
  const forGoal = sql`(${dayItems.goal} is null or ${dayItems.goal} = ${goal})`;

  const rows = await getDb()
    .select({
      slug: days.slug,
      title: days.title,
      course: courses.slug,
      number: sql<number>`(row_number() over (partition by ${courses.id} order by ${modules.position}, ${days.position}))::int`,
      minutes: sql<number>`coalesce((select sum(${dayItems.minutes}) from ${dayItems} where ${dayItems.dayId} = ${days.id} and ${forGoal}), 0)::int`,
      coreMinutes: sql<number>`coalesce((select sum(${dayItems.minutes}) from ${dayItems} where ${dayItems.dayId} = ${days.id} and ${dayItems.core} and ${forGoal}), 0)::int`,
      doneAt: dayCompletions.completedAt,
    })
    .from(days)
    .innerJoin(modules, eq(modules.id, days.moduleId))
    .innerJoin(courses, eq(courses.id, modules.courseId))
    .leftJoin(
      dayCompletions,
      and(eq(dayCompletions.dayId, days.id), eq(dayCompletions.userId, userId))
    )
    .where(eq(courses.status, 'published'))
    .orderBy(asc(courses.createdAt), asc(modules.position), asc(days.position));

  return { lesson: rows.find((row) => !row.doneAt) ?? null, lastCourse: rows.at(-1)?.course };
}

/** Bugungi dars va so'zlar. Dars ham, so'z ham qolmagan bo'lsa null. */
async function getMessage(user: Pick<User, 'id' | 'goal'>, appUrl: string, now: Date) {
  const { lesson, lastCourse } = await getNextLesson(user.id, user.goal);
  const course = lesson?.course ?? lastCourse;
  if (!course) return null;

  const courseUrl = `${appUrl}/uz/dashboard/courses/${course}`;
  const { todayCount, lessonCount } = await loadWordPlan(user, course, now);
  const url = `${courseUrl}/words/?mode=today`;

  // Xabardagi son dars boshida chiqadigani bilan bir xil bo'lsin
  if (lesson) {
    return reminderMessage(
      { ...lesson, url: `${courseUrl}/${lesson.slug}/` },
      { count: lessonCount, url }
    );
  }

  return todayCount ? reviewMessage({ count: todayCount, url }) : null;
}

/** Vaqti kelgan eslatmalarni yuboradi. Bir necha server birga chaqirsa ham xabar bitta ketadi. */
export async function sendDueReminders(appUrl: string, now = new Date()) {
  const db = getDb();
  const { today, hour } = getTashkentTime(now);

  const due = await db
    .select()
    .from(users)
    .where(
      and(
        isNotNull(users.telegramId),
        lte(users.reminderHour, hour),
        gte(users.reminderHour, hour - LATE_HOURS),
        or(isNull(users.remindedOn), lt(users.remindedOn, today))
      )
    );

  let sent = 0;

  for (const user of due) {
    const [[completed], [answered], [reviewed]] = await Promise.all([
      db
        .select({ on: toDate(dayCompletions.completedAt) })
        .from(dayCompletions)
        .where(eq(dayCompletions.userId, user.id)),
      db
        .select({ on: toDate(quizAnswers.createdAt) })
        .from(quizAnswers)
        .where(eq(quizAnswers.userId, user.id)),
      db
        .select({ on: toDate(wordReviews.reviewedAt) })
        .from(wordReviews)
        .where(eq(wordReviews.userId, user.id)),
    ]);

    const plan = planReminder({
      today,
      remindedOn: user.remindedOn,
      misses: user.reminderMisses,
      activeOn: [completed.on, answered.on, reviewed.on].filter(Boolean).sort().pop() ?? null,
      doneToday: completed.on === today,
    });

    const message = plan.send ? await getMessage(user, appUrl, now) : null;

    if (message) {
      // Avval band qilinadi: shu orada boshqa server yuborgan yoki vaqt o'zgargan bo'lsa, o'tkaziladi
      const claimed = await db
        .update(users)
        .set({ remindedOn: today, reminderMisses: plan.misses })
        .where(
          and(
            eq(users.id, user.id),
            eq(users.reminderHour, user.reminderHour!),
            or(isNull(users.remindedOn), lt(users.remindedOn, today))
          )
        )
        .returning({ id: users.id });

      if (claimed.length) {
        try {
          await callTelegram('sendMessage', {
            chat_id: user.telegramId,
            ...message,
          });
          sent += 1;
        } catch (error) {
          // Botni bloklaganga qayta yozilmaydi. Boshqa xatoda keyingi daqiqada yana urinib ko'riladi.
          await db
            .update(users)
            .set(
              isUnreachable(error)
                ? { reminderHour: null }
                : { remindedOn: user.remindedOn, reminderMisses: user.reminderMisses }
            )
            .where(eq(users.id, user.id));
          console.error('Eslatma yuborilmadi:', error instanceof Error ? error.message : error);
        }
      }
    }
  }

  return sent;
}
