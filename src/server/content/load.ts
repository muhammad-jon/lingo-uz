/* eslint-disable no-restricted-syntax, no-await-in-loop -- bitta tranzaksiyada so'rovlar ketma-ket bajariladi */
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';

import { eq, and, inArray, notInArray } from 'drizzle-orm';

import { courseSchema } from './format';
import { days, courses, modules, dayItems } from '../db/schema';

// ----------------------------------------------------------------------

type Options = {
  /** Fayldan olib tashlangan kunlarni (progressi bilan) o'chirishga ruxsat */
  prune?: boolean;
};

/** Kursni DB'ga yuklaydi. Kunlar slug bo'yicha topiladi, shuning uchun progress saqlanadi. */
export async function loadCourse(
  db: PostgresJsDatabase<any>,
  input: unknown,
  { prune = false }: Options = {}
) {
  const content = courseSchema.parse(input);
  const { slug, title, description, status } = content;

  return db.transaction(async (tx) => {
    const [course] = await tx
      .insert(courses)
      .values({ slug, title, description, status })
      .onConflictDoUpdate({ target: courses.slug, set: { title, description, status } })
      .returning({ id: courses.id });

    const existing = await tx
      .select({ id: days.id, slug: days.slug })
      .from(days)
      .innerJoin(modules, eq(modules.id, days.moduleId))
      .where(eq(modules.courseId, course.id));

    const wanted = new Set(content.modules.flatMap((m) => m.days.map((d) => d.slug)));
    const removed = existing.filter((day) => !wanted.has(day.slug));

    if (removed.length) {
      if (!prune) {
        throw new Error(
          `Faylda yo'q kunlar: ${removed.map((d) => d.slug).join(', ')}. ` +
            `Progressi bilan o'chirish uchun --prune qo'shing.`
        );
      }
      await tx.delete(days).where(
        inArray(
          days.id,
          removed.map((d) => d.id)
        )
      );
    }

    const dayIds = new Map(existing.map((day) => [day.slug, day.id]));
    const items: (typeof dayItems.$inferInsert)[] = [];

    for (const [moduleIndex, { days: moduleDays, ...module }] of content.modules.entries()) {
      const moduleValues = { ...module, position: moduleIndex + 1 };

      const [{ id: moduleId }] = await tx
        .insert(modules)
        .values({ ...moduleValues, courseId: course.id })
        .onConflictDoUpdate({ target: [modules.courseId, modules.slug], set: moduleValues })
        .returning({ id: modules.id });

      for (const [dayIndex, { items: contentItems, ...day }] of moduleDays.entries()) {
        const dayValues = { ...day, moduleId, position: dayIndex + 1 };
        let dayId = dayIds.get(day.slug);

        if (dayId) {
          await tx.update(days).set(dayValues).where(eq(days.id, dayId));
        } else {
          [{ id: dayId }] = await tx.insert(days).values(dayValues).returning({ id: days.id });
        }

        const itemDayId = dayId;
        contentItems.forEach((item, index) =>
          items.push({ ...item, dayId: itemDayId, position: index + 1 })
        );
      }
    }

    // Hamma mashg'ulot birdaniga yoziladi: har kun uchun alohida so'rov juda sekin edi
    await tx.delete(dayItems).where(
      inArray(
        dayItems.dayId,
        items.map((item) => item.dayId)
      )
    );
    await tx.insert(dayItems).values(items);

    // Kunlar yangi modullarga ko'chgandan keyin bo'sh qolgan eskilari
    await tx.delete(modules).where(
      and(
        eq(modules.courseId, course.id),
        notInArray(
          modules.slug,
          content.modules.map((m) => m.slug)
        )
      )
    );

    return { slug, modules: content.modules.length, days: wanted.size };
  });
}
