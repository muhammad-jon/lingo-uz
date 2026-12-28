'use server';

import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getDb } from '../db';
import { goal, users } from '../db/schema';
import { requireUser } from '../current-user';

// ----------------------------------------------------------------------

export async function setGoal(input: unknown) {
  const { id } = await requireUser();

  await getDb()
    .update(users)
    .set({ goal: z.enum(goal.enumValues).parse(input) })
    .where(eq(users.id, id));

  revalidatePath('/[locale]/dashboard', 'layout');
}
