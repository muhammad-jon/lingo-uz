import 'server-only';
import { cache } from 'react';
import { eq, and, asc, sql, count, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { getStreakState } from '../streak';
import { requireUser } from '../current-user';
import { getItemKey } from '../content/format';
import { getQuestions } from '../answers/questions';
import { getTashkentTime } from '../reminders/schedule';
import {
  days,
  courses,
  modules,
  dayItems,
  wordDays,
  itemMarks,
  dayCompletions,
} from '../db/schema';

import type { Streak } from '../streak';
import type { KeyedQuestion } from '../answers/questions';

// ----------------------------------------------------------------------

export type CourseSummary = {
  id: string;
  slug: string;
  title: string;
  description: string;
  totalDays: number;
  completedDays: number;
};

export async function getPublishedCourses(): Promise<CourseSummary[]> {
  const { id: userId } = await requireUser();

  return getDb()
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      description: courses.description,
      totalDays: count(days.id),
      completedDays: count(dayCompletions.dayId),
    })
    .from(courses)
    .leftJoin(modules, eq(modules.courseId, courses.id))
    .leftJoin(days, eq(days.moduleId, modules.id))
    .leftJoin(
      dayCompletions,
      and(eq(dayCompletions.dayId, days.id), eq(dayCompletions.userId, userId))
    )
    .where(eq(courses.status, 'published'))
    .groupBy(courses.id)
    .orderBy(asc(courses.createdAt));
}

// ----------------------------------------------------------------------

export type RoadmapDay = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  number: number;
  minutes: number;
  done: boolean;
};

export type Roadmap = {
  slug: string;
  title: string;
  description: string;
  modules: { id: string; title: string; description: string; days: RoadmapDay[] }[];
  days: RoadmapDay[];
  completedDays: number;
  /** Birinchi tugatilmagan kun. Hammasi tugagan bo'lsa null. */
  currentDay: RoadmapDay | null;
};

export const getRoadmap = cache(async (slug: string): Promise<Roadmap | null> => {
  const { id: userId, goal } = await requireUser();
  const db = getDb();

  const [course] = await db
    .select()
    .from(courses)
    .where(and(eq(courses.slug, slug), eq(courses.status, 'published')));

  if (!course) return null;

  const [moduleRows, dayRows] = await Promise.all([
    db.select().from(modules).where(eq(modules.courseId, course.id)).orderBy(asc(modules.position)),
    db
      .select({
        id: days.id,
        slug: days.slug,
        title: days.title,
        summary: days.summary,
        moduleId: days.moduleId,
        minutes: sql<number>`coalesce((select sum(${dayItems.minutes}) from ${dayItems} where ${dayItems.dayId} = ${days.id} and (${dayItems.goal} is null or ${dayItems.goal} = ${goal})), 0)::int`,
        completedAt: dayCompletions.completedAt,
      })
      .from(days)
      .innerJoin(modules, eq(modules.id, days.moduleId))
      .leftJoin(
        dayCompletions,
        and(eq(dayCompletions.dayId, days.id), eq(dayCompletions.userId, userId))
      )
      .where(eq(modules.courseId, course.id))
      .orderBy(asc(modules.position), asc(days.position)),
  ]);

  const allDays = dayRows.map(({ completedAt, moduleId, ...day }, index) => ({
    moduleId,
    day: { ...day, number: index + 1, done: completedAt !== null },
  }));

  const flat = allDays.map(({ day }) => day);

  return {
    slug: course.slug,
    title: course.title,
    description: course.description,
    modules: moduleRows.map(({ id, title, description }) => ({
      id,
      title,
      description,
      days: allDays.filter(({ moduleId }) => moduleId === id).map(({ day }) => day),
    })),
    days: flat,
    completedDays: flat.filter((day) => day.done).length,
    currentDay: flat.find((day) => !day.done) ?? null,
  };
});

/** `questions`: test va dialog savollari, javobni saqlash kaliti bilan */
export type DayItem = typeof dayItems.$inferSelect & { questions: KeyedQuestion[]; key: string };

export async function getDayItems(dayId: string): Promise<DayItem[]> {
  const items = await getDb()
    .select()
    .from(dayItems)
    .where(eq(dayItems.dayId, dayId))
    .orderBy(asc(dayItems.position));

  return items.map((item) => ({ ...item, key: getItemKey(item), questions: getQuestions(item) }));
}

/** O'quvchi shu kunda bajargan mashg'ulotlar kaliti */
export async function getDoneItems(dayId: string) {
  const { id: userId } = await requireUser();

  const marks = await getDb()
    .select({ item: itemMarks.item })
    .from(itemMarks)
    .where(and(eq(itemMarks.userId, userId), eq(itemMarks.dayId, dayId)));

  return marks.map(({ item }) => item);
}

export type GrammarRule = {
  id: string;
  title: string;
  body: string;
  data: unknown;
  day: RoadmapDay;
};

/** Kursdagi barcha qoidalar, modul bo'yicha. Qoidasi yo'q modul chiqmaydi. */
export async function getGrammar({ modules: courseModules, days: courseDays }: Roadmap) {
  if (!courseDays.length) return [];

  const rows = await getDb()
    .select({
      id: dayItems.id,
      title: dayItems.title,
      body: dayItems.body,
      data: dayItems.data,
      dayId: dayItems.dayId,
    })
    .from(dayItems)
    .where(
      and(
        eq(dayItems.type, 'grammar'),
        inArray(
          dayItems.dayId,
          courseDays.map((day) => day.id)
        )
      )
    )
    .orderBy(asc(dayItems.position));

  return courseModules
    .map(({ id, title, days: moduleDays }) => ({
      id,
      title,
      rules: moduleDays.flatMap((day): GrammarRule[] =>
        rows.filter((row) => row.dayId === day.id).map(({ dayId, ...rule }) => ({ ...rule, day }))
      ),
    }))
    .filter((module) => module.rules.length);
}

export type GrammarSection = Awaited<ReturnType<typeof getGrammar>>[number];

/** Dars tugatilgan yoki so'zlar takrorlangan kunlar olovi (Toshkent vaqti bilan). */
export async function getStreak(): Promise<Streak> {
  const { id: userId } = await requireUser();
  const db = getDb();

  const date = sql<string>`to_char(${dayCompletions.completedAt} at time zone 'Asia/Tashkent', 'YYYY-MM-DD')`;

  const [lessons, words] = await Promise.all([
    db.selectDistinct({ date }).from(dayCompletions).where(eq(dayCompletions.userId, userId)),
    db.select({ date: wordDays.day }).from(wordDays).where(eq(wordDays.userId, userId)),
  ]);

  return getStreakState(
    [...lessons, ...words].map((row) => row.date),
    getTashkentTime(new Date()).today
  );
}
