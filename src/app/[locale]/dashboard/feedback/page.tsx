import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { requireUser } from 'src/server/current-user';
import { getAllFeedback } from 'src/server/feedback/queries';

import { FeedbackView } from 'src/sections/feedback/feedback-view';

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const t = await getTranslations('feedback');

  return { title: `${t('adminTitle')} - ${CONFIG.site.name}` };
}

export default async function Page() {
  const { role } = await requireUser();

  if (role !== 'admin') notFound();

  return <FeedbackView items={await getAllFeedback()} />;
}
