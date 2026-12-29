import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getBadges } from 'src/server/achievements';
import { getRoadmap } from 'src/server/queries/courses';
import { getCollection } from 'src/server/words/queries';

import { AchievementsView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata() {
  const t = await getTranslations('achievements');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);

  if (!roadmap) notFound();

  return (
    <AchievementsView
      courseSlug={roadmap.slug}
      courseTitle={roadmap.title}
      badges={getBadges(roadmap)}
      collection={await getCollection(roadmap)}
    />
  );
}
