'use server';

import { z } from 'zod';
import { eq, and, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { getQuestions } from './questions';
import { requireUser } from '../current-user';
import { isCorrect } from '../content/check-answer';
import { days, courses, modules, dayItems, quizAnswers } from '../db/schema';

// ----------------------------------------------------------------------

const inputSchema = z
  .array(
    z.object({
      dayId: z.string().uuid(),
      key: z.string().max(64),
      /** Variant raqami yoki yozilgan javob */
      answer: z.string().max(500),
    })
  )
  .min(1)
  .max(100);

export type AnswerInput = z.infer<typeof inputSchema>[number];

/** Javoblarni yozadi. To'g'riligini brauzer emas, server hal qiladi. */
export async function saveAnswers(input: AnswerInput[]) {
  const { id: userId } = await requireUser();
  const answers = inputSchema.parse(input);
  const db = getDb();

  const items = await db
    .select({ dayId: dayItems.dayId, type: dayItems.type, data: dayItems.data })
    .from(dayItems)
    .innerJoin(days, eq(days.id, dayItems.dayId))
    .innerJoin(modules, eq(modules.id, days.moduleId))
    .innerJoin(courses, eq(courses.id, modules.courseId))
    .where(
      and(
        eq(courses.status, 'published'),
        inArray(
          dayItems.dayId,
          answers.map(({ dayId }) => dayId)
        )
      )
    );

  const questions = new Map(
    items.flatMap((item) =>
      getQuestions(item).map(({ key, question }) => [`${item.dayId}:${key}`, question])
    )
  );

  const rows = answers.map(({ dayId, key, answer }) => {
    const question = questions.get(`${dayId}:${key}`);
    if (!question) throw new Error("Savol o'zgargan, sahifani yangilang");

    return {
      userId,
      dayId,
      questionKey: key,
      correct: isCorrect(question, answer),
      answer: 'options' in question ? question.options[Number(answer)] ?? '' : answer.trim(),
    };
  });

  await db.insert(quizAnswers).values(rows);
}
