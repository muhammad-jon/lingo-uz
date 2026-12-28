import 'server-only';

import { getDb } from '../db';
import { users } from '../db/schema';

import type { TelegramUser } from '../telegram/init-data';

// ----------------------------------------------------------------------

export async function upsertTelegramUser(tgUser: TelegramUser): Promise<string> {
  const profile = {
    displayName: [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' '),
    // Bot xabarlarida rasm kelmaydi: bu holda eskisi saqlanadi
    ...(tgUser.photo_url && { photoUrl: tgUser.photo_url }),
  };

  const [user] = await getDb()
    .insert(users)
    .values({ telegramId: tgUser.id, ...profile })
    .onConflictDoUpdate({ target: users.telegramId, set: profile })
    .returning({ id: users.id });

  return user.id;
}
