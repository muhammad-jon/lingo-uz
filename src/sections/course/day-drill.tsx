import type { Drill } from 'src/server/content/format';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { play, usePlayer } from './audio/player';
import { PlayAllButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Props = { data: Drill; onFinish: () => void };

/** 1) bo'g'inni o'qib, bosib tekshirish; 2) eshitib, harfni topish. Javob darrov ko'rinadi. */
export function DayDrill({ data, onFinish }: Props) {
  const t = useTranslations('drill');

  const id = useId();

  const { owner } = usePlayer();

  const [queue, setQueue] = useState(data.rounds);

  const [picked, setPicked] = useState<number>();

  /** Birinchi urinishda topilganlari */
  const [correct, setCorrect] = useState(0);

  const [mistakes, setMistakes] = useState<string[]>([]);

  const round = queue[0];

  const answered = picked !== undefined;

  const handlePick = (index: number) => {
    setPicked(index);
    if (index !== round.answer) {
      setMistakes([...mistakes, round.text]);
    } else if (!mistakes.includes(round.text)) {
      setCorrect(correct + 1);
    }
  };

  const handleNext = () => {
    // Topilmagani oxirida yana so'raladi
    const next = picked === round.answer ? queue.slice(1) : [...queue.slice(1), round];
    setQueue(next);
    setPicked(undefined);
    if (next.length) play(`${id}-round`, [next[0].audio]);
    else onFinish();
  };

  const handleRetry = () => {
    setQueue(data.rounds);
    setCorrect(0);
    setMistakes([]);
  };

  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      <div>
        <Typography variant="subtitle1" component="h3">
          1. {t('read')}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {t('readHint')}
        </Typography>
        <Box sx={{ mt: 1.5, gap: 1, display: 'flex', flexWrap: 'wrap' }}>
          {data.syllables.map((syllable) => {
            const key = `${id}-${syllable.ru}`;
            return (
              <Button
                key={syllable.ru}
                lang="ru"
                color={owner === key ? 'primary' : 'inherit'}
                variant="outlined"
                onClick={() => play(key, [syllable.audio])}
                sx={{ minWidth: 64, minHeight: 48, typography: 'h6', textTransform: 'none' }}
              >
                {syllable.ru}
              </Button>
            );
          })}
        </Box>
      </div>

      <div>
        <Typography variant="subtitle1" component="h3">
          2. {t('listen')}
        </Typography>

        {round ? (
          <>
            <Typography variant="body2" sx={{ mb: 1.5, color: 'text.secondary' }}>
              {t('left', { count: queue.length })}
            </Typography>

            <PlayAllButton id={`${id}-round`} sources={[round.audio]} label={t('play')} />

            <Box sx={{ mt: 2, gap: 1, display: 'flex' }}>
              {round.options.map((option, index) => {
                const right = answered && index === round.answer;
                const wrong = index === picked && !right;
                return (
                  <Button
                    key={option}
                    fullWidth
                    lang="ru"
                    color={(right && 'success') || (wrong && 'error') || 'inherit'}
                    variant={right || wrong ? 'contained' : 'outlined'}
                    onClick={() => !answered && handlePick(index)}
                    sx={{ minHeight: 56, typography: 'h5', textTransform: 'none' }}
                  >
                    {option}
                  </Button>
                );
              })}
            </Box>

            <Box role="status" sx={{ mt: 2, minHeight: 44, display: 'flex', alignItems: 'center' }}>
              {answered && (
                <>
                  <Typography sx={{ flexGrow: 1 }}>
                    {picked === round.answer ? t('right') : t('wrong')}{' '}
                    <strong lang="ru">{round.text}</strong>
                  </Typography>
                  <Button variant="contained" onClick={handleNext}>
                    {t('next')}
                  </Button>
                </>
              )}
            </Box>
          </>
        ) : (
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
            <Typography variant="subtitle1">
              {t('result', { correct, total: data.rounds.length })}
            </Typography>
            <Button onClick={handleRetry}>{t('retry')}</Button>
          </Stack>
        )}
      </div>
    </Stack>
  );
}
