import type { Notebook } from 'src/server/content/format';

import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { setNotebookDone } from 'src/server/actions/notebook';

import { AudioButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Step = { title: string; hint?: string; content: React.ReactNode };

type Props = {
  dayId: string;
  data: Notebook;
  done: boolean;
};

/** Ekrandan daftarga: ko'chirish, eshitib yozish va o'zidan yozish. O'quvchi o'zi tekshiradi. */
export function DayNotebook({ dayId, data, done: savedDone }: Props) {
  const t = useTranslations('notebook');

  const [opened, setOpened] = useState<number[]>([]);

  const [sampleOpen, setSampleOpen] = useState(false);

  const [done, setDone] = useState(savedDone);

  const [failed, setFailed] = useState(false);

  const [pending, startTransition] = useTransition();

  const handleDone = (value: boolean) => {
    setDone(value);
    setFailed(false);
    startTransition(async () => {
      try {
        await setNotebookDone(dayId, value);
      } catch {
        setDone(!value);
        setFailed(true);
      }
    });
  };

  const steps: Step[] = [];

  if (data.letters) {
    steps.push({
      title: t('letters'),
      content: (
        <Typography variant="h4" component="p" lang="ru" sx={{ wordSpacing: 12, lineHeight: 1.6 }}>
          {data.letters}
        </Typography>
      ),
    });
  }

  if (data.copy) {
    steps.push({
      title: t('copy'),
      content: data.copy.map((word) => (
        <Row key={word.ru}>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="h6" component="p" lang="ru">
              {word.ru}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {word.uz}
            </Typography>
          </Box>
          {word.audio && <AudioButton src={word.audio} label={word.ru} />}
        </Row>
      )),
    });
  }

  steps.push(
    {
      title: t('dictation'),
      hint: t('dictationHint'),
      content: data.dictation.map((sentence, index) => (
        <Row key={sentence.ru}>
          {/* Yorliq javobni aytib qo'ymasin */}
          <AudioButton src={sentence.audio} label={t('sentence', { number: index + 1 })} />
          {opened.includes(index) ? (
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h6" component="p" lang="ru">
                {sentence.ru}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {sentence.uz}
              </Typography>
            </Box>
          ) : (
            <>
              <Typography sx={{ flexGrow: 1 }}>{t('sentence', { number: index + 1 })}</Typography>
              <Button size="small" onClick={() => setOpened([...opened, index])}>
                {t('check')}
              </Button>
            </>
          )}
        </Row>
      )),
    },
    {
      title: t('own'),
      content: (
        <>
          <Typography>{data.own.task}</Typography>
          {sampleOpen ? (
            <Typography variant="h6" component="p" lang="ru" sx={{ mt: 1 }}>
              {data.own.sample}
            </Typography>
          ) : (
            <Button size="small" onClick={() => setSampleOpen(true)} sx={{ mt: 1, ml: -0.5 }}>
              {t('sample')}
            </Button>
          )}
        </>
      ),
    }
  );

  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      {steps.map((step, index) => (
        <div key={step.title}>
          <Typography variant="subtitle1" component="h3">
            {index + 1}. {step.title}
          </Typography>
          {step.hint && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {step.hint}
            </Typography>
          )}
          <Box sx={{ mt: 1 }}>{step.content}</Box>
        </div>
      ))}

      <div>
        <FormControlLabel
          control={
            <Checkbox
              checked={done}
              disabled={pending}
              onChange={(event) => handleDone(event.target.checked)}
            />
          }
          label={t('done')}
        />
        {failed && <Alert severity="error">{t('error')}</Alert>}
      </div>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function Row({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        py: 1,
        gap: 1,
        minHeight: 60,
        display: 'flex',
        alignItems: 'center',
        borderBottom: (theme) => `1px dashed ${theme.vars.palette.divider}`,
      }}
    >
      {children}
    </Box>
  );
}
