import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { requireUser } from 'src/server/current-user';
import { toDueWord, getWordPlan } from 'src/server/words/queries';
import { getRoadmap, getDayItems, getDoneItems } from 'src/server/queries/courses';

import { DayView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string; day: string }> };

async function getDay(params: Props['params']) {
  const { slug, day: daySlug } = await params;
  const roadmap = await getRoadmap(slug);
  const index = roadmap?.days.findIndex((day) => day.slug === daySlug) ?? -1;

  return roadmap && index >= 0
    ? { roadmap, day: roadmap.days[index], nextDay: roadmap.days[index + 1] ?? null }
    : null;
}

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations('error');
  const data = await getDay(params);

  return { title: `${data?.day.title ?? t('notFoundTitle')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const data = await getDay(params);

  if (!data) notFound();

  const { roadmap, day, nextDay } = data;
  const { goal } = await requireUser();
  const [items, doneItems, { due, lessonCount }] = await Promise.all([
    getDayItems(day.id),
    getDoneItems(day.id),
    getWordPlan(roadmap.slug),
  ]);

  const week = roadmap.modules.find((module) => module.days.at(-1)?.id === day.id)?.days;

  return (
    <DayView
      key={day.id}
      day={day}
      goal={goal}
      nextDay={nextDay}
      courseSlug={roadmap.slug}
      courseTitle={roadmap.title}
      items={items}
      week={week}
      doneItems={doneItems}
      // Tugatilgan darsni qayta ochganda kerak emas
      reviewWords={(day.done ? [] : due.slice(0, lessonCount)).map(toDueWord)}
    />
  );
}
