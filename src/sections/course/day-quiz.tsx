import type { KeyedQuestion } from 'src/server/answers/questions';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import Button from '@mui/material/Button';
import FormLabel from '@mui/material/FormLabel';
import TextField from '@mui/material/TextField';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';

import { RouterLink } from 'src/routes/components';

import { saveAnswers } from 'src/server/answers/actions';
import { getRepeatDays } from 'src/server/content/repeat';
import { getOptionOrder } from 'src/server/content/option-order';
import { isCorrect, isAnswered, correctAnswer } from 'src/server/content/check-answer';

import { Picture } from './picture';
import { StreetSign } from './street-sign';
import { PlayAllButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Props = {
  dayId: string;
  questions: KeyedQuestion[];
  onCheck?: () => void;
  /** Hafta nazoratida: shu haftaning kunlari, xatolarga qarab takror tavsiya qilinadi */
  week?: { title: string; href: string }[];
};

export function DayQuiz({ dayId, questions: keyed, onCheck, week = [] }: Props) {
  const t = useTranslations('quiz');

  const id = useId();

  const questions = keyed.map(({ question }) => question);

  const [answers, setAnswers] = useState<Record<number, string>>({});

  const [checked, setChecked] = useState(false);

  const [saveFailed, setSaveFailed] = useState(false);

  const correct = questions.filter((q, index) => isCorrect(q, answers[index])).length;

  const repeat = getRepeatDays(
    questions.filter((q, index) => !isCorrect(q, answers[index])).map((q) => q.explanation)
  ).filter(({ day }) => week[day - 1]);

  // Natija darrov ko'rinadi, saqlash orqa fonda: internet uzilsa ham o'quvchi kutib qolmaydi
  const save = async () => {
    setSaveFailed(false);
    try {
      await saveAnswers(keyed.map(({ key }, index) => ({ dayId, key, answer: answers[index] })));
    } catch {
      setSaveFailed(true);
    }
  };

  const handleCheck = () => {
    setChecked(true);
    save();
    onCheck?.();
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
    setSaveFailed(false);
  };

  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      {questions.map((q, index) => (
        <FormControl key={index} disabled={checked}>
          <FormLabel sx={{ typography: 'subtitle2', color: 'text.primary' }}>
            {questions.length > 1 && `${index + 1}. `}
            {q.question}
          </FormLabel>

          {q.image && (
            <Box sx={{ mt: 1.5, mb: 0.5 }}>
              <Picture src={q.image} size={120} alt={t('picture')} />
            </Box>
          )}

          {q.sign && (
            <Box sx={{ mt: 1.5, mb: 0.5 }}>
              <StreetSign {...q.sign} />
            </Box>
          )}

          {q.audio && (
            <Box sx={{ mt: 1 }}>
              <PlayAllButton id={`${id}-${index}`} sources={[q.audio]} label={t('listen')} />
            </Box>
          )}

          {'accept' in q ? (
            <TextField
              size="small"
              value={answers[index] ?? ''}
              disabled={checked}
              placeholder={t('typeAnswer')}
              onChange={(event) => setAnswers({ ...answers, [index]: event.target.value })}
              inputProps={{
                lang: 'ru',
                'aria-label': q.question,
                spellCheck: false,
                autoCorrect: 'off',
                maxLength: 500,
                autoComplete: 'off',
                autoCapitalize: 'none',
              }}
              sx={{ mt: 1 }}
            />
          ) : (
            <RadioGroup
              value={answers[index] ?? ''}
              onChange={(event) => setAnswers({ ...answers, [index]: event.target.value })}
            >
              {getOptionOrder(q.question, q.options).map((optionIndex) => (
                <FormControlLabel
                  key={optionIndex}
                  value={String(optionIndex)}
                  control={<Radio />}
                  label={q.options[optionIndex]}
                />
              ))}
            </RadioGroup>
          )}

          {checked && (
            <Alert severity={isCorrect(q, answers[index]) ? 'success' : 'error'}>
              {!isCorrect(q, answers[index]) &&
                `${t('correctAnswer', { answer: correctAnswer(q) })} `}
              {q.explanation}
            </Alert>
          )}
        </FormControl>
      ))}

      {saveFailed && (
        <Alert
          severity="warning"
          action={
            <Button color="inherit" size="small" onClick={save}>
              {t('saveAgain')}
            </Button>
          }
        >
          {t('saveError')}
        </Alert>
      )}

      {checked && !!repeat.length && (
        <Alert severity="info">
          <Typography variant="subtitle2">{t('repeat')}</Typography>
          {repeat.slice(0, 3).map(({ day, mistakes }) => (
            <Link
              key={day}
              component={RouterLink}
              href={week[day - 1].href}
              sx={{ py: 0.5, display: 'block' }}
            >
              {t('repeatDay', { day, title: week[day - 1].title, count: mistakes })}
            </Link>
          ))}
        </Alert>
      )}

      {checked ? (
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="subtitle1">
            {t('result', { correct, total: questions.length })}
          </Typography>
          <Button onClick={handleReset}>{t('retry')}</Button>
        </Stack>
      ) : (
        <Button
          variant="outlined"
          disabled={!questions.every((_, index) => isAnswered(answers[index]))}
          onClick={handleCheck}
        >
          {t('check')}
        </Button>
      )}
    </Stack>
  );
}
