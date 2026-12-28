import { createHmac, timingSafeEqual } from 'crypto';

// ----------------------------------------------------------------------

export type TelegramUser = {
  id: number;
  first_name: string;
  last_name?: string;
  photo_url?: string;
};

const MAX_AGE_SECONDS = 60 * 60;
const CLOCK_SKEW_SECONDS = 60;

const hmac = (key: string | Buffer, message: string) =>
  createHmac('sha256', key).update(message).digest();

/**
 * Mini App `initData` imzosini tekshiradi.
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
export function verifyInitData(
  initData: string,
  botToken: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): TelegramUser | null {
  const params = new URLSearchParams(initData);

  const hash = params.get('hash');
  if (!hash || !/^[0-9a-f]{64}$/.test(hash)) return null;
  params.delete('hash');

  const checkString = Array.from(params.entries())
    .map(([key, value]) => `${key}=${value}`)
    .sort()
    .join('\n');

  const expected = hmac(hmac('WebAppData', botToken), checkString);
  if (!timingSafeEqual(expected, Buffer.from(hash, 'hex'))) return null;

  const age = nowSeconds - Number(params.get('auth_date') || NaN);
  if (!(age <= MAX_AGE_SECONDS && age >= -CLOCK_SKEW_SECONDS)) return null;

  try {
    const user = JSON.parse(params.get('user') ?? '');
    return Number.isSafeInteger(user?.id) && typeof user.first_name === 'string' ? user : null;
  } catch {
    return null;
  }
}
