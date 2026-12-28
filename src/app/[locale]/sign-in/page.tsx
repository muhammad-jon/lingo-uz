import { getLocale, getTranslations } from 'next-intl/server';

import { CONFIG } from 'src/config-global';
import { redirect } from 'src/i18n/navigation';
import { SimpleLayout } from 'src/layouts/simple';
import { getCurrentUser } from 'src/server/current-user';

import { TelegramSignInView } from 'src/sections/auth/telegram-sign-in-view';

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const t = await getTranslations('signIn');

  return { title: `${t('metaTitle')} - ${CONFIG.site.name}` };
}

export const dynamic = 'force-dynamic';

export default async function Page() {
  if (await getCurrentUser()) redirect({ href: '/dashboard', locale: await getLocale() });

  return (
    <SimpleLayout content={{ compact: true }}>
      <TelegramSignInView />
    </SimpleLayout>
  );
}
