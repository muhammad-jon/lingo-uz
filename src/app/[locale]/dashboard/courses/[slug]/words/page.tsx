import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getWordPlan } from 'src/server/words/queries';
import { getRoadmap } from 'src/server/queries/courses';
import { SESSION_SIZE } from 'src/server/words/schedule';

import { WordsView, WordDaysView, WordReviewView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mode?: string | string[]; day?: string | string[] }>;
};

/** Savol tartibi yodlanib qolmasin */
const shuffle = <T,>(list: T[]) =>
  list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value);

export async function generateMetadata() {
  const t = await getTranslations('wordReview');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  const { mode, day: daySlug } = await searchParams;
  const roadmap = await getRoadmap(slug);

  if (!roadmap) notFound();

  const { all, due, hard, todayCount, total, strong, learned } = await getWordPlan(roadmap.slug);

  const course = { courseSlug: roadmap.slug, courseTitle: roadmap.title };
  const progress = { total, strong, learned };

  const session = (words: typeof all, firstCount: number, practice: boolean, title?: string) => (
    <WordReviewView
      {...course}
      key={`${mode}-${daySlug}`}
      title={title}
      practice={practice}
      progress={progress}
      firstCount={firstCount}
      words={words.map(({ key, ru, uz, example, audio }) => ({ key, ru, uz, example, audio }))}
    />
  );

  const t = await getTranslations('wordReview');

  if (mode === 'today') return session(due, todayCount, false);
  if (mode === 'hard') return session(hard, SESSION_SIZE, true, t('hard'));
  if (mode === 'all') return session(shuffle(all), SESSION_SIZE, true, t('all'));

  if (mode === 'day') {
    const days = roadmap.days
      .map((day) => ({ day, words: all.filter((word) => word.daySlug === day.slug) }))
      .filter(({ words }) => words.length);
    const chosen = days.find(({ day }) => day.slug === daySlug);

    if (chosen) {
      const tCourse = await getTranslations('course');
      const { number, title } = chosen.day;
      return session(
        shuffle(chosen.words),
        chosen.words.length,
        true,
        tCourse('dayTitle', { number, title })
      );
    }

    return (
      <WordDaysView
        courseSlug={roadmap.slug}
        // Oxirgi o'tilgan kun ko'proq kerak bo'ladi
        days={days.reverse().map(({ day, words }) => ({
          slug: day.slug,
          number: day.number,
          title: day.title,
          total: words.length,
          strong: words.filter((word) => word.strong).length,
        }))}
      />
    );
  }

  return (
    <WordsView
      {...course}
      progress={progress}
      counts={{ today: todayCount, hard: hard.length, all: total }}
    />
  );
}
