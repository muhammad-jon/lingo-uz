import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { eq, gt, and } from 'drizzle-orm';
import { getLocale } from 'next-intl/server';

import { redirect } from 'src/i18n/navigation';

import { getDb } from './db';
import { hashToken } from './auth/tokens';
import { users, sessions } from './db/schema';
import { SESSION_COOKIE } from './auth/cookies';

// ----------------------------------------------------------------------

export type Goal = (typeof users.$inferSelect)['goal'];

export type CurrentUser = {
  id: string;
  telegramId: number | null;
  displayName: string;
  photoUrl: string | null;
  goal: Goal;
  role: (typeof users.$inferSelect)['role'];
  reminderHour: number | null;
};

/** Joriy foydalanuvchini aniqlaydigan yagona joy. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [user] = await getDb()
    .select({
      id: users.id,
      telegramId: users.telegramId,
      displayName: users.displayName,
      photoUrl: users.photoUrl,
      goal: users.goal,
      role: users.role,
      reminderHour: users.reminderHour,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, hashToken(token)), gt(sessions.expiresAt, new Date())));

  return user ?? null;
});

export async function requireUser(): Promise<CurrentUser> {
  return (await getCurrentUser()) ?? redirect({ href: '/sign-in', locale: await getLocale() });
}
