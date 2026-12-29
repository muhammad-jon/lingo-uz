import type { FormEvent } from 'react';
import type { Grade } from 'src/server/words/schedule';
import type { DueWord } from 'src/server/words/queries';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { normalize } from 'src/server/content/check-answer';

import { Picture } from './picture';
import { play } from './audio/player';
import { AudioButton, PlayAllButton } from './audio/audio-button';

// ----------------------------------------------------------------------

const getAudioId = (word: DueWord) => `word-${word.key}`;

export const playWord = (word: DueWord) => {
  if (word.audio) play(getAudioId(word), [word.audio]);
};

type Props = {
  word: DueWord;
  /** Rejadan tashqari mashqda «Oson» yo'q */
  canEase: boolean;
  onAnswer: (grade: Grade) => void;
};

type ExerciseProps = Props & {
  /** Birinchi savolda klaviatura o'zi ochilib, sahifani surib yubormasin */
  autoFocus: boolean;
};

export function WordExercise({ autoFocus, ...props }: ExerciseProps) {
  const { word } = props;

  const { exercise } = word;

  // Yozishning iloji bo'lmasa (klaviatura yo'q), aytish mashqiga o'tadi
  const [spoken, setSpoken] = useState(false);

  if (exercise.type === 'listen') return <Listen {...props} options={exercise.options} />;

  if (exercise.type === 'type' && !spoken) {
    return <Type {...props} autoFocus={autoFocus} onSpeak={() => setSpoken(true)} />;
  }

  return <Recall {...props} />;
}

// ----------------------------------------------------------------------

function Task({ children }: { children: string }) {
  return (
    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
      {children}
    </Typography>
  );
}

function Answer({ word }: Pick<Props, 'word'>) {
  return (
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
  );
}

/** Tizim o'zi tekshirgan javobdan keyin */
function Next({
  right,
  canEase,
  onAnswer,
}: { right: boolean } & Pick<Props, 'canEase' | 'onAnswer'>) {
  const t = useTranslations('wordReview');

  return (
    <Stack direction="row" spacing={1}>
      <Button
        fullWidth
        size="large"
        variant="contained"
        color={right ? 'success' : 'primary'}
        onClick={() => onAnswer(right ? 'known' : 'unknown')}
      >
        {t('next')}
      </Button>
      {right && canEase && (
        <Button
          fullWidth
          size="large"
          color="inherit"
          variant="soft"
          onClick={() => onAnswer('easy')}
        >
          {t('easy')}
        </Button>
      )}
    </Stack>
  );
}

// ----------------------------------------------------------------------

/** Yangi yoki unutilgan so'z: eshitib, tarjimasini topish */
function Listen({ word, options, canEase, onAnswer }: Props & { options: string[] }) {
  const t = useTranslations('wordReview');

  const [picked, setPicked] = useState<string>();

  const [written, setWritten] = useState(false);

  const answered = picked !== undefined;

  return (
    <>
      <Task>{t('listenTask')}</Task>

      <Stack spacing={1} alignItems="center" justifyContent="center" sx={{ minHeight: 112 }}>
        {answered ? (
          <Stack direction="row" spacing={2} alignItems="center">
            {word.image && <Picture src={word.image} size={96} />}
            <Stack alignItems="center">
              <Answer word={word} />
            </Stack>
          </Stack>
        ) : (
          <>
            <PlayAllButton id={getAudioId(word)} sources={[word.audio!]} label={t('listen')} />
            {written ? (
              <Typography variant="h5" component="p" lang="ru">
                {word.ru}
              </Typography>
            ) : (
              <Button size="small" color="inherit" onClick={() => setWritten(true)}>
                {t('showText')}
              </Button>
            )}
          </>
        )}
      </Stack>

      <Stack spacing={1} sx={{ my: 2 }}>
        {options.map((option) => {
          const right = answered && option === word.uz;
          const wrong = option === picked && !right;
          return (
            <Button
              key={option}
              fullWidth
              size="large"
              color={(right && 'success') || (wrong && 'error') || 'inherit'}
              variant={right || wrong ? 'contained' : 'outlined'}
              onClick={() => !answered && setPicked(option)}
              sx={{ fontWeight: 'fontWeightMedium' }}
            >
              {option}
            </Button>
          );
        })}
      </Stack>

      {/* Joyi oldindan band: tugma chiqqanda sahifa sakramasin */}
      <Box role="status" sx={{ minHeight: 48 }}>
        {answered && <Next right={picked === word.uz} canEase={canEase} onAnswer={onAnswer} />}
      </Box>
    </>
  );
}

