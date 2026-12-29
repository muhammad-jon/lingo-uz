'use client';

import type { Roadmap, RoadmapDay } from 'src/server/queries/courses';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import LinearProgress from '@mui/material/LinearProgress';
import ListItemButton from '@mui/material/ListItemButton';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { ReminderCard } from '../reminder-card';

// ----------------------------------------------------------------------

type Props = {
  roadmap: Roadmap;
  streak: number;
  hasGrammar: boolean;
  mistakeCount: number;
  /** Bugungi me'yordan qolgani va o'tilgan so'zlar */
  words: { today: number; total: number };
};

export function RoadmapView({ roadmap, streak, hasGrammar, mistakeCount, words }: Props) {
  const t = useTranslations('course');

  const { slug, title, description, modules, days, completedDays, currentDay } = roadmap;

  const percent = days.length ? Math.round((completedDays / days.length) * 100) : 0;

  return (
    <DashboardContent maxWidth="md">
      <Typography variant="h4">{title}</Typography>

      <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>{description}</Typography>

      <Card sx={{ p: 3, mb: 4 }}>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle2">
            {t('progress', { done: completedDays, total: days.length, percent })}
          </Typography>

          <Typography variant="subtitle2">{t('streak', { count: streak })}</Typography>
        </Stack>

        <LinearProgress variant="determinate" value={percent} aria-label={t('progressLabel')} />

        {currentDay ? (
          <Button
            fullWidth
            size="large"
            variant="contained"
            component={RouterLink}
            href={paths.dashboard.day(slug, currentDay.slug)}
            sx={{ mt: 3 }}
          >
            {t(completedDays ? 'continue' : 'start', { number: currentDay.number })}
          </Button>
        ) : (
          <Typography variant="subtitle1" sx={{ mt: 3, textAlign: 'center' }}>
            {t('finished')}
          </Typography>
        )}
      </Card>

      {words.total > 0 && (
        <Button
          fullWidth
          size="large"
          color="primary"
          variant="soft"
          component={RouterLink}
          href={paths.dashboard.words(slug)}
          startIcon={
            <Iconify icon={words.today ? 'solar:notebook-bold' : 'solar:check-circle-bold'} />
          }
          sx={{ mb: 2 }}
        >
          {words.today ? t('words', { count: words.today }) : t('wordsDone')}
        </Button>
      )}

      {mistakeCount > 0 && (
        <Button
          fullWidth
          size="large"
          color="warning"
          variant="soft"
          component={RouterLink}
          href={paths.dashboard.mistakes(slug)}
          startIcon={<Iconify icon="solar:restart-bold" />}
          sx={{ mb: 2 }}
        >
          {t('mistakes', { count: mistakeCount })}
        </Button>
      )}

      {hasGrammar && (
        <Button
          fullWidth
          size="large"
          variant="outlined"
          component={RouterLink}
          href={paths.dashboard.grammar(slug)}
          startIcon={<Iconify icon="solar:notes-bold" />}
          sx={{ mb: 4 }}
        >
          {t('grammar')}
        </Button>
      )}

      <ReminderCard />

      <Stack spacing={3}>
        {modules.map((module) => (
          <Card key={module.id}>
            <Box sx={{ p: 3, pb: 1 }}>
              <Typography variant="h6" component="h2">
                {module.title}
              </Typography>

              {module.description && (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {module.description}
                </Typography>
              )}
            </Box>

            <List>
              {module.days.map((day) => (
                <DayRow
                  key={day.id}
                  day={day}
                  current={day.id === currentDay?.id}
                  href={paths.dashboard.day(slug, day.slug)}
                />
              ))}
            </List>
          </Card>
        ))}
      </Stack>
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

type DayRowProps = {
  day: RoadmapDay;
  current: boolean;
  href: string;
};

function DayRow({ day, current, href }: DayRowProps) {
  const t = useTranslations('course');

  return (
    <ListItemButton component={RouterLink} href={href} selected={current} sx={{ px: 3, gap: 2 }}>
      <Iconify
        width={24}
        icon={day.done ? 'eva:checkmark-circle-2-fill' : 'eva:radio-button-off-fill'}
        sx={{ color: day.done ? 'success.main' : 'text.disabled' }}
      />

      <ListItemText
        primary={t('dayTitle', { number: day.number, title: day.title })}
        secondary={[t('minutes', { count: day.minutes }), day.done && t('done')]
          .filter(Boolean)
          .join(' · ')}
      />

      {current && <Label color="primary">{t('next')}</Label>}
    </ListItemButton>
  );
}
