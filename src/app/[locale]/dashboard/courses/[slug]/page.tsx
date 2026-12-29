import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getMistakes } from 'src/server/answers/queries';
import { getStreak, getGrammar, getRoadmap } from 'src/server/queries/courses';

import { RoadmapView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations('error');
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);

  return { title: `${roadmap?.title ?? t('notFoundTitle')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const [roadmap, streak] = await Promise.all([getRoadmap(slug), getStreak()]);

  if (!roadmap) notFound();

  const [grammar, mistakes] = await Promise.all([getGrammar(roadmap), getMistakes(roadmap)]);

  return (
    <RoadmapView
      roadmap={roadmap}
      streak={streak}
      hasGrammar={grammar.length > 0}
      mistakeCount={mistakes.reduce((sum, { questions }) => sum + questions.length, 0)}
    />
  );
}