// ----------------------------------------------------------------------

/** Ovoz chiqarib aytadi va o'zini o'zi baholaydi */
function Recall({ word, canEase, onAnswer }: Props) {
  const t = useTranslations('wordReview');

  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    playWord(word);
  };

  return (
    <>
      <Task>{t('recallTask')}</Task>

      <Stack
        spacing={1}
        alignItems="center"
        justifyContent="center"
        aria-live="polite"
        // Javob ochilganda tugmalar siljimasin
        sx={{ mb: 2, minHeight: word.image ? 280 : 176 }}
      >
        {word.image && <Picture src={word.image} size={112} />}
        <Typography variant="h5" component="p">
          {word.uz}
        </Typography>
        {open && <Answer word={word} />}
      </Stack>

      {open ? (
        <Stack direction="row" spacing={1}>
          <Button
            fullWidth
            size="large"
            color="error"
            variant="soft"
            onClick={() => onAnswer('unknown')}
          >
            {t('unknown')}
          </Button>
          <Button
            fullWidth
            size="large"
            color="success"
            variant="contained"
            onClick={() => onAnswer('known')}
          >
            {t('known')}
          </Button>
          {canEase && (
            <Button
              fullWidth
              size="large"
              color="inherit"
              variant="soft"
              onClick={() => onAnswer('easy')}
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
    </>
  );
}

// ----------------------------------------------------------------------

/** Mustahkam so'z: ruscha yozadi, tizim tekshiradi */
function Type({
  word,
  canEase,
  autoFocus,
  onAnswer,
  onSpeak,
}: ExerciseProps & { onSpeak: () => void }) {
  const t = useTranslations('wordReview');

  const [value, setValue] = useState('');

  const [checked, setChecked] = useState(false);

  const right = normalize(value) === normalize(word.ru);

  // Enter: avval tekshiradi, keyin davom etadi
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (checked) {
      onAnswer(right ? 'known' : 'unknown');
    } else if (value.trim()) {
      setChecked(true);
      playWord(word);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Task>{t('typeTask')}</Task>

      {word.image && <Picture src={word.image} size={96} />}

      <Typography variant="h5" component="p">
        {word.uz}
      </Typography>

      <TextField
        fullWidth
        value={value}
        autoFocus={autoFocus}
        color={checked && right ? 'success' : undefined}
        error={checked && !right}
        placeholder={t('typePlaceholder')}
        onChange={(event) => setValue(event.target.value)}
        inputProps={{
          lang: 'ru',
          'aria-label': t('typeTask'),
          readOnly: checked,
          spellCheck: false,
          autoCorrect: 'off',
          maxLength: 100,
          autoComplete: 'off',
          autoCapitalize: 'none',
          style: { textAlign: 'center' },
        }}
        sx={{ my: 2 }}
      />

      {checked ? (
        <>
          <Stack spacing={1} role="status" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ color: right ? 'success.main' : 'error.main' }}>
              {t(right ? 'right' : 'wrong')}
            </Typography>
            <Answer word={word} />
          </Stack>
          <Next right={right} canEase={canEase} onAnswer={onAnswer} />
          {!right && (
            <Button color="inherit" onClick={() => onAnswer('known')} sx={{ mt: 1 }}>
              {t('typo')}
            </Button>
          )}
        </>
      ) : (
        <>
          <Button fullWidth type="submit" size="large" variant="contained" disabled={!value.trim()}>
            {t('check')}
          </Button>
          <Button color="inherit" onClick={onSpeak} sx={{ mt: 1 }}>
            {t('speakInstead')}
          </Button>
        </>
      )}
    </form>
  );
}
