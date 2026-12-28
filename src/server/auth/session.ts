import type { NextResponse } from 'next/server';

import 'server-only';
import { lt } from 'drizzle-orm';

import { getDb } from '../db';
import { sessions } from '../db/schema';
import { SESSION_COOKIE } from './cookies';
import { hashToken, createToken } from './tokens';

// ----------------------------------------------------------------------

const SESSION_SECONDS = 60 * 60 * 24 * 30;

type Options = {
  /** Telegram Web saytni iframe ichida ochadi, u yerda faqat SameSite=None cookie ishlaydi. */
  embedded?: boolean;
};

export async function startSession(
  response: NextResponse,
  userId: string,
  { embedded = false }: Options = {}
) {
  const token = createToken();
  const secure = process.env.NODE_ENV === 'production';

  await getDb().delete(sessions).where(lt(sessions.expiresAt, new Date()));

  await getDb()
    .insert(sessions)
    .values({
      tokenHash: hashToken(token),
      userId,
      expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000),
    });

  response.cookies.set(SESSION_COOKIE, token, {
    path: '/',
    httpOnly: true,
    secure,
    maxAge: SESSION_SECONDS,
    sameSite: embedded && secure ? 'none' : 'lax',
  });
}
