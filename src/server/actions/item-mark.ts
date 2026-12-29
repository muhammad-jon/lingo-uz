'use server';

import { z } from 'zod';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getDb } from '../db';
import { itemMarks } from '../db/schema';
import { requireUser } from '../current-user';

// ----------------------------------------------------------------------

const inputSchema = z.object({
  dayId: z.string().uuid(),
  item: z.string().min(1).max(300),
  done: z.boolean(),
});

/** Mashg'ulot «bajarildi» belgisi: o'quvchi qayerda to'xtaganini ko'radi. Kunni tugatishga ta'sir qilmaydi. */
export async function setItemDone(dayId: string, item: string, done: boolean) {
  const { id: userId } = await requireUser();
  const input = inputSchema.parse({ dayId, item, done });
  const db = getDb();

  if (input.done) {
    await db
      .insert(itemMarks)
      .values({ userId, dayId: input.dayId, item: input.item })
      .onConflictDoNothing();
  } else {
    await db
      .delete(itemMarks)
      .where(
        and(
          eq(itemMarks.userId, userId),
          eq(itemMarks.dayId, input.dayId),
          eq(itemMarks.item, input.item)
        )
      );
  }

  revalidatePath('/[locale]/dashboard/courses/[slug]/[day]', 'page');
}
