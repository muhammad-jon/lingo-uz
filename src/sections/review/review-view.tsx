'use client';

import type { ReviewItem } from 'src/server/review/entries';
import type { ReviewDay, ReviewMark, ReviewWeek } from 'src/server/review/queries';

import { useTranslations } from 'next-intl';
import { useRef, useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import Snackbar from '@mui/material/Snackbar';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import LinearProgress from '@mui/material/LinearProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { saveReview } from 'src/server/review/actions';

import { ReviewEntryCard } from './review-entry-card';

// ----------------------------------------------------------------------

type Props = {
  secret: string;
  week: ReviewWeek;
  questions: Record<string, string[]>;
};

type Marks = ReviewWeek['marks'];
type Filter = 'all' | 'todo' | 'errors';

const getKeys = (items: ReviewItem[]) =>
  Array.from(new Set(items.flatMap((item) => item.entries.map((entry) => entry.key))));

const withoutUzbek = (days: ReviewDay[]) =>
  days.map((day) => ({
    ...day,
    items: day.items.map((item) => ({ ...item, entries: item.entries.filter((e) => !e.uzbek) })),
  }));

export function ReviewView({ secret, week, questions }: Props) {
  const t = useTranslations('review');

  const [showUzbek, setShowUzbek] = useState(false);

  const days = showUzbek ? week.days : withoutUzbek(week.days);

  const [marks, setMarks] = useState<Marks>(week.marks);

  const [filter, setFilter] = useState<Filter>('all');

  const [failed, setFailed] = useState(false);

  // «Tekshirilmagan» ro'yxatida belgi qo'yilgan qator darrov yo'qolib, izoh maydonini yopmasin
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const isDone = (key: string) => key in marks;

  const [daySlug, setDaySlug] = useState(
    () => (days.find((day) => getKeys(day.items).some((key) => !week.marks[key])) ?? days[0]).slug
  );

  // Bir qator ketma-ket bosilsa, so'rovlar bosilgan tartibda yozilsin
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const handleSave = useCallback(
    (keys: string[], mark: ReviewMark | null) => {
      const save = queue.current.then(async () => {
        try {
          await saveReview(secret, week.number, keys, mark);
          setMarks((current) => {
            const next = { ...current };
            keys.forEach((key) => {
              if (mark) next[key] = { ...mark, note: mark.note.trim() };
              else delete next[key];
            });
            return next;
          });
          return true;
        } catch {
          setFailed(true);
          return false;
        }
      });
      queue.current = save;
      return save;
    },
    [secret, week.number]
  );

  const handleFilter = (value: Filter | null) => {
    if (!value) return;
    setFilter(value);
    setHidden(new Set(Object.keys(marks)));
  };

  const allKeys = getKeys(days.flatMap((day) => day.items));
  const doneCount = allKeys.filter(isDone).length;
  const errorCount = Object.values(marks).filter((mark) => mark.status === 'error').length;

  // Xatolar butun hafta bo'yicha bir ro'yxatda
  const visibleDays = filter === 'errors' ? week.days : days.filter((day) => day.slug === daySlug);

  const isVisible = (key: string) =>
    filter === 'all' ||
    (filter === 'todo' && !hidden.has(key)) ||
    (filter === 'errors' && marks[key]?.status === 'error');

  const sections = visibleDays
    .map((day) => ({
      ...day,
      items: day.items
        .map((item) => ({ ...item, entries: item.entries.filter(({ key }) => isVisible(key)) }))
        .filter((item) => item.entries.length),
    }))
    .filter((day) => day.items.length);

  return (
    <Container maxWidth="md" sx={{ pt: 2, pb: 10 }}>
      <Typography variant="h4">{week.title}</Typography>
      <Typography sx={{ mt: 1 }}>{t('intro')}</Typography>
      <FormControlLabel
        sx={{ mt: 1 }}
        label={t('showUzbek')}
        control={
          <Switch checked={showUzbek} onChange={(event) => setShowUzbek(event.target.checked)} />
        }
      />

      <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>
        {t('progress', { done: doneCount, total: allKeys.length })}
      </Typography>
      <LinearProgress
        color="success"
        variant="determinate"
        aria-label={t('progress', { done: doneCount, total: allKeys.length })}
        value={(doneCount / Math.max(allKeys.length, 1)) * 100}
      />

      <ToggleButtonGroup
        exclusive
        fullWidth
        size="small"
        value={filter}
        onChange={(_, value) => handleFilter(value)}
        sx={{ mt: 3 }}
      >
        <ToggleButton value="all">{t('filterAll')}</ToggleButton>
        <ToggleButton value="todo">{t('filterTodo')}</ToggleButton>
        <ToggleButton value="errors">{t('filterErrors', { count: errorCount })}</ToggleButton>
      </ToggleButtonGroup>

      {filter !== 'errors' && (
        <Box sx={{ mt: 2, gap: 1, display: 'flex', flexWrap: 'wrap' }}>
          {days.map((day) => {
            const keys = getKeys(day.items);
            const done = keys.filter(isDone).length;
            const active = day.slug === daySlug;

            return (
              <Chip
                key={day.slug}
                aria-pressed={active}
                variant={active ? 'filled' : 'outlined'}
                color={done === keys.length ? 'success' : 'default'}
                label={`${t('day', { number: day.number })} · ${done}/${keys.length}`}
                onClick={() => {
                  setDaySlug(day.slug);
                  setHidden(new Set(Object.keys(marks)));
                }}
              />
            );
          })}
        </Box>
      )}

      {!sections.length && (
        <Typography sx={{ mt: 4, color: 'text.secondary' }}>{t('empty')}</Typography>
      )}

      {sections.map((day) => (
        <Box key={day.slug} component="section" sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2">
            {t('day', { number: day.number })}. {day.title}
          </Typography>

          {filter !== 'errors' && questions[day.slug] && (
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="subtitle2">{t('questions')}</Typography>
              <Box component="ul" lang="ru" sx={{ m: 0, pl: 2.5, listStyle: 'disc' }}>
                {questions[day.slug].map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </Box>
            </Alert>
          )}

          <Stack spacing={3} sx={{ mt: 2 }}>
            {day.items.map((item, index) => {
              const rest = getKeys([item]).filter((key) => !isDone(key));

              return (
                <Card key={`${item.title}-${index}`} sx={{ p: { xs: 2, sm: 3 } }}>
                  <Typography variant="h6" component="h3">
                    {item.title}
                  </Typography>

                  <Box component="ul" sx={{ p: 0, m: 0, mt: 1, listStyle: 'none' }}>
                    {item.entries.map((entry, entryIndex) => (
                      <ReviewEntryCard
                        key={`${entry.key}-${entryIndex}`}
                        entry={entry}
                        mark={marks[entry.key]}
                        onSave={handleSave}
                      />
                    ))}
                  </Box>

                  {rest.length > 1 && (
                    <Button
                      color="success"
                      variant="soft"
                      onClick={() => handleSave(rest, { status: 'ok', note: '' })}
                      sx={{ mt: 2 }}
                    >
                      {t('allOk', { count: rest.length })}
                    </Button>
                  )}
                </Card>
              );
            })}
          </Stack>
        </Box>
      ))}

      <Snackbar open={failed} autoHideDuration={6000} onClose={() => setFailed(false)}>
        <Alert severity="error" variant="filled" onClose={() => setFailed(false)}>
          {t('saveError')}
        </Alert>
      </Snackbar>
    </Container>
  );
}
