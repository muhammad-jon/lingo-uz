'use client';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import LinearProgress from '@mui/material/LinearProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  progress: { total: number; strong: number; learned: number };
  counts: { today: number; hard: number; all: number };
};

/** So'zlarni takrorlash turlari: tepada bugungisi, pastda xohlaganicha mashq */
export function WordsView({ courseSlug, courseTitle, progress, counts }: Props) {
  const t = useTranslations('wordReview');

  const modes = [
    { mode: 'hard', icon: 'solar:fire-bold', color: 'error.main', count: counts.hard },
    { mode: 'day', icon: 'solar:calendar-bold', color: 'info.main', count: null },
    { mode: 'all', icon: 'solar:notebook-bold', color: 'success.main', count: counts.all },
  ] as const;

  return (
    <DashboardContent maxWidth="sm">
      <Link
        component={RouterLink}
        href={paths.dashboard.course(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {courseTitle}
      </Link>

      <Typography variant="h4">{t('title')}</Typography>

      {!progress.total && (
        <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t('noWords')}</Typography>
      )}

      {progress.total > 0 && (
        <>
          <Typography variant="body2" sx={{ mt: 1, mb: 1 }}>
            {t('progress', progress)}
          </Typography>
          <LinearProgress
            color="success"
            variant="determinate"
            aria-label={t('progress', progress)}
            value={(progress.strong / progress.total) * 100}
          />

          <Card sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" component="h2">
              {t('today')}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, mb: 2, color: 'text.secondary' }}>
              {t(counts.today ? 'todayHint' : 'todayDone')}
            </Typography>
            {counts.today > 0 && (
              <Button
                fullWidth
                size="large"
                variant="contained"
                component={RouterLink}
                href={paths.dashboard.wordReview(courseSlug, 'today')}
              >
                {t('start', { count: counts.today })}
              </Button>
            )}
          </Card>

          <Typography variant="subtitle1" component="h2" sx={{ mt: 4, mb: 1.5 }}>
            {t('practice')}
          </Typography>

          <Stack spacing={1.5}>
            {modes.map(({ mode, icon, color, count }) => (
              <Card key={mode}>
                <CardActionArea
                  component={RouterLink}
                  href={paths.dashboard.wordReview(courseSlug, mode)}
                  disabled={count === 0}
                  sx={{ p: 2.5, gap: 2, display: 'flex', justifyContent: 'flex-start' }}
                >
                  <Iconify
                    width={28}
                    icon={icon}
                    sx={{ color: count === 0 ? 'text.disabled' : color }}
                  />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle1" component="h3">
                      {t(mode)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {t(mode === 'hard' && !count ? 'hardEmpty' : `${mode}Hint`)}
                    </Typography>
                  </Box>
                  {!!count && <Typography variant="subtitle1">{count}</Typography>}
                </CardActionArea>
              </Card>
            ))}
          </Stack>
        </>
      )}
    </DashboardContent>
  );
}
