'use server';

import { z } from 'zod';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { eq, gt, and, desc, count } from 'drizzle-orm';

import { getDb } from '../db';
import { feedback } from '../db/schema';
import { requireUser } from '../current-user';
import { getDayItems } from '../queries/courses';
import { MAX_NOTE_LENGTH, FEEDBACK_STATUSES } from './status';

import type { FeedbackStatus } from './status';

// ----------------------------------------------------------------------

const DAY_MS = 24 * 60 * 60 * 1000;

const MAX_PER_DAY = 20;

const itemSchema = z.object({ dayId: z.string().uuid(), item: z.string().min(1).max(300) });

const noteSchema = z.string().trim().min(1).max(MAX_NOTE_LENGTH);

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(FEEDBACK_STATUSES).optional(),
  hidden: z.boolean().optional(),
});

/** Kim yozgani brauzerga yuborilmaydi: faqat "o'zimniki" belgisi */
export type ItemFeedback = { id: string; note: string; status: FeedbackStatus; mine: boolean };

export async function getItemFeedback(dayId: string, item: string): Promise<ItemFeedback[]> {
  const { id: userId } = await requireUser();
  const input = itemSchema.parse({ dayId, item });

  const rows = await getDb()
    .select({
      id: feedback.id,
      note: feedback.note,
      status: feedback.status,
      userId: feedback.userId,
    })
    .from(feedback)
    .where(
      and(
        eq(feedback.dayId, input.dayId),
        eq(feedback.item, input.item),
        eq(feedback.hidden, false)
      )
    )
    .orderBy(desc(feedback.createdAt))
    .limit(100);

  return rows.map(({ userId: author, ...row }) => ({ ...row, mine: author === userId }));
}

/** Kunlik chegaraga yetgan bo'lsa null */
export async function sendFeedback(
  dayId: string,
  item: string,
  text: string
): Promise<ItemFeedback | null> {
  const { id: userId } = await requireUser();
  const input = itemSchema.parse({ dayId, item });
  const note = noteSchema.parse(text);
  const db = getDb();

  const [[recent], items] = await Promise.all([
    db
      .select({ total: count() })
      .from(feedback)
      .where(
        and(eq(feedback.userId, userId), gt(feedback.createdAt, new Date(Date.now() - DAY_MS)))
      ),
    getDayItems(input.dayId),
  ]);

  if (recent.total >= MAX_PER_DAY) return null;

  const target = items.find(({ key }) => key === input.item);
  if (!target) throw new Error("Bo'lim topilmadi, sahifani yangilang");

  const [row] = await db
    .insert(feedback)
    .values({
      ...input,
      userId,
      note,
      content: { body: target.body, data: target.data, url: target.url },
      userAgent: ((await headers()).get('user-agent') ?? '').slice(0, 300),
    })
    .returning({ id: feedback.id, note: feedback.note, status: feedback.status });

  return { ...row, mine: true };
}

/** Faqat admin: holatini belgilash yoki o'quvchilardan yashirish */
export async function updateFeedback(
  id: string,
  change: { status?: FeedbackStatus; hidden?: boolean }
) {
  const { role } = await requireUser();
  if (role !== 'admin') throw new Error("Ruxsat yo'q");

  const { id: feedbackId, ...values } = updateSchema.parse({ id, ...change });

  await getDb().update(feedback).set(values).where(eq(feedback.id, feedbackId));

  revalidatePath('/[locale]/dashboard/feedback', 'page');
}
