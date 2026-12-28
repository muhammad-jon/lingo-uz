import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getStreak, getGrammar, getRoadmap } from 'src/server/queries/courses';

import { RoadmapView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations('error');
  const roadmap = await getRoadmap(params.slug);

  return { title: `${roadmap?.title ?? t('notFoundTitle')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const [roadmap, streak] = await Promise.all([getRoadmap(params.slug), getStreak()]);

  if (!roadmap) notFound();

  const grammar = await getGrammar(roadmap);

  return <RoadmapView roadmap={roadmap} streak={streak} hasGrammar={grammar.length > 0} />;
}
