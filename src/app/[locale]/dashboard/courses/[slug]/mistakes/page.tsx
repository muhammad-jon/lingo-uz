import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getRoadmap } from 'src/server/queries/courses';
import { getMistakes } from 'src/server/answers/queries';

import { MistakesView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata() {
  const t = await getTranslations('mistakes');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);

  if (!roadmap) notFound();

  return (
    <MistakesView
      courseSlug={roadmap.slug}
      courseTitle={roadmap.title}
      mistakes={await getMistakes(roadmap)}
    />
  );
}
