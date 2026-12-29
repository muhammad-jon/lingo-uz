import 'server-only';
import { eq, sql } from 'drizzle-orm';

import { getDb } from '../db';
import { users } from '../db/schema';
import { getTashkentTime } from './schedule';

// ----------------------------------------------------------------------

/** `hour`: null bo'lsa o'chiradi. Foydalanuvchi topilmasa false. */
export async function saveReminderHour(telegramId: number, hour: number | null) {
  const { today, hour: now } = getTashkentTime(new Date());

  const sentToday = sql`(${users.remindedOn} is not distinct from ${today}::date and ${users.reminderMisses} > 0)`;

  const updated = await getDb()
    .update(users)
    .set({
      reminderHour: hour,
      // Vaqtni o'zgartirish ham javob hisoblanadi. Bugun haqiqatan yuborilgan bo'lsa, 1 qoladi
      reminderMisses: sql`case when ${sentToday} then 1 else 0 end`,
      // Tanlangan soat o'tib ketgan bo'lsa, birinchi eslatma ertaga: darhol xabar kelmasin
      ...(hour !== null && {
        remindedOn:
          hour <= now
            ? today
            : sql`case when ${users.remindedOn} = ${today}::date and not ${sentToday} then null else ${users.remindedOn} end`,
      }),
    })
    .where(eq(users.telegramId, telegramId))
    .returning({ id: users.id });

  return updated.length > 0;
}
