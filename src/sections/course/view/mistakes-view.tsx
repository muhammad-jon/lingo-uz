'use client';

import type { DayMistakes } from 'src/server/answers/queries';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { DayQuiz } from '../day-quiz';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  mistakes: DayMistakes[];
};

export function MistakesView({ courseSlug, courseTitle, mistakes: initial }: Props) {
  const t = useTranslations('mistakes');

  const tCourse = useTranslations('course');

  // To'g'ri javob berilgan savol izohi o'qilguncha ekranda tursin
  const [mistakes] = useState(initial);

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

      <Typography variant="h4">{t('title')}</Typography>

      <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
        {t(mistakes.length ? 'hint' : 'empty')}
      </Typography>

      <Stack spacing={3}>
        {mistakes.map(({ day, questions }) => (
          <Card key={day.id} component="section" sx={{ p: { xs: 2.5, md: 3 } }}>
            <Typography variant="h6" component="h2">
              {tCourse('dayTitle', { number: day.number, title: day.title })}
            </Typography>
            <Link
              component={RouterLink}
              href={paths.dashboard.day(courseSlug, day.slug)}
              variant="body2"
            >
              {tCourse('openLesson', { number: day.number })} →
            </Link>

            <DayQuiz dayId={day.id} questions={questions} />
          </Card>
        ))}
      </Stack>
    </DashboardContent>
  );
}
