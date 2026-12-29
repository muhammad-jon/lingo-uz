'use client';

import type { Goal } from 'src/server/current-user';
import type { DayItem, RoadmapDay } from 'src/server/queries/courses';

import { useTranslations } from 'next-intl';
import { Fragment, useState, useTransition } from 'react';

import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { setGoal } from 'src/server/actions/goal';
import { DashboardContent } from 'src/layouts/dashboard';
import { setDayDone } from 'src/server/actions/progress';

import { GoalSwitch } from '../goal-switch';
import { DayItemCard } from '../day-item-card';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  day: RoadmapDay;
  nextDay: RoadmapDay | null;
  items: DayItem[];
  notebookDone: boolean;
  goal: Goal;
};

export function DayView({
  courseSlug,
  courseTitle,
  day,
  nextDay,
  items: allItems,
  notebookDone,
  goal: savedGoal,
}: Props) {
  const t = useTranslations('day');

  const tCourse = useTranslations('course');

  const router = useRouter();

  const [pending, startTransition] = useTransition();

  const [failed, setFailed] = useState(false);

  const [goal, setGoalState] = useState(savedGoal);

  const items = allItems.filter((item) => !item.goal || item.goal === goal);

  const firstGoalItem = items.find((item) => item.goal);

  const handleGoal = (value: Goal) => {
    setGoalState(value);
    startTransition(async () => {
      setFailed(false);
      try {
        await setGoal(value);
      } catch {
        setGoalState(goal);
        setFailed(true);
      }
    });
  };

  const coreMinutes = items
    .filter((item) => item.core)
    .reduce((sum, item) => sum + (item.minutes ?? 0), 0);

  const save = (done: boolean) =>
    startTransition(async () => {
      setFailed(false);
      try {
        await setDayDone(courseSlug, day.slug, done);
        if (done) router.push(paths.dashboard.course(courseSlug));
      } catch {
        setFailed(true);
      }
    });

  return (
    <DashboardContent maxWidth="md">
      <Link
        component={RouterLink}
        href={paths.dashboard.course(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {courseTitle}
      </Link>

      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        {tCourse('dayNumber', { number: day.number })} ·{' '}
        {tCourse('minutes', { count: day.minutes })}
      </Typography>

      <Typography variant="h4">{day.title}</Typography>

      <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>{day.summary}</Typography>

      {coreMinutes > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          {t('coreHint', { count: coreMinutes })}
        </Alert>
      )}

      <Stack spacing={3}>
        {items.map((item) => (
          <Fragment key={item.id}>
            {item === firstGoalItem && (
              <GoalSwitch goal={goal} disabled={pending} onChange={handleGoal} />
            )}
            <DayItemCard item={item} notebookDone={notebookDone} />
          </Fragment>
        ))}
      </Stack>

      {failed && (
        <Alert severity="error" sx={{ mt: 3 }}>
          {t('saveError')}
        </Alert>
      )}

      <Stack spacing={1.5} sx={{ mt: 4 }}>
        <Button
          size="large"
          color={day.done ? 'inherit' : 'primary'}
          variant={day.done ? 'outlined' : 'contained'}
          disabled={pending}
          onClick={() => save(!day.done)}
        >
          {day.done ? t('undo') : t('finish')}
        </Button>

        {day.done && nextDay && (
          <Button
            size="large"
            variant="contained"
            component={RouterLink}
            href={paths.dashboard.day(courseSlug, nextDay.slug)}
          >
            {t('nextDay')}
          </Button>
        )}
      </Stack>
    </DashboardContent>
  );
}
