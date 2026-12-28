'use client';

import { useTranslations } from 'next-intl';

import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { SimpleLayout } from 'src/layouts/simple';

// ----------------------------------------------------------------------

export default function ErrorPage() {
  const t = useTranslations('error');

  return (
    <SimpleLayout content={{ compact: true }}>
      <Typography variant="h4">{t('title')}</Typography>

      <Typography sx={{ my: 3, color: 'text.secondary' }}>{t('description')}</Typography>

      <Button variant="contained" onClick={() => window.location.reload()}>
        {t('reload')}
      </Button>
    </SimpleLayout>
  );
}
