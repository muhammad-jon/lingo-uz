import type { DayResult } from 'src/server/actions/progress';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { keyframes } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Picture } from './picture';
import { StreakWeek } from './streak-week';

// ----------------------------------------------------------------------

const COLORS = ['primary.main', 'warning.main', 'error.light', 'info.main', 'secondary.light'];

const fall = keyframes`
  0% { transform: translateY(-20px) rotate(0); opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(420px) rotate(540deg); opacity: 0; }
`;

const pop = keyframes`
  0% { transform: scale(0.5); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
`;

/** Bir marta tushadi. Harakatni kamaytirishni so'raganlarga ko'rinmaydi. */
function Confetti() {
  return (
    <Box
      aria-hidden
      sx={{
        inset: 0,
        overflow: 'hidden',
        position: 'absolute',
        pointerEvents: 'none',
        '@media (prefers-reduced-motion: reduce)': { display: 'none' },
      }}
    >
      {Array.from({ length: 28 }, (_, index) => (
        <Box
          key={index}
          sx={{
            top: 0,
            width: 8,
            height: index % 3 ? 12 : 8,
            opacity: 0,
            position: 'absolute',
            borderRadius: index % 3 ? '2px' : '50%',
            left: `${(index * 37) % 100}%`,
            bgcolor: COLORS[index % COLORS.length],
            animation: `${fall} ${1.8 + (index % 5) * 0.25}s ${(index % 7) * 0.12}s ease-in 1`,
          }}
        />
      ))}
    </Box>
  );
}

// ----------------------------------------------------------------------

type Props = {
  /** null: oyna yopiq */
  result: DayResult | null;
  dayNumber: number;
  wordCount: number;
  /** Haftaning oxirgi kuni */
  weekDone: boolean;
  courseHref: string;
  next: { title: string; href: string } | null;
  onClose: () => void;
};

export function DayCelebration({
  result,
  dayNumber,
  wordCount,
  weekDone,
  courseHref,
  next,
  onClose,
}: Props) {
  const t = useTranslations('celebration');

  if (!result) return null;

  const { streak, score } = result;

  // Bo'sh natija ("0 ta so'z") ko'rsatilmaydi
  const stats = [
    { value: wordCount, label: t('words') },
    { value: score.correct, label: t('answers', { total: score.total }) },
  ].filter(({ value }) => value > 0);

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={onClose}
      aria-labelledby="celebration-title"
      PaperProps={{ sx: { p: 3, textAlign: 'center' } }}
    >
      <Confetti />

      <Box
        sx={{
          animation: `${pop} 0.5s ease-out`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <Picture src="/images/course/barsik-bayram.webp" size={144} />
      </Box>

      <Typography id="celebration-title" variant="h4" component="h2" sx={{ mt: 2 }}>
        {weekDone ? t('weekTitle') : t('title')}
      </Typography>
      <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>
        {t('subtitle', { number: dayNumber })}
      </Typography>

      {stats.length > 0 && (
        <Stack direction="row" spacing={1.5} sx={{ mt: 2.5 }}>
          {stats.map(({ value, label }) => (
            <Box
              key={label}
              sx={{ p: 1.5, flex: '1 1 0', borderRadius: 1.5, bgcolor: 'background.neutral' }}
            >
              <Typography variant="h4" component="p">
                {value}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {label}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}

      <Box sx={{ my: 3, textAlign: 'left' }}>
        <StreakWeek streak={streak} />
      </Box>

      <Stack spacing={1}>
        <Button autoFocus size="large" variant="contained" component={RouterLink} href={courseHref}>
          {t('close')}
        </Button>
        {next && (
          <Button color="inherit" component={RouterLink} href={next.href}>
            {t('next', { title: next.title })}
          </Button>
        )}
      </Stack>
    </Dialog>
  );
}
