'use client';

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
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';
import { SESSION_SIZE } from 'src/server/words/schedule';
import { saveWordReview } from 'src/server/words/actions';

import { play } from '../audio/player';
import { AudioButton } from '../audio/audio-button';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  words: DueWord[];
};

type Answer = { word: string; known: boolean };

export function WordReviewView({ courseSlug, courseTitle, words: initial }: Props) {
  const t = useTranslations('wordReview');

  // Sahifa yangilanmaguncha navbat o'zgarmasin
  const [words] = useState(initial);

  const [start, setStart] = useState(0);

  const [queue, setQueue] = useState(() => words.slice(0, SESSION_SIZE));

  /** Birinchi javoblar: natija va keyingi takror shunga qarab belgilanadi */
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const [open, setOpen] = useState(false);

  const [unsaved, setUnsaved] = useState<Answer[]>([]);

  const saving = useRef<Promise<unknown>>(Promise.resolve());

  const session = words.slice(start, start + SESSION_SIZE);
  const rest = words.length - start - session.length;
  const knownCount = session.filter(({ key }) => answers[key]).length;

  const word = queue[0];

  const save = (answer: Answer) => {
    saving.current = saving.current.then(async () => {
      try {
        await saveWordReview(courseSlug, answer.word, answer.known);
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

  const handleAnswer = (known: boolean) => {
    if (!(word.key in answers)) {
      setAnswers({ ...answers, [word.key]: known });
      save({ word: word.key, known });
    }
    // Bilmagan so'z shu o'tirishning o'zida oxirida yana chiqadi
    setQueue(known ? queue.slice(1) : [...queue.slice(1), word]);
    setOpen(false);
  };

  const handleMore = () => {
    const next = start + SESSION_SIZE;
    setStart(next);
    setQueue(words.slice(next, next + SESSION_SIZE));
  };

  return (
    <DashboardContent maxWidth="sm">
      <Link
        component={RouterLink}
        href={paths.dashboard.course(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {courseTitle}
      </Link>

      <Typography variant="h4">{t('title')}</Typography>

      {!words.length && (
        <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t('empty')}</Typography>
      )}

      {word && (
        <>
          <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>{t('hint')}</Typography>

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
              <Stack direction="row" spacing={2}>
                <Button
                  fullWidth
                  size="large"
                  color="error"
                  variant="soft"
                  onClick={() => handleAnswer(false)}
                >
                  {t('unknown')}
                </Button>
                <Button
                  fullWidth
                  size="large"
                  color="success"
                  variant="contained"
                  onClick={() => handleAnswer(true)}
                >
                  {t('known')}
                </Button>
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
            {t('result', { known: knownCount, total: session.length })}
          </Typography>
          <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
            {t(knownCount === session.length ? 'resultAll' : 'resultHint')}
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
              href={paths.dashboard.course(courseSlug)}
            >
              {t('back')}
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
