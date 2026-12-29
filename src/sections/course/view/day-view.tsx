'use client';

import type { Goal } from 'src/server/current-user';
import type { Words } from 'src/server/content/format';
import type { DueWord } from 'src/server/words/queries';
import type { DayResult } from 'src/server/actions/progress';
import type { DayItem, RoadmapDay } from 'src/server/queries/courses';

import { useTranslations } from 'next-intl';
import { Fragment, useState, useTransition } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { setGoal } from 'src/server/actions/goal';
import { DashboardContent } from 'src/layouts/dashboard';
import { setDayDone } from 'src/server/actions/progress';
import { setItemDone } from 'src/server/actions/item-mark';

import { Iconify } from 'src/components/iconify';

import { stop } from '../audio/player';
import { GoalSwitch } from '../goal-switch';
import { DayItemCard } from '../day-item-card';
import { DayReviewCard } from '../day-review-card';
import { DayCelebration } from '../day-celebration';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  day: RoadmapDay;
  nextDay: RoadmapDay | null;
  items: DayItem[];
  doneItems: string[];
  /** Dars boshida takrorlanadigan eski so'zlar */
  reviewWords: DueWord[];
  /** Faqat haftaning oxirgi (nazorat) kunida */
  week?: RoadmapDay[];
  goal: Goal;
};

export function DayView({
  courseSlug,
  courseTitle,
  day,
  nextDay,
  items: allItems,
  doneItems: savedDoneItems,
  reviewWords: savedReviewWords,
  week,
  goal: savedGoal,
}: Props) {
  const t = useTranslations('day');

  const tCourse = useTranslations('course');

  const [pending, startTransition] = useTransition();

  const [failed, setFailed] = useState(false);

  /** Kun hozir tugatildi: bayram oynasi */
  const [result, setResult] = useState<DayResult | null>(null);

  const [goal, setGoalState] = useState(savedGoal);

  const items = allItems.filter((item) => !item.goal || item.goal === goal);

  const [doneItems, setDoneItems] = useState(savedDoneItems);

  const [markFailed, setMarkFailed] = useState(false);

  const required = items.filter((item) => item.minutes !== null);
  const doneCount = required.filter((item) => doneItems.includes(item.key)).length;

  // Belgi qo'yilganda sahifa yangilanadi: boshlangan takrorlash yo'qolmasin
  const [reviewWords] = useState(savedReviewWords);

  // Dars o'rtasidan davom etsa, takrorlash yo'lni to'smasin
  const [reviewOpen, setReviewOpen] = useState(
    reviewWords.length > 0 && !required.some((item) => doneItems.includes(item.key))
  );

  // Birdaniga bitta bo'lim ochiq: uzun dars ko'zni qo'rqitmasin
  const [openItems, setOpenItems] = useState(() =>
    required
      .filter((item) => !doneItems.includes(item.key))
      .slice(0, reviewOpen ? 0 : 1)
      .map((item) => item.key)
  );

  const [focusedItem, setFocusedItem] = useState<string>();

  const handleToggle = (key: string) => {
    setFocusedItem(undefined);
    setOpenItems((current) =>
      current.includes(key) ? current.filter((other) => other !== key) : [...current, key]
    );
  };

  const handleItem = async (key: string, done: boolean) => {
    if (done === doneItems.includes(key)) return;
    const update = (value: boolean) =>
      setDoneItems((current) =>
        value ? [...current, key] : current.filter((other) => other !== key)
      );

    update(done);
    setMarkFailed(false);
    try {
      await setItemDone(day.id, key, done);
    } catch {
      update(!done);
      setMarkFailed(true);
    }
  };

  const handleNext = (item: DayItem) => {
    handleItem(item.key, true);
    stop();

    const left = required.filter(
      (other) => other.key !== item.key && !doneItems.includes(other.key)
    );
    // Avval pastdagisi, keyin o'tkazib yuborilgani
    const next = left.find((other) => items.indexOf(other) > items.indexOf(item)) ?? left[0];

    setOpenItems((current) => [
      ...current.filter((key) => key !== item.key && key !== next?.key),
      ...(next ? [next.key] : []),
    ]);
    setFocusedItem(next?.key);
  };

  const handleReviewNext = () => {
    setReviewOpen(false);
    stop();

    const next = required.find((item) => !doneItems.includes(item.key));
    if (!next) return;
    setOpenItems((current) => (current.includes(next.key) ? current : [...current, next.key]));
    setFocusedItem(next.key);
  };

  const weekLinks = week?.map(({ slug, title }) => ({
    title,
    href: paths.dashboard.day(courseSlug, slug),
  }));

  const wordCount = items
    .filter((item) => item.type === 'words')
    .map((item) => item.data as Words)
    .reduce((sum, data) => sum + (data.vocab ? data.words.length : 0), 0);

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
        stop();
        setResult(await setDayDone(courseSlug, day.slug, done));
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

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          {t('itemsProgress', { done: doneCount, total: required.length })}
        </Typography>
        <LinearProgress
          variant="determinate"
          value={required.length ? (doneCount / required.length) * 100 : 0}
          aria-label={t('itemsProgress', { done: doneCount, total: required.length })}
        />
      </Box>

      <Stack spacing={3}>
        {reviewWords.length > 0 && (
          <DayReviewCard
            courseSlug={courseSlug}
            words={reviewWords}
            open={reviewOpen}
            onToggle={() => setReviewOpen(!reviewOpen)}
            onNext={handleReviewNext}
          />
        )}
        {items.map((item) => (
          <Fragment key={item.id}>
            {item === firstGoalItem && (
              <GoalSwitch goal={goal} disabled={pending} onChange={handleGoal} />
            )}
            <DayItemCard
              item={item}
              week={weekLinks}
              done={doneItems.includes(item.key)}
              open={openItems.includes(item.key)}
              focused={focusedItem === item.key}
              onToggle={() => handleToggle(item.key)}
              onDone={() => handleItem(item.key, true)}
              onUndo={() => handleItem(item.key, false)}
              onNext={() => handleNext(item)}
            />
          </Fragment>
        ))}
      </Stack>

      <Snackbar
        open={markFailed}
        autoHideDuration={6000}
        onClose={() => setMarkFailed(false)}
        message={t('markError')}
      />

      <DayCelebration
        result={result}
        dayNumber={day.number}
        wordCount={wordCount}
        weekDone={!!week}
        courseHref={paths.dashboard.course(courseSlug)}
        next={
          nextDay && {
            title: nextDay.title,
            href: paths.dashboard.day(courseSlug, nextDay.slug),
          }
        }
        onClose={() => setResult(null)}
      />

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

        {day.done && wordCount > 0 && (
          <Button
            size="large"
            color="inherit"
            component={RouterLink}
            href={paths.dashboard.wordReview(courseSlug, 'day', day.slug)}
            startIcon={<Iconify icon="solar:notebook-bold" />}
          >
            {t('dayWords')}
          </Button>
        )}
      </Stack>
    </DashboardContent>
  );
}
