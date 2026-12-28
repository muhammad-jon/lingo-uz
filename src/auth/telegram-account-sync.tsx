'use client';

import { useEffect } from 'react';

import { useUser } from './user-context';
import { postAuth, getTelegramWebApp } from './telegram-web-app';

// ----------------------------------------------------------------------

/** Telegram'da akkaunt almashtirilgan bo'lsa, eski sessiya o'rniga yangisini ochadi. */
export function TelegramAccountSync() {
  const { telegramId } = useUser();

  useEffect(() => {
    const webApp = getTelegramWebApp();
    if (!webApp) return;

    webApp.ready();
    webApp.expand();

    if (webApp.initDataUnsafe.user?.id !== telegramId) {
      postAuth('webapp', { initData: webApp.initData })
        .then(() => window.location.reload())
        .catch(console.error);
    }
  }, [telegramId]);

  return null;
}
