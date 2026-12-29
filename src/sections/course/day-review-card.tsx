import type { DueWord } from 'src/server/words/queries';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';

import { Iconify } from 'src/components/iconify';

import { WordQuestion, WordSaveError, useWordSession } from './word-session';

// ----------------------------------------------------------------------

/** Bir so'zga o'rtacha 15 soniya */
const WORDS_PER_MINUTE = 4;

const CONTENT_ID = 'day-review';

type Props = {
  courseSlug: string;
  words: DueWord[];
  open: boolean;
  onToggle: () => void;
  /** Tugatdi yoki keyinga qoldirdi: dars boshlansin */
  onNext: () => void;
};

/** Dars boshida: eski so'zlardan bugun keraklisi. Darsni to'smaydi, o'tkazib yuborsa ham bo'ladi. */
export function DayReviewCard({ courseSlug, words, open, onToggle, onNext }: Props) {
  const t = useTranslations('dayReview');

  const tCourse = useTranslations('course');

  const tWords = useTranslations('wordReview');

  const session = useWordSession({ courseSlug, words, firstCount: words.length });

  const { left, total, knownCount } = session;

  const active = left > 0;

  return (
    <Card component="section" sx={{ p: { xs: 2.5, md: 3 } }}>
      <ButtonBase
        disableRipple
        aria-expanded={open}
        aria-controls={CONTENT_ID}
        onClick={onToggle}
        sx={{ width: 1, display: 'block', textAlign: 'left', borderRadius: 1 }}
      >
        <Box sx={{ gap: 1, display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
          <Iconify
            icon={active ? 'solar:restart-bold' : 'solar:check-circle-bold'}
            sx={{ ...(!active && { color: 'success.main' }) }}
          />
          <Typography variant="caption">
            {t('label')} ·{' '}
            {active
              ? tCourse('minutes', { count: Math.ceil(total / WORDS_PER_MINUTE) })
              : t('done')}
          </Typography>
          <Iconify
            icon={open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
            sx={{ ml: 'auto' }}
          />
        </Box>

        <Typography variant="h6" component="h2" sx={{ mt: 1 }}>
          {t('title', { count: total })}
        </Typography>
      </ButtonBase>

      <div id={CONTENT_ID} hidden={!open}>
        {active ? (
          <>
            <Typography sx={{ mt: 1, mb: 2, color: 'text.secondary' }}>{t('hint')}</Typography>
            <WordQuestion session={session} />
          </>
        ) : (
          <Typography sx={{ mt: 2 }}>
            {tWords('result', { known: knownCount, total })}.{' '}
            {tWords(knownCount < total ? 'resultHint' : 'resultAll')}
          </Typography>
        )}

        <WordSaveError session={session} />

        <Stack sx={{ mt: 2 }}>
          <Button
            size={active ? 'medium' : 'large'}
            color={active ? 'inherit' : 'primary'}
            variant={active ? 'text' : 'soft'}
            onClick={onNext}
          >
            {t(active ? 'later' : 'next')}
          </Button>
        </Stack>
      </div>
    </Card>
  );
}
