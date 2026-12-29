import 'server-only';

import { callTelegram } from './api';
import { REMINDER_HOURS } from '../reminders/schedule';
import { saveReminderHour } from '../reminders/settings';
import { reminderMenu, reminderSaved } from '../reminders/messages';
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
  } else if (message?.chat.type === 'private' && message.text?.startsWith('/eslatma')) {
    await callTelegram('sendMessage', { chat_id: message.chat.id, ...reminderMenu });
  } else if (query?.data?.startsWith('remind:')) {
    await handleReminder(query);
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

async function handleReminder(query: NonNullable<TelegramUpdate['callback_query']>) {
  const value = query.data?.split(':')[1];
  const hour = value === 'off' ? null : Number(value);

  await callTelegram('answerCallbackQuery', { callback_query_id: query.id });

  if (value === 'menu') {
    await callTelegram('sendMessage', { chat_id: query.from.id, ...reminderMenu });
    return;
  }

  if (hour !== null && !REMINDER_HOURS.includes(hour)) return;

  const saved = await saveReminderHour(query.from.id, hour);
  const text = saved ? reminderSaved(hour) : 'Avval platformaga bir marta kiring: /start';

  if (query.message) {
    await callTelegram('editMessageText', {
      chat_id: query.message.chat.id,
      message_id: query.message.message_id,
      text,
    });
  }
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
