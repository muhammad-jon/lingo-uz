'use client';

import type { Grade } from 'src/server/words/schedule';
import type { DueWord } from 'src/server/words/queries';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';
import { SESSION_SIZE } from 'src/server/words/schedule';
import { saveWordReview } from 'src/server/words/actions';

import { play } from '../audio/player';
import { AudioButton } from '../audio/audio-button';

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

type Answer = { word: string; grade: Grade };

export function WordReviewView({
  courseSlug,
  title,
  practice,
  words: initial,
  firstCount,
  progress,
}: Props) {
  const t = useTranslations('wordReview');

  const router = useRouter();

  // Sahifa yangilanmaguncha navbat o'zgarmasin
  const [words] = useState(initial);

  const [range, setRange] = useState({ start: 0, end: firstCount });

  const [queue, setQueue] = useState(() => words.slice(0, firstCount));

  /** Birinchi javoblar: natija va keyingi takror shunga qarab belgilanadi */
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const [open, setOpen] = useState(false);

  const [unsaved, setUnsaved] = useState<Answer[]>([]);

  const saving = useRef<Promise<unknown>>(Promise.resolve());

  const session = words.slice(range.start, range.end);
  const rest = words.length - range.end;
  const knownCount = session.filter(({ key }) => answers[key]).length;

  const word = queue[0];

  const save = (answer: Answer) => {
    saving.current = saving.current.then(async () => {
      try {
        await saveWordReview(courseSlug, answer.word, answer.grade);
      } catch {
        setUnsaved((current) => [...current, answer]);
      }
    });
  };

  const handleRetry = () => {
    setUnsaved([]);
    unsaved.forEach(save);
  };

  const handleOpen = () => {
    setOpen(true);
    if (word.audio) play(`word-${word.key}`, [word.audio]);
  };

  const handleAnswer = (grade: Grade) => {
    const known = grade !== 'unknown';
    if (!(word.key in answers)) {
      setAnswers({ ...answers, [word.key]: known });
      save({ word: word.key, grade });
    }
    // Bilmagan so'z shu o'tirishning o'zida oxirida yana chiqadi
    setQueue(known ? queue.slice(1) : [...queue.slice(1), word]);
    setOpen(false);

    // Oxirgi so'z: yuqoridagi natija yangilansin
    if (known && queue.length === 1) saving.current.then(() => router.refresh());
  };

  const handleMore = () => {
    const end = range.end + SESSION_SIZE;
    setRange({ start: range.end, end });
    setQueue(words.slice(range.end, end));
  };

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

          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            {t('left', { count: queue.length })}
          </Typography>
          <LinearProgress
            variant="determinate"
            aria-label={t('left', { count: queue.length })}
            value={((session.length - queue.length) / session.length) * 100}
          />

          <Card sx={{ p: 3, mt: 3, textAlign: 'center' }}>
            <Stack
              spacing={1}
              alignItems="center"
              justifyContent="center"
              aria-live="polite"
              sx={{ minHeight: 220 }}
            >
              <Typography variant="h5" component="p">
                {word.uz}
              </Typography>

              {open && (
                <>
                  <Typography variant="h4" component="p" lang="ru" sx={{ color: 'primary.main' }}>
                    {word.ru}
                  </Typography>
                  {word.example && (
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {word.example}
                    </Typography>
                  )}
                  {word.audio && <AudioButton src={word.audio} label={word.ru} />}
                </>
              )}
            </Stack>

            {open ? (
              <Stack direction="row" spacing={1}>
                <Button
                  fullWidth
                  size="large"
                  color="error"
                  variant="soft"
                  onClick={() => handleAnswer('unknown')}
                >
                  {t('unknown')}
                </Button>
                <Button
                  fullWidth
                  size="large"
                  color="success"
                  variant="contained"
                  onClick={() => handleAnswer('known')}
                >
                  {t('known')}
                </Button>
                {!practice && (
                  <Button
                    fullWidth
                    size="large"
                    color="inherit"
                    variant="soft"
                    onClick={() => handleAnswer('easy')}
                  >
                    {t('easy')}
                  </Button>
                )}
              </Stack>
            ) : (
              <Button fullWidth size="large" variant="contained" onClick={handleOpen}>
                {t('show')}
              </Button>
            )}
          </Card>
        </>
      )}

      {!!words.length && !word && (
        <Card sx={{ p: 3, mt: 3, textAlign: 'center' }}>
          <Typography variant="h5" component="p">
            {session.length
              ? t('result', { known: knownCount, total: session.length })
              : t('goalDone')}
          </Typography>
          <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
            {t(
              (!session.length && 'goalDoneHint') ||
                (knownCount < session.length && (practice ? 'practiceResult' : 'resultHint')) ||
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

      {!!unsaved.length && (
        <Alert
          severity="warning"
          sx={{ mt: 3 }}
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              {t('saveAgain')}
            </Button>
          }
        >
          {t('saveError', { count: unsaved.length })}
        </Alert>
      )}
    </DashboardContent>
  );
}
