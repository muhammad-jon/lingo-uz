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

export async function callTelegram<T = unknown>(method: string, body: object = {}): Promise<T> {
  const base = process.env.TELEGRAM_API_URL || 'https://api.telegram.org';

  const res = await fetch(`${base}/bot${getBotToken()}/${method}`, {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!data.ok) {
    throw new Error(`Telegram ${method}: ${data.description}`);
  }

  return data.result;
}

let botUsername: string | undefined;

export async function getBotUsername() {
  botUsername ??= (await callTelegram<{ username: string }>('getMe')).username;
  return botUsername;
}
