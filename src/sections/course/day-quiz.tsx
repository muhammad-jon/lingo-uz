import type { Quiz } from 'src/server/content/format';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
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

import { PlayAllButton } from './audio/audio-button';
import { isCorrect, isAnswered, correctAnswer } from './check-answer';

// ----------------------------------------------------------------------

type Props = { quiz: Quiz; onCheck?: () => void };

export function DayQuiz({ quiz: { questions }, onCheck }: Props) {
  const t = useTranslations('quiz');

  const id = useId();

  const [answers, setAnswers] = useState<Record<number, string>>({});

  const [checked, setChecked] = useState(false);

  const correct = questions.filter((q, index) => isCorrect(q, answers[index])).length;

  const handleCheck = () => {
    setChecked(true);
    onCheck?.();
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
  };

  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      {questions.map((q, index) => (
        <FormControl key={index} disabled={checked}>
          <FormLabel sx={{ typography: 'subtitle2', color: 'text.primary' }}>
            {questions.length > 1 && `${index + 1}. `}
            {q.question}
          </FormLabel>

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
              {q.options.map((option, optionIndex) => (
                <FormControlLabel
                  key={option}
                  value={String(optionIndex)}
                  control={<Radio />}
                  label={option}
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
