import type { Grade } from 'src/server/words/schedule';
import type { DueWord } from 'src/server/words/queries';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { SESSION_SIZE } from 'src/server/words/schedule';
import { saveWordReview } from 'src/server/words/actions';

import { play } from './audio/player';
import { AudioButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Answer = { word: string; grade: Grade };

type Options = {
  courseSlug: string;
  /** Hammasi, so'raladigan tartibda */
  words: DueWord[];
  /** Birinchi o'tirishda nechtasi */
  firstCount: number;
  /** Oxirgi so'z ham saqlangach */
  onFinish?: () => void;
};

/** So'z takrorlash holati: «So'zlar» sahifasi va dars boshidagi bo'lim uchun bitta */
export function useWordSession({ courseSlug, words: initial, firstCount, onFinish }: Options) {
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

    if (known && queue.length === 1) saving.current.then(onFinish);
  };

  const handleMore = () => {
    const end = range.end + SESSION_SIZE;
    setRange({ start: range.end, end });
    setQueue(words.slice(range.end, end));
  };

  return {
    word,
    open,
    knownCount,
    left: queue.length,
    total: session.length,
    /** Shu o'tirishdan keyin qoladigani */
    rest: words.length - range.end,
    unsavedCount: unsaved.length,
    handleOpen,
    handleAnswer,
    handleMore,
    handleRetry,
  };
}

// ----------------------------------------------------------------------

type Props = {
  session: ReturnType<typeof useWordSession>;
  /** Rejadan tashqari mashqda «Oson» yo'q */
  practice?: boolean;
};

/** Navbatdagi so'z: tarjimasi, javobi va baholash tugmalari */
export function WordQuestion({ session, practice }: Props) {
  const t = useTranslations('wordReview');

  const { word, open, left, total, handleOpen, handleAnswer } = session;

  if (!word) return null;

  return (
    <>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {t('left', { count: left })}
      </Typography>
      <LinearProgress
        variant="determinate"
        aria-label={t('left', { count: left })}
        value={((total - left) / total) * 100}
      />

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Stack
          spacing={1}
          alignItems="center"
          justifyContent="center"
          aria-live="polite"
          sx={{ minHeight: 200 }}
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
      </Box>
    </>
  );
}

export function WordSaveError({ session }: Pick<Props, 'session'>) {
  const t = useTranslations('wordReview');

  const { unsavedCount, handleRetry } = session;

  if (!unsavedCount) return null;

  return (
    <Alert
      severity="warning"
      sx={{ mt: 3 }}
      action={
        <Button color="inherit" size="small" onClick={handleRetry}>
          {t('saveAgain')}
        </Button>
      }
    >
      {t('saveError', { count: unsavedCount })}
    </Alert>
  );
}
