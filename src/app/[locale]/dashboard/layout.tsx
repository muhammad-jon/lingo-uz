import { requireUser } from 'src/server/current-user';
import { DashboardLayout } from 'src/layouts/dashboard';

import { UserProvider } from 'src/auth/user-context';
import { TelegramAccountSync } from 'src/auth/telegram-account-sync';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default async function Layout({ children }: Props) {
  const user = await requireUser();

  return (
    <UserProvider value={user}>
      <TelegramAccountSync />
      <DashboardLayout>{children}</DashboardLayout>
    </UserProvider>
  );
}
