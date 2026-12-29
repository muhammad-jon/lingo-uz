import type { Streak, StreakDay } from 'src/server/streak';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { Picture } from './picture';

// ----------------------------------------------------------------------

const WEEKDAYS = ['0', '1', '2', '3', '4', '5', '6'] as const;

const ICONS: Partial<Record<StreakDay, string>> = {
  done: 'eva:checkmark-fill',
  spare: 'solar:shield-check-bold',
};

export function StreakWeek({ streak }: { streak: Streak }) {
  const t = useTranslations('streak');

  const { count, week, hasSpare } = streak;

  const active = !week.includes('today');

  return (
    <Box>
      <Stack direction="row" spacing={1.5} alignItems="center">
        {/* Bugun hali o'qilmagan: olov kulrang */}
        <Box sx={{ display: 'flex', ...(!active && { filter: 'grayscale(1)', opacity: 0.6 }) }}>
          <Picture src="/images/course/olov.webp" size={52} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle1">{count ? t('count', { count }) : t('start')}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {t((active && 'active') || (count && 'waiting') || 'empty')}
          </Typography>
        </Box>
      </Stack>

      <Stack
        direction="row"
        component="ul"
        justifyContent="space-between"
        sx={{ p: 0, m: 0, mt: 2, listStyle: 'none' }}
      >
        {week.map((day, index) => {
          const icon = ICONS[day];
          return (
            <Stack key={index} component="li" spacing={0.5} alignItems="center">
              <Typography
                aria-hidden
                variant="caption"
                sx={{ color: day === 'today' ? 'text.primary' : 'text.secondary' }}
              >
                {t(`days.${WEEKDAYS[index]}`)}
              </Typography>
              <Box
                role="img"
                aria-label={`${t(`days.${WEEKDAYS[index]}`)}: ${t(day)}`}
                sx={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  borderRadius: '50%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'common.white',
                  bgcolor: 'action.hover',
                  ...(day === 'done' && { bgcolor: 'warning.main' }),
                  ...(day === 'spare' && { bgcolor: 'info.main' }),
                  ...(day === 'today' && {
                    bgcolor: 'transparent',
                    border: (theme) => `2px dashed ${theme.vars.palette.warning.main}`,
                  }),
                }}
              >
                {icon && <Iconify icon={icon} width={18} />}
              </Box>
            </Stack>
          );
        })}
      </Stack>

      {count > 0 && (
        <Typography
          variant="caption"
          component="p"
          sx={{ mt: 1.5, color: 'text.secondary', textAlign: 'center' }}
        >
          {t(hasSpare ? 'hasSpare' : 'spareUsed')}
        </Typography>
      )}
    </Box>
  );
}
