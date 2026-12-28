import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { getPublishedCourses } from 'src/server/queries/courses';

import { CourseListView } from 'src/sections/course/view';

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const t = await getTranslations('course');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page() {
  return <CourseListView courses={await getPublishedCourses()} />;
}
