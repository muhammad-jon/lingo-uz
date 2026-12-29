import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getWordPlan } from 'src/server/words/queries';
import { getRoadmap } from 'src/server/queries/courses';

import { WordReviewView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata() {
  const t = await getTranslations('wordReview');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);

  if (!roadmap) notFound();

  const { due, todayCount, total, strong, learned } = await getWordPlan(roadmap.slug);

  return (
    <WordReviewView
      courseSlug={roadmap.slug}
      courseTitle={roadmap.title}
      words={due.map(({ key, ru, uz, example, audio }) => ({ key, ru, uz, example, audio }))}
      todayCount={todayCount}
      progress={{ total, strong, learned }}
    />
  );
}
