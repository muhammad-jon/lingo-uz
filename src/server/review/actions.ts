'use server';

import { z } from 'zod';
import { sql, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { canReview } from './access';
import { getReviewDays } from './queries';
import { contentReviews } from '../db/schema';

import type { ReviewMark } from './queries';

// ----------------------------------------------------------------------

const inputSchema = z.object({
  week: z.number().int().min(1).max(100),
  keys: z.array(z.string().max(64)).min(1).max(1000),
  /** null: belgini olib tashlash */
  mark: z.object({ status: z.enum(['ok', 'error']), note: z.string().trim().max(2000) }).nullable(),
});

export async function saveReview(
  secret: string,
  week: number,
  keys: string[],
  mark: ReviewMark | null
) {
  if (!canReview(secret)) throw new Error("Ruxsat yo'q");

  const input = inputSchema.parse({ week, keys, mark });
  const wanted = new Set(input.keys);

  if (!input.mark) {
    await getDb().delete(contentReviews).where(inArray(contentReviews.key, input.keys));
    return;
  }

  const { status, note } = input.mark;

  // Matn brauzerdan emas, bazadan olinadi: faqat haqiqiy bo'laklar belgilanadi
  const rows = new Map<string, typeof contentReviews.$inferInsert>();
  (await getReviewDays(input.week))?.days.forEach((day) =>
    day.items.forEach((item) =>
      item.entries.forEach(({ key, ...content }) => {
        if (wanted.has(key)) rows.set(key, { key, daySlug: day.slug, status, note, content });
      })
    )
  );

  if (rows.size !== wanted.size) throw new Error("Matn o'zgargan, sahifani yangilang");

  await getDb()
    .insert(contentReviews)
    .values(Array.from(rows.values()))
    .onConflictDoUpdate({
      target: contentReviews.key,
      set: { status, note, updatedAt: sql`now()` },
    });
}
