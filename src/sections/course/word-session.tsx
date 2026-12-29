import type { Grade } from 'src/server/words/schedule';
import type { DueWord } from 'src/server/words/queries';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { SESSION_SIZE } from 'src/server/words/schedule';
import { saveWordReview } from 'src/server/words/actions';

import { playWord, WordExercise } from './word-exercise';

// ----------------------------------------------------------------------

type Answer = { word: string; grade: Grade };

/** So'z qayta so'ralganda javob boshqa joyda tursin */
function moveOptions(word: DueWord): DueWord {
  if (word.exercise.type !== 'listen') return word;
  const [first, ...others] = word.exercise.options;
  return { ...word, exercise: { type: 'listen', options: [...others, first] } };
}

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

  /** Nechanchi savol: bitta so'z ketma-ket so'ralsa ham mashq boshidan boshlansin */
  const [turn, setTurn] = useState(0);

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

  const handleAnswer = (grade: Grade) => {
    const known = grade !== 'unknown';
    if (!(word.key in answers)) {
      setAnswers({ ...answers, [word.key]: known });
      save({ word: word.key, grade });
    }
    // Bilmagan so'z shu o'tirishning o'zida oxirida yana chiqadi
    const next = known ? queue.slice(1) : [...queue.slice(1), moveOptions(word)];
    setQueue(next);
    setTurn(turn + 1);
    if (next[0]?.exercise.type === 'listen') playWord(next[0]);

    if (known && queue.length === 1) saving.current.then(onFinish);
  };

  const handleMore = () => {
    const end = range.end + SESSION_SIZE;
    setRange({ start: range.end, end });
    setQueue(words.slice(range.end, end));
  };

  return {
    word,
    turn,
    knownCount,
    left: queue.length,
    total: session.length,
    /** Shu o'tirishdan keyin qoladigani */
    rest: words.length - range.end,
    unsavedCount: unsaved.length,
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

/** Navbatdagi so'z. Mashq turi so'z qanchalik mustahkamligiga bog'liq (words/exercise.ts). */
export function WordQuestion({ session, practice }: Props) {
  const t = useTranslations('wordReview');

  const { word, turn, left, total, handleAnswer } = session;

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
        <WordExercise
          key={turn}
          word={word}
          canEase={!practice}
          autoFocus={turn > 0}
          onAnswer={handleAnswer}
        />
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
