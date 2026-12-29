import type { Words } from 'src/server/content/format';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { Picture } from './picture';
import { Recorder } from './audio/recorder';
import { StreetSigns } from './street-sign';
import { AudioButton } from './audio/audio-button';

// ----------------------------------------------------------------------

export function DayWords({ data }: { data: Words }) {
  const t = useTranslations('words');

  const [hide, setHide] = useState(data.hide);

  const [revealed, setRevealed] = useState<number[]>([]);

  const handleHide = (value: Words['hide'] | null) => {
    if (!value) return;
    setHide(value);
    setRevealed([]);
  };

  if (data.look === 'signs') return <StreetSigns words={data.words} />;

  return (
    <Box sx={{ mt: 2 }}>
      <ToggleButtonGroup
        exclusive
        fullWidth
        size="small"
        value={hide}
        onChange={(_, value) => handleHide(value)}
      >
        <ToggleButton value="none">{t('showAll')}</ToggleButton>
        <ToggleButton value="uz">{t('hideUz')}</ToggleButton>
        <ToggleButton value="ru">{t('hideRu')}</ToggleButton>
      </ToggleButtonGroup>

      <Stack component="ul" sx={{ p: 0, m: 0, mt: 1, listStyle: 'none' }}>
        {data.words.map((word, index) => {
          const open = hide === 'none' || revealed.includes(index);
          const showRu = open || hide !== 'ru';
          const showUz = open || hide !== 'uz';

          return (
            <Box
              component="li"
              key={index}
              sx={{
                py: 1,
                gap: 1,
                minHeight: 60,
                display: 'flex',
                flexWrap: data.record ? 'wrap' : 'nowrap',
                alignItems: 'center',
                borderBottom: (theme) => `1px dashed ${theme.vars.palette.divider}`,
              }}
            >
              {/* Tarjima yashirin bo'lsa, rasm ham uni aytib qo'ymasin */}
              {word.image && showUz && <Picture src={word.image} size={56} />}

              <Box sx={{ minWidth: 0, flex: '1 1 0' }}>
                {showRu && (
                  <Typography variant="subtitle1">
                    <span lang="ru">{word.ru}</span>
                    {word.hint && (
                      <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                        {' '}
                        [{word.hint}]
                      </Typography>
                    )}
                  </Typography>
                )}
                {showUz && <Typography variant="body2">{word.uz}</Typography>}
                {open && word.example && (
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {word.example}
                  </Typography>
                )}
              </Box>

              {!open && (
                <Button size="small" onClick={() => setRevealed([...revealed, index])}>
                  {t('reveal')}
                </Button>
              )}

              {/* Ovoz javobni aytib qo'ymasin */}
              {word.audio && showRu && <AudioButton src={word.audio} label={word.ru} />}

              {data.record && (
                <Box sx={{ width: 1 }}>
                  <Recorder sample={showRu ? word.audio : undefined} />
                </Box>
              )}
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
