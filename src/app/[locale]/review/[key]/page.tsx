import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { SimpleLayout } from 'src/layouts/simple';
import { canReview } from 'src/server/review/access';
import { getReviewWeek } from 'src/server/review/queries';
import { REVIEW_QUESTIONS } from 'src/server/review/questions';

import { ReviewView } from 'src/sections/review/review-view';

// ----------------------------------------------------------------------

type Props = {
  params: Promise<{ key: string }>;
  searchParams: Promise<{ week?: string | string[] }>;
};

export async function generateMetadata() {
  const t = await getTranslations('review');

  return {
    title: `${t('metaTitle')} - ${CONFIG.site.name}`,
    robots: { index: false, follow: false },
    // Manzilda maxfiy kalit bor
    referrer: 'no-referrer' as const,
  };
}

export default async function Page({ params, searchParams }: Props) {
  const { key } = await params;
  if (!canReview(key)) notFound();

  const number = Number((await searchParams).week ?? 1);
  const week = Number.isInteger(number) && number > 0 ? await getReviewWeek(number) : null;
  if (!week) notFound();

  return (
    <SimpleLayout>
      <ReviewView key={number} secret={key} week={week} questions={REVIEW_QUESTIONS} />
    </SimpleLayout>
  );
}
