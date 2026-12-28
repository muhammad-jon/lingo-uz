import 'server-only';

import { callTelegram } from './api';
import { claimLoginRequest, rejectLoginRequest, approveLoginRequest } from '../auth/login-requests';

import type { TelegramUser } from './init-data';

// ----------------------------------------------------------------------

export type TelegramUpdate = {
  message?: {
    text?: string;
    from?: TelegramUser;
    chat: { id: number; type: string };
  };
  callback_query?: {
    id: string;
    data?: string;
    from: TelegramUser;
    message?: { message_id: number; chat: { id: number } };
  };
};

export async function handleUpdate({ message, callback_query: query }: TelegramUpdate) {
  if (message?.from && message.chat.type === 'private' && message.text?.startsWith('/start')) {
    await handleStart(message.chat.id, message.from, message.text.split(' ')[1]);
  } else if (query) {
    await handleLoginAnswer(query);
  }
}

// ----------------------------------------------------------------------

async function handleStart(chatId: number, from: TelegramUser, startToken?: string) {
  if (!startToken) {
    const appUrl = process.env.APP_URL;

    await callTelegram('sendMessage', {
      chat_id: chatId,
      text: "Assalomu alaykum! Bu bot orqali ta'lim platformasiga kirasiz.",
      ...(appUrl?.startsWith('https://') && {
        reply_markup: {
          inline_keyboard: [[{ text: 'Platformani ochish', web_app: { url: appUrl } }]],
        },
      }),
    });
    return;
  }

  const request = await claimLoginRequest(startToken, from.id);

  await callTelegram(
    'sendMessage',
    request
      ? {
          chat_id: chatId,
          text: `Saytga kirish so'rovi.\n\nKod: ${request.code}\n\nSaytda ham shu kod turgan bo'lsa, tasdiqlang. Kirishni o'zingiz so'ramagan bo'lsangiz, bekor qiling.`,
          reply_markup: {
            inline_keyboard: [
              [
                { text: '✅ Tasdiqlash', callback_data: `login:ok:${request.id}` },
                { text: '❌ Bekor qilish', callback_data: `login:no:${request.id}` },
              ],
            ],
          },
        }
      : {
          chat_id: chatId,
          text: 'Havola eskirgan. Saytda «Telegram orqali kirish»ni qayta bosing.',
        }
  );
}

async function handleLoginAnswer(query: NonNullable<TelegramUpdate['callback_query']>) {
  const [, answer, id] = query.data?.match(/^login:(ok|no):([0-9a-f-]{36})$/) ?? [];

  let text = "So'rov eskirgan. Saytda qayta urinib ko'ring.";

  if (answer === 'no') {
    await rejectLoginRequest(id, query.from.id);
    text = 'Kirish bekor qilindi.';
  } else if (answer === 'ok' && (await approveLoginRequest(id, query.from))) {
    text = '✅ Tasdiqlandi. Saytga qayting.';
  }

  await callTelegram('answerCallbackQuery', { callback_query_id: query.id });

  if (query.message) {
    await callTelegram('editMessageText', {
      chat_id: query.message.chat.id,
      message_id: query.message.message_id,
      text,
    });
  }
}
