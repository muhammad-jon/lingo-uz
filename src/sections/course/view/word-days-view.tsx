'use client';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  days: { slug: string; number: number; title: string; total: number; strong: number }[];
};

export function WordDaysView({ courseSlug, days }: Props) {
  const t = useTranslations('wordReview');

  const tCourse = useTranslations('course');

  return (
    <DashboardContent maxWidth="sm">
      <Link
        component={RouterLink}
        href={paths.dashboard.words(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {t('title')}
      </Link>

      <Typography variant="h4">{t('day')}</Typography>

      <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
        {t(days.length ? 'chooseDay' : 'noWords')}
      </Typography>

      <Stack spacing={1}>
        {days.map(({ slug, number, title, total, strong }) => (
          <Card key={slug}>
            <CardActionArea
              component={RouterLink}
              href={paths.dashboard.wordReview(courseSlug, 'day', slug)}
              sx={{ px: 2.5, py: 2, gap: 2, display: 'flex', justifyContent: 'flex-start' }}
            >
              <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                <Typography variant="subtitle2" component="h2">
                  {tCourse('dayTitle', { number, title })}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t('dayCount', { total, strong })}
                </Typography>
              </Box>
              {strong === total && (
                <Iconify icon="solar:check-circle-bold" sx={{ color: 'success.main' }} />
              )}
            </CardActionArea>
          </Card>
        ))}
      </Stack>
    </DashboardContent>
  );
}
