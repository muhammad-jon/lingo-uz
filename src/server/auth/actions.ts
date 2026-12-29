'use server';

import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { getLocale } from 'next-intl/server';

import { redirect } from 'src/i18n/navigation';

import { getDb } from '../db';
import { hashToken } from './tokens';
import { sessions } from '../db/schema';
import { SESSION_COOKIE } from './cookies';

// ----------------------------------------------------------------------

export async function signOut() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await getDb()
      .delete(sessions)
      .where(eq(sessions.tokenHash, hashToken(token)));
    cookieStore.delete(SESSION_COOKIE);
  }

  redirect({ href: '/sign-in', locale: await getLocale() });
}
