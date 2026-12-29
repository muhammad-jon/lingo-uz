import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getRoadmap, getGrammar } from 'src/server/queries/courses';

import { GrammarView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata() {
  const t = await getTranslations('course');

  return { title: `${t('grammar')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);

  if (!roadmap) notFound();

  return (
    <GrammarView
      courseSlug={roadmap.slug}
      courseTitle={roadmap.title}
      sections={await getGrammar(roadmap)}
    />
  );
}
