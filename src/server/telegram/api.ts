import { createHmac } from 'crypto';

// ----------------------------------------------------------------------

export function getBotToken() {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN .env faylida berilmagan');
  }

  return token;
}

/** Webhook siri bot tokenidan hosil qilinadi, alohida sozlash shart emas. */
export function getWebhookSecret() {
  return createHmac('sha256', getBotToken()).update('telegram-webhook').digest('hex');
}

class TelegramError extends Error {
  constructor(
    message: string,
    readonly code: number
  ) {
    super(message);
  }
}

/** Bot bu odamga yoza olmaydi: bloklagan yoki hali Start bosmagan. */
export const isUnreachable = (error: unknown) =>
  error instanceof TelegramError && (error.code === 403 || /chat not found/i.test(error.message));

export async function callTelegram<T = unknown>(method: string, body: object = {}): Promise<T> {
  const base = process.env.TELEGRAM_API_URL || 'https://api.telegram.org';

  const res = await fetch(`${base}/bot${getBotToken()}/${method}`, {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    // getUpdates 25 soniya kutadi
    signal: AbortSignal.timeout(40_000),
  });

  const data = await res.json();

  if (!data.ok) {
    throw new TelegramError(`Telegram ${method}: ${data.description}`, data.error_code);
  }

  return data.result;
}

let botUsername: string | undefined;

export async function getBotUsername() {
  botUsername ??= (await callTelegram<{ username: string }>('getMe')).username;
  return botUsername;
}
