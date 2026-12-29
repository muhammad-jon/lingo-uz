'use client';

import type { Results } from 'src/server/answers/queries';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';
import { correctAnswer } from 'src/server/content/check-answer';

import { Label } from 'src/components/label';

// ----------------------------------------------------------------------

// Barcha tillarda bir xil: 29.12, 10:47
const DATE = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Tashkent',
});

export function ResultsView({ results }: { results: Results }) {
  const t = useTranslations('results');

  const tCourse = useTranslations('course');

  const { learners, hardQuestions, totalDays } = results;

  return (
    <DashboardContent maxWidth="md">
      <Typography variant="h4">{t('title')}</Typography>

      <Typography variant="h6" component="h2" sx={{ mt: 4, mb: 1 }}>
        {t('learners', { count: learners.length })}
      </Typography>

      <Card>
        {learners.map((learner) => (
          <Box
            key={learner.id}
            sx={{ p: 2.5, borderBottom: (theme) => `1px dashed ${theme.vars.palette.divider}` }}
          >
            <Stack direction="row" spacing={2} justifyContent="space-between">
              <Typography variant="subtitle1">{learner.name}</Typography>
              <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
                {learner.completedDays} / {totalDays}
              </Typography>
            </Stack>

            <Typography variant="body2">
              {learner.currentDay
                ? t('stoppedAt', { day: tCourse('dayTitle', learner.currentDay) })
                : tCourse('finished')}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {[
                learner.accuracy === null
                  ? t('noAnswers')
                  : t('accuracy', { percent: learner.accuracy }),
                learner.lastActiveAt
                  ? t('lastActive', {
                      date: DATE.format(learner.lastActiveAt),
                    })
                  : t('neverActive'),
              ].join(' · ')}
            </Typography>
          </Box>
        ))}
      </Card>

      <Typography variant="h6" component="h2" sx={{ mt: 5 }}>
        {t('hard')}
      </Typography>

      <Typography variant="body2" sx={{ mt: 0.5, mb: 2, color: 'text.secondary' }}>
        {t(hardQuestions.length ? 'hardHint' : 'hardEmpty')}
      </Typography>

      <Stack spacing={2}>
        {hardQuestions.map(({ dayId, questionKey, question, day, wrong, total, wrongAnswers }) => (
          <Card key={`${dayId}-${questionKey}`} sx={{ p: 2.5 }}>
            <Stack direction="row" spacing={2} justifyContent="space-between">
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {tCourse('dayTitle', day)}
              </Typography>
              <Label color={wrong / total >= 0.5 ? 'error' : 'warning'} sx={{ flexShrink: 0 }}>
                {t('wrong', { wrong, total })}
              </Label>
            </Stack>

            <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
              {question.question}
            </Typography>
            <Typography variant="body2" sx={{ color: 'success.dark' }}>
              {t('correct', { answer: correctAnswer(question) })}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('wrongAnswers', {
                answers: wrongAnswers
                  .map(({ answer, count }) => `«${answer}» (${count})`)
                  .join(', '),
              })}
            </Typography>
          </Card>
        ))}
      </Stack>
    </DashboardContent>
  );
}
