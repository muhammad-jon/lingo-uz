import type { SignTone } from 'src/server/content/format';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';

import { play } from './audio/player';

// ----------------------------------------------------------------------

/** Ko'chadagi haqiqiy yozuvlar rangi: mavzu ranglariga bog'liq emas */
const TONES: Record<SignTone, { bg: string; text: string }> = {
  red: { bg: '#B3261E', text: '#FFFFFF' },
  blue: { bg: '#0B4F9E', text: '#FFFFFF' },
  green: { bg: '#0F6B3A', text: '#FFFFFF' },
  yellow: { bg: '#FFC72C', text: '#1A1A1A' },
  dark: { bg: '#2B2B2B', text: '#FFE8A3' },
  white: { bg: '#FAFAF7', text: '#1A1A1A' },
};

export function StreetSign({ text, tone }: { text: string; tone: SignTone }) {
  const { bg, text: color } = TONES[tone];

  return (
    <Box
      lang="ru"
      sx={{
        px: 2,
        py: 1.5,
        color,
        bgcolor: bg,
        maxWidth: 1,
        borderRadius: 1,
        textAlign: 'center',
        display: 'inline-block',
        fontWeight: 800,
        fontSize: 20,
        lineHeight: 1.2,
        letterSpacing: '0.08em',
        boxShadow: `inset 0 0 0 3px ${bg}, inset 0 0 0 5px ${color}, 0 3px 6px rgba(0 0 0 / 0.3)`,
      }}
    >
      {text}
    </Box>
  );
}

// ----------------------------------------------------------------------

type Props = {
  words: { ru: string; uz: string; audio?: string; sign?: SignTone }[];
};

/** Peshtaxtani bosganda ma'nosi va ovozi ochiladi. */
export function StreetSigns({ words }: Props) {
  const t = useTranslations('words');

  const [opened, setOpened] = useState<string[]>([]);

  const handleOpen = ({ ru, audio }: Props['words'][number]) => {
    setOpened((current) => (current.includes(ru) ? current : [...current, ru]));
    if (audio) play(`sign-${ru}`, [audio]);
  };

  return (
    <Box
      sx={{
        mt: 2,
        gap: 1.5,
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
      }}
    >
      {words.map((word) => (
        <ButtonBase
          key={word.ru}
          onClick={() => handleOpen(word)}
          sx={{ py: 1, minWidth: 0, borderRadius: 1, flexDirection: 'column' }}
        >
          <StreetSign text={word.ru} tone={word.sign ?? 'white'} />
          <Typography
            variant="body2"
            sx={{ mt: 1, color: opened.includes(word.ru) ? 'text.primary' : 'text.disabled' }}
          >
            {opened.includes(word.ru) ? word.uz : t('reveal')}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  );
}
