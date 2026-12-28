import { useTranslations } from 'next-intl';

import Button from '@mui/material/Button';

import { signOut } from 'src/server/auth/actions';

// ----------------------------------------------------------------------

export function SignOutButton() {
  const t = useTranslations('account');

  return (
    <form action={signOut}>
      <Button fullWidth type="submit" variant="soft" size="large" color="error">
        {t('signOut')}
      </Button>
    </form>
  );
}
