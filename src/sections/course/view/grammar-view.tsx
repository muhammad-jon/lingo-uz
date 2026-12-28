'use client';

import type { Words } from 'src/server/content/format';
import type { GrammarRule, GrammarSection } from 'src/server/queries/courses';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { DayWords } from '../day-words';
import { ItemMarkdown } from '../item-markdown';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  sections: GrammarSection[];
};

export function GrammarView({ courseSlug, courseTitle, sections }: Props) {
  const t = useTranslations('course');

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

      <Typography variant="h4">{t('grammar')}</Typography>

      <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>{t('grammarHint')}</Typography>

      <Stack spacing={4}>
        {sections.map((section) => (
          <Box key={section.id} component="section">
            <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
              {section.title}
            </Typography>

            {section.rules.map((rule) => (
              <Rule key={rule.id} rule={rule} courseSlug={courseSlug} />
            ))}
          </Box>
        ))}
      </Stack>
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

function Rule({ rule, courseSlug }: { rule: GrammarRule; courseSlug: string }) {
  const t = useTranslations('course');

  const { title, body, data, day } = rule;

  return (
    <Accordion TransitionProps={{ unmountOnExit: true }}>
      <AccordionSummary expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}>
        <div>
          <Typography variant="subtitle1">{title}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('dayNumber', { number: day.number })} · {t(day.done ? 'done' : 'notDone')}
          </Typography>
        </div>
      </AccordionSummary>

      <AccordionDetails>
        <ItemMarkdown>{body}</ItemMarkdown>

        {/* Bu yerda mashq emas, ma'lumot: javoblar ochiq turadi */}
        {data !== null && <DayWords data={{ ...(data as Words), hide: 'none' }} />}

        <Link
          component={RouterLink}
          href={paths.dashboard.day(courseSlug, day.slug)}
          variant="subtitle2"
          sx={{ mt: 2, display: 'inline-block' }}
        >
          {t('openLesson', { number: day.number })} →
        </Link>
      </AccordionDetails>
    </Accordion>
  );
}
