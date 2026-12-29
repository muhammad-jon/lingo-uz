'use client';

import type { DueWord } from 'src/server/words/queries';

import { useTranslations } from 'next-intl';

import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { WordQuestion, WordSaveError, useWordSession } from '../word-session';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  title?: string;
  /** Rejadan tashqari mashq: bilgani keyingi takror kunini o'zgartirmaydi */
  practice: boolean;
  /** Hammasi, so'raladigan tartibda */
  words: DueWord[];
  /** Birinchi o'tirishda nechtasi: bugungi me'yor yoki bir bo'lak */
  firstCount: number;
  progress: { total: number; strong: number; learned: number };
};

export function WordReviewView({
  courseSlug,
  title,
  practice,
  words,
  firstCount,
  progress,
}: Props) {
  const t = useTranslations('wordReview');

  const router = useRouter();

  const session = useWordSession({
    courseSlug,
    words,
    firstCount,
    // Natija yangilansin
    onFinish: () => router.refresh(),
  });

  const { word, total, knownCount, rest, handleMore } = session;

  return (
    <DashboardContent maxWidth="sm">
      <Link
        component={RouterLink}
        href={paths.dashboard.words(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {t('title')}
      </Link>

      <Typography variant="h4">{title ?? t('today')}</Typography>

      {!words.length && (
        <Typography sx={{ mt: 1, color: 'text.secondary' }}>
          {t(practice ? 'practiceEmpty' : 'empty')}
        </Typography>
      )}

      {word && (
        <>
          <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
            {t(practice ? 'practiceHint' : 'hint')}
          </Typography>

          <Card sx={{ p: 3 }}>
            <WordQuestion session={session} practice={practice} />
          </Card>
        </>
      )}

      {!!words.length && !word && (
        <Card sx={{ p: 3, mt: 3, textAlign: 'center' }}>
          <Typography variant="h5" component="p">
            {total ? t('result', { known: knownCount, total }) : t('goalDone')}
          </Typography>
          <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
            {t(
              (!total && 'goalDoneHint') ||
                (knownCount < total && (practice ? 'practiceResult' : 'resultHint')) ||
                (practice ? 'practiceAll' : 'resultAll')
            )}
          </Typography>

          <Typography variant="body2" sx={{ mb: 3 }}>
            {t('progress', progress)}
          </Typography>

          <Stack spacing={1.5}>
            {rest > 0 && (
              <Button size="large" variant="outlined" onClick={handleMore}>
                {t('more', { count: rest })}
              </Button>
            )}
            <Button
              size="large"
              variant="contained"
              component={RouterLink}
              href={paths.dashboard[practice ? 'words' : 'course'](courseSlug)}
            >
              {t(practice ? 'backToWords' : 'back')}
            </Button>
          </Stack>
        </Card>
      )}

      <WordSaveError session={session} />
    </DashboardContent>
  );
}
