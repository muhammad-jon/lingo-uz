import 'server-only';
import { eq, and, asc, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { createItemReader } from './entries';
import { days, courses, modules, dayItems, contentReviews } from '../db/schema';

import type { ReviewItem } from './entries';

// ----------------------------------------------------------------------

export type ReviewMark = { status: 'ok' | 'error'; note: string };

export type ReviewDay = { slug: string; title: string; number: number; items: ReviewItem[] };

export type ReviewWeek = {
  number: number;
  title: string;
  days: ReviewDay[];
  marks: Record<string, ReviewMark>;
};

const COURSE = 'rus-tili-0-dan';

export async function getReviewDays(week: number) {
  const rows = await getDb()
    .select({
      week: modules.title,
      slug: days.slug,
      day: days.title,
      position: days.position,
      type: dayItems.type,
      title: dayItems.title,
      body: dayItems.body,
      data: dayItems.data,
    })
    .from(dayItems)
    .innerJoin(days, eq(days.id, dayItems.dayId))
    .innerJoin(modules, eq(modules.id, days.moduleId))
    .innerJoin(courses, eq(courses.id, modules.courseId))
    .where(and(eq(courses.slug, COURSE), eq(modules.position, week)))
    .orderBy(asc(days.position), asc(dayItems.position));

  if (!rows.length) return null;

  const read = createItemReader();
  const result = new Map<string, ReviewDay>();

  rows.forEach((row) => {
    const day = result.get(row.slug) ?? {
      slug: row.slug,
      title: row.day,
      number: row.position,
      items: [],
    };
    const item = read(row);
    if (item.entries.length) day.items.push(item);
    result.set(row.slug, day);
  });

  return { title: rows[0].week, days: Array.from(result.values()) };
}

export async function getReviewWeek(number: number): Promise<ReviewWeek | null> {
  const week = await getReviewDays(number);
  if (!week) return null;

  const keys = week.days.flatMap((day) => day.items.flatMap((i) => i.entries.map((e) => e.key)));

  const rows = keys.length
    ? await getDb().select().from(contentReviews).where(inArray(contentReviews.key, keys))
    : [];

  return {
    number,
    ...week,
    marks: Object.fromEntries(rows.map(({ key, status, note }) => [key, { status, note }])),
  };
}
