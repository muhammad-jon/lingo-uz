import type { Dialog } from 'src/server/content/format';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { SpeakerFace } from './picture';
import { play, stop } from './audio/player';
import { Recorder } from './audio/recorder';
import { AudioButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Line = Dialog['scenes'][number]['lines'][number];

const HERO = 'Jasur';

export const getSpeakers = (data: Dialog) =>
  Array.from(new Set(data.scenes.flatMap((scene) => scene.lines.map((line) => line.speaker))));

/** Tanlangan qahramonning gapi yashirinadi: o'quvchi o'zi aytadi, keyin tekshiradi. */
export function DialogRole({ data, onClose }: { data: Dialog; onClose: () => void }) {
  const t = useTranslations('role');

  const id = useId();

  const lines = data.scenes.flatMap((scene) => scene.lines);

  const speakers = getSpeakers(data);

  const [role, setRole] = useState(speakers.includes(HERO) ? HERO : speakers[0]);

  /** O'quvchi navbatidagi replika. null: hali boshlanmagan */
  const [current, setCurrent] = useState<number | null>(null);

  const [revealed, setRevealed] = useState(false);

  const finished = current === lines.length;

  const playLines = (part: Line[]) => {
    const sources = part.flatMap((line) => line.audio ?? []);
    if (sources.length) play(id, sources);
    else stop();
  };

  /** Keyingi o'z replikasigacha bo'lgan gaplarni eshittiradi */
  const advance = (from: number) => {
    const index = lines.findIndex((line, i) => i >= from && line.speaker === role);
    const next = index === -1 ? lines.length : index;
    setCurrent(next);
    setRevealed(false);
    playLines(lines.slice(from, next));
  };

  const handleReveal = () => {
    setRevealed(true);
    playLines([lines[current!]]);
  };

  if (current === null) {
    return (
      <Stack spacing={2} sx={{ mt: 3 }}>
        <Typography variant="subtitle1">{t('choose')}</Typography>
        <Box sx={{ gap: 1, display: 'flex', flexWrap: 'wrap' }}>
          {speakers.map((speaker) => (
            <Chip
              key={speaker}
              label={speaker}
              aria-pressed={speaker === role}
              color={speaker === role ? 'primary' : 'default'}
              variant={speaker === role ? 'filled' : 'outlined'}
              onClick={() => setRole(speaker)}
            />
          ))}
        </Box>
        <Button variant="contained" onClick={() => advance(0)}>
          {t('start')}
        </Button>
        <Button color="inherit" onClick={onClose}>
          {t('close')}
        </Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={1} sx={{ mt: 3 }}>
      {lines.slice(0, current + 1).map((line, index) => {
        const mine = line.speaker === role;
        const hidden = index === current && !revealed;

        return (
          <Box
            key={index}
            sx={{
              px: 1.5,
              py: 0.75,
              gap: 1,
              display: 'flex',
              maxWidth: '88%',
              borderRadius: 1.5,
              alignItems: 'center',
              alignSelf: mine ? 'flex-end' : 'flex-start',
              bgcolor: mine ? 'primary.lighter' : 'background.neutral',
              color: mine ? 'primary.darker' : 'text.primary',
            }}
          >
            <SpeakerFace speaker={line.speaker} image={line.image} />

            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="caption" sx={{ opacity: 0.72 }}>
                {mine ? t('you', { name: line.speaker }) : line.speaker}
              </Typography>
              {!hidden && <Typography lang="ru">{line.ru}</Typography>}
              <Typography variant="body2" sx={{ ...(!hidden && { opacity: 0.72 }) }}>
                {line.uz}
              </Typography>
            </Box>
            {!hidden && line.audio && <AudioButton src={line.audio} label={line.ru} />}
          </Box>
        );
      })}

      {finished ? (
        <Stack spacing={1} sx={{ pt: 1 }}>
          <Typography variant="subtitle1">{t('finished')}</Typography>
          <Button variant="contained" onClick={() => setCurrent(null)}>
            {t('again')}
          </Button>
          <Button color="inherit" onClick={onClose}>
            {t('close')}
          </Button>
        </Stack>
      ) : (
        <Stack spacing={1} sx={{ pt: 1 }}>
          <Recorder key={current} sample={revealed ? lines[current].audio : undefined} />
          {revealed ? (
            <Button variant="contained" onClick={() => advance(current + 1)}>
              {t('next')}
            </Button>
          ) : (
            <Button variant="contained" onClick={handleReveal}>
              {t('check')}
            </Button>
          )}
          <Button color="inherit" onClick={onClose}>
            {t('close')}
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
