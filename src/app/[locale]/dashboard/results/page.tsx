import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { requireUser } from 'src/server/current-user';
import { getResults } from 'src/server/answers/queries';

import { ResultsView } from 'src/sections/results/results-view';

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const t = await getTranslations('results');

  return { title: `${t('title')} - ${CONFIG.site.name}` };
}

export default async function Page() {
  const { role } = await requireUser();

  if (role !== 'admin') notFound();

  return <ResultsView results={await getResults()} />;
}
