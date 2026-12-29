'use client';

import type { FeedbackRow } from 'src/server/feedback/queries';

import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';
import { updateFeedback } from 'src/server/feedback/actions';
import { FEEDBACK_STATUSES } from 'src/server/feedback/status';

import { Iconify } from 'src/components/iconify';

import { STATUS_ICONS } from './feedback-status';

// ----------------------------------------------------------------------

// Barcha tillarda bir xil: 29.12, 10:47
const DATE = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Tashkent',
});

const FILTERS = ['all', ...FEEDBACK_STATUSES] as const;

export function FeedbackView({ items }: { items: FeedbackRow[] }) {
  const t = useTranslations('feedback');

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');

  const [failed, setFailed] = useState(false);

  const [pending, startTransition] = useTransition();

  const byFilter = (value: typeof filter) =>
    value === 'all' ? items : items.filter(({ status }) => status === value);

  const handleUpdate = (...args: Parameters<typeof updateFeedback>) =>
    startTransition(async () => {
      try {
        setFailed(false);
        await updateFeedback(...args);
      } catch {
        setFailed(true);
      }
    });

  const shown = byFilter(filter);

  return (
    <DashboardContent maxWidth="md">
      <Typography variant="h4">{t('adminTitle')}</Typography>

      <Box sx={{ my: 3, gap: 1, display: 'flex', flexWrap: 'wrap' }}>
        {FILTERS.map((value) => (
          <Chip
            key={value}
            label={`${t(value)} · ${byFilter(value).length}`}
            aria-pressed={value === filter}
            color={value === filter ? 'primary' : 'default'}
            variant={value === filter ? 'filled' : 'outlined'}
            onClick={() => setFilter(value)}
          />
        ))}
      </Box>

      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t('error')}
        </Alert>
      )}

      {!shown.length && <Typography sx={{ color: 'text.secondary' }}>{t('adminEmpty')}</Typography>}

      <Stack spacing={2}>
        {shown.map((row) => (
          <Card key={row.id} component="article" sx={{ p: 2.5 }}>
            <Link
              component={RouterLink}
              href={paths.dashboard.day(row.courseSlug, row.daySlug)}
              variant="subtitle2"
            >
              {row.day} → {row.item}
            </Link>

            <Typography sx={{ my: 1, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
              {row.note}
            </Typography>

            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {row.author} · {DATE.format(row.createdAt)}
              {row.hidden && ` · ${t('hidden')}`}
            </Typography>

            <Box sx={{ mt: 1.5, gap: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
              {FEEDBACK_STATUSES.map((status) => (
                <Chip
                  key={status}
                  size="small"
                  label={t(status)}
                  disabled={pending}
                  aria-pressed={status === row.status}
                  variant={status === row.status ? 'soft' : 'outlined'}
                  icon={
                    <Iconify
                      width={16}
                      icon={STATUS_ICONS[status].icon}
                      sx={{ '&&': { color: STATUS_ICONS[status].color } }}
                    />
                  }
                  onClick={() => handleUpdate(row.id, { status })}
                />
              ))}
              <Button
                size="small"
                color="inherit"
                disabled={pending}
                onClick={() => handleUpdate(row.id, { hidden: !row.hidden })}
                sx={{ ml: 'auto' }}
              >
                {t(row.hidden ? 'unhide' : 'hide')}
              </Button>
            </Box>
          </Card>
        ))}
      </Stack>
    </DashboardContent>
  );
}
