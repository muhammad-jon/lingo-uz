type TelegramWebApp = {
  initData: string;
  initDataUnsafe: { user?: { id: number } };
  ready: () => void;
  expand: () => void;
};

/** Sayt Telegram ichida ochilgan bo'lsa Mini App obyektini qaytaradi. */
export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') return null;

  const webApp = (window as { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;

  return webApp?.initData ? webApp : null;
}

export async function postAuth<T>(path: 'webapp' | 'start' | 'status', body?: object): Promise<T> {
  const res = await fetch(`/api/auth/telegram/${path}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });

  if (!res.ok) throw new Error(`Auth ${path}: ${res.status}`);

  return res.json();
}
