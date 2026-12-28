import type { ButtonProps } from '@mui/material/Button';

import { useTranslations } from 'next-intl';

import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

export function SignInButton({ sx, ...other }: ButtonProps) {
  const t = useTranslations('signIn');

  return (
    <Button component={RouterLink} href={paths.signIn} variant="outlined" sx={sx} {...other}>
      {t('metaTitle')}
    </Button>
  );
}
