'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

import { requireUser } from '../current-user';
import { reminderSaved } from '../reminders/messages';
import { REMINDER_HOURS } from '../reminders/schedule';
import { saveReminderHour } from '../reminders/settings';
import { callTelegram, isUnreachable, getBotUsername } from '../telegram/api';

// ----------------------------------------------------------------------

const hourSchema = z
  .number()
  .refine((hour) => REMINDER_HOURS.includes(hour))
  .nullable();

/** Bot o'quvchiga yoza olmasa (Start bosilmagan), eslatma yoqilmaydi va bot havolasi qaytadi. */
export async function setReminder(input: number | null): Promise<{ botUrl?: string }> {
  const { telegramId } = await requireUser();
  const hour = hourSchema.parse(input);

  if (telegramId === null) throw new Error("Telegram akkaunt yo'q");

  if (hour !== null) {
    try {
      await callTelegram('sendMessage', { chat_id: telegramId, text: reminderSaved(hour) });
    } catch (error) {
      if (!isUnreachable(error)) throw error;
      return { botUrl: `https://t.me/${await getBotUsername()}?start` };
    }
  }

  await saveReminderHour(telegramId, hour);
  revalidatePath('/[locale]/dashboard', 'layout');

  return {};
}
