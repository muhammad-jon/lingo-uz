import 'server-only';
import { eq } from 'drizzle-orm';

import { getDb } from '../db';
import { users } from '../db/schema';
import { getTashkentTime } from './schedule';

// ----------------------------------------------------------------------

/** `hour`: null bo'lsa o'chiradi. Foydalanuvchi topilmasa false. */
export async function saveReminderHour(telegramId: number, hour: number | null) {
  const { today, hour: now } = getTashkentTime(new Date());

  const updated = await getDb()
    .update(users)
    .set({
      reminderHour: hour,
      reminderMisses: 0,
      // Bugungi vaqti o'tib ketgan bo'lsa, birinchi eslatma ertaga: darhol xabar kelmasin
      ...(hour !== null && hour <= now && { remindedOn: today }),
    })
    .where(eq(users.telegramId, telegramId))
    .returning({ id: users.id });

  return updated.length > 0;
}
