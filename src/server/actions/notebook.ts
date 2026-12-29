'use server';

import { z } from 'zod';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getDb } from '../db';
import { notebookMarks } from '../db/schema';
import { requireUser } from '../current-user';

// ----------------------------------------------------------------------

const inputSchema = z.object({ dayId: z.string().uuid(), done: z.boolean() });

/** O'quvchining o'z belgisi: kunni tugatishga ta'sir qilmaydi. */
export async function setNotebookDone(dayId: string, done: boolean) {
  const { id: userId } = await requireUser();
  const input = inputSchema.parse({ dayId, done });
  const db = getDb();

  if (input.done) {
    await db.insert(notebookMarks).values({ userId, dayId: input.dayId }).onConflictDoNothing();
  } else {
    await db
      .delete(notebookMarks)
      .where(and(eq(notebookMarks.userId, userId), eq(notebookMarks.dayId, input.dayId)));
  }

  revalidatePath('/[locale]/dashboard/courses/[slug]/[day]', 'page');
}
