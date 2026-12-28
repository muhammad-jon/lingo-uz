'use client';

import type { CourseSummary } from 'src/server/queries/courses';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import LinearProgress from '@mui/material/LinearProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

// ----------------------------------------------------------------------

type Props = {
  courses: CourseSummary[];
};

export function CourseListView({ courses }: Props) {
  const t = useTranslations('course');

  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        {t('title')}
      </Typography>

      {!courses.length && <Alert severity="info">{t('empty')}</Alert>}

      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{ xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
      >
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </Box>
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

function CourseCard({ course }: { course: CourseSummary }) {
  const t = useTranslations('course');

  const { slug, title, description, totalDays, completedDays } = course;

  const percent = totalDays ? Math.round((completedDays / totalDays) * 100) : 0;

  return (
    <Card>
      <CardActionArea
        component={RouterLink}
        href={paths.dashboard.course(slug)}
        sx={{ p: 3, height: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Typography variant="h6">{title}</Typography>

        <Typography variant="body2" sx={{ mt: 1, mb: 3, flexGrow: 1, color: 'text.secondary' }}>
          {description}
        </Typography>

        <LinearProgress variant="determinate" value={percent} aria-label={t('progressLabel')} />

        <Typography variant="caption" sx={{ mt: 1, color: 'text.secondary' }}>
          {t('progress', { done: completedDays, total: totalDays, percent })}
        </Typography>
      </CardActionArea>
    </Card>
  );
}
