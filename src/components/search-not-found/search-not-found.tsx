import type { BoxProps } from '@mui/material/Box';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type SearchNotFoundProps = BoxProps & {
  query?: string;
};

export function SearchNotFound({ query, sx, ...other }: SearchNotFoundProps) {
  const t = useTranslations('search');

  if (!query) {
    return (
      <Typography variant="body2" sx={sx}>
        {t('enterKeywords')}
      </Typography>
    );
  }

  return (
    <Box sx={{ textAlign: 'center', borderRadius: 1.5, ...sx }} {...other}>
      <Box sx={{ mb: 1, typography: 'h6' }}>{t('notFound')}</Box>

      <Typography variant="body2">{t('noResults', { query })}</Typography>
    </Box>
  );
}
