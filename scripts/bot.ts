import { callTelegram, getWebhookSecret } from '../src/server/telegram/api';

// ----------------------------------------------------------------------

const WEBHOOK_PATH = '/api/telegram/webhook/';
const ALLOWED_UPDATES = ['message', 'callback_query'];

/** Internetdagi sayt uchun: Telegram xabarlarni to'g'ridan-to'g'ri saytga yuboradi. */
async function webhook() {
  const appUrl = process.env.APP_URL?.replace(/\/$/, '');

  if (!appUrl?.startsWith('https://')) {
    throw new Error('.env dagi APP_URL https:// bilan boshlanishi kerak');
  }

  await callTelegram('setWebhook', {
    url: appUrl + WEBHOOK_PATH,
    secret_token: getWebhookSecret(),
    allowed_updates: ALLOWED_UPDATES,
  });

  await callTelegram('setMyCommands', {
    commands: [
      { command: 'start', description: 'Platformani ochish' },
      { command: 'eslatma', description: 'Kunlik eslatma vaqti' },
    ],
  });

  console.log(`Webhook ulandi: ${appUrl}${WEBHOOK_PATH}`);
}

/** Lokal ish uchun: xabarlarni Telegram'dan olib, lokal saytga uzatadi. */
async function dev() {
  const target = `${process.env.DEV_URL || 'http://localhost:8083'}${WEBHOOK_PATH}`;
  const { url } = await callTelegram<{ url: string }>('getWebhookInfo');

  if (url) {
    throw new Error(`Bu bot ${url} ga ulangan. Lokal ish uchun BotFather'da alohida bot oching.`);
  }

  console.log(`Bot ishlayapti, xabarlar ${target} ga uzatiladi`);

  let offset = 0;

  for (;;) {
    try {
      const updates = await callTelegram<{ update_id: number }[]>('getUpdates', {
        offset,
        timeout: 25,
        allowed_updates: ALLOWED_UPDATES,
      });

      for (const update of updates) {
        const res = await fetch(target, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Telegram-Bot-Api-Secret-Token': getWebhookSecret(),
          },
          body: JSON.stringify(update),
        });

        if (!res.ok) console.error(`Sayt ${res.status} qaytardi, update ${update.update_id}`);
        offset = update.update_id + 1;
      }
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

// ----------------------------------------------------------------------

const commands: Record<string, () => Promise<void>> = { dev, webhook };
const command = commands[process.argv[2]];

if (!command) {
  console.error('Ishlatish: npm run bot:dev yoki npm run bot:webhook');
  process.exit(1);
}

command().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
