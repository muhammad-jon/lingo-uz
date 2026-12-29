import type { Build } from 'src/server/content/format';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { play } from './audio/player';
import { AudioButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Sentence = Build['sentences'][number];

const isSame = (a: string[], b: string[]) => a.join(' ') === b.join(' ');

/** Alifbo tartibida: server va brauzerda bir xil. To'g'ri javob bilan mos kelib qolsa, teskarisi. */
function getTiles({ answers, extra }: Sentence) {
  const tiles = [...answers[0], ...extra].sort((a, b) => a.localeCompare(b, 'ru'));
  return answers.some((answer) => isSame(answer, tiles.slice(0, answer.length)))
    ? tiles.reverse()
    : tiles;
}

type Props = { data: Build; onFinish: () => void };

export function DayBuild({ data, onFinish }: Props) {
  const t = useTranslations('build');

  const id = useId();

  const [index, setIndex] = useState(0);

  /** Tanlangan so'zlarning `tiles` dagi raqami */
  const [picked, setPicked] = useState<number[]>([]);

  const [status, setStatus] = useState<'open' | 'wrong' | 'right' | 'shown'>('open');

  const [failed, setFailed] = useState<number[]>([]);

  const total = data.sentences.length;
  const sentence = data.sentences[index];

  if (!sentence) {
    return (
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
        <Typography variant="subtitle1">
          {t('result', { correct: total - failed.length, total })}
        </Typography>
        <Button
          onClick={() => {
            setIndex(0);
            setFailed([]);
          }}
        >
          {t('retry')}
        </Button>
      </Stack>
    );
  }

  const tiles = getTiles(sentence);
  const finished = status === 'right' || status === 'shown';

  const markFailed = () => setFailed((current) => [...current.filter((i) => i !== index), index]);

  const handleCheck = () => {
    const words = picked.map((tile) => tiles[tile]);
    if (sentence.answers.some((answer) => isSame(answer, words))) {
      setStatus('right');
      play(`${id}-${index}`, [sentence.audio]);
    } else {
      setStatus('wrong');
      markFailed();
    }
  };

  const handleShow = () => {
    setStatus('shown');
    markFailed();
    play(`${id}-${index}`, [sentence.audio]);
  };

  const handleNext = () => {
    setIndex(index + 1);
    setPicked([]);
    setStatus('open');
    if (index + 1 === total) onFinish();
  };

  const handlePick = (next: number[]) => {
    setPicked(next);
    setStatus('open');
  };

  return (
    <Stack spacing={2} sx={{ mt: 2 }}>
      <div>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {index + 1} / {total}
        </Typography>
        <Typography variant="h6" component="p">
          {sentence.uz}
        </Typography>
      </div>

      <Box
        role="group"
        aria-label={t('answer')}
        sx={{
          p: 1,
          gap: 1,
          minHeight: 64,
          display: 'flex',
          flexWrap: 'wrap',
          borderRadius: 1.5,
          alignItems: 'center',
          border: '2px dashed',
          borderColor:
            (status === 'right' && 'success.main') ||
            (status === 'wrong' && 'error.main') ||
            'divider',
        }}
      >
        {finished ? (
          <>
            <Typography variant="h6" component="p" lang="ru" sx={{ px: 1, flexGrow: 1 }}>
              {sentence.ru}
            </Typography>
            <AudioButton src={sentence.audio} label={sentence.ru} />
          </>
        ) : (
          picked.map((tile) => (
            <Tile key={tile} onClick={() => handlePick(picked.filter((other) => other !== tile))}>
              {tiles[tile]}
            </Tile>
          ))
        )}
      </Box>

      {!finished && (
        <Box
          role="group"
          aria-label={t('words')}
          sx={{ gap: 1, display: 'flex', flexWrap: 'wrap' }}
        >
          {tiles.map((word, tile) => (
            <Tile
              key={tile}
              hidden={picked.includes(tile)}
              onClick={() => handlePick([...picked, tile])}
            >
              {word}
            </Tile>
          ))}
        </Box>
      )}

      <Typography role="status" variant="subtitle2" sx={{ minHeight: 22 }}>
        {status === 'right' && t('right')}
        {status === 'wrong' && t('wrong')}
      </Typography>

      {finished ? (
        <Button variant="contained" onClick={handleNext}>
          {t('next')}
        </Button>
      ) : (
        <Stack direction="row" spacing={1}>
          <Button fullWidth variant="contained" disabled={!picked.length} onClick={handleCheck}>
            {t('check')}
          </Button>
          {failed.includes(index) && (
            <Button fullWidth onClick={handleShow}>
              {t('show')}
            </Button>
          )}
        </Stack>
      )}
    </Stack>
  );
}

// ----------------------------------------------------------------------

type TileProps = { hidden?: boolean; children: string; onClick: () => void };

function Tile({ hidden, children, onClick }: TileProps) {
  return (
    <Button
      lang="ru"
      color="inherit"
      variant="outlined"
      onClick={onClick}
      sx={{
        minHeight: 44,
        fontSize: 18,
        textTransform: 'none',
        // Joyi saqlanadi: qolgan so'zlar barmoq ostidan siljimasin
        ...(hidden && { visibility: 'hidden' }),
      }}
    >
      {children}
    </Button>
  );
}
