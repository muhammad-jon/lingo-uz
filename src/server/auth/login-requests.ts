import 'server-only';
import { randomInt } from 'crypto';
import { eq, or, gt, lt, and, isNull } from 'drizzle-orm';

import { getDb } from '../db';
import { upsertTelegramUser } from './users';
import { loginRequests } from '../db/schema';
import { hashToken, createToken } from './tokens';

import type { TelegramUser } from '../telegram/init-data';

// ----------------------------------------------------------------------

export const LOGIN_REQUEST_SECONDS = 5 * 60;

const isLive = () => gt(loginRequests.expiresAt, new Date());

/** 1-qadam: brauzer so'rov ochadi. */
export async function createLoginRequest() {
  const startToken = createToken();
  const browserSecret = createToken();
  const code = String(randomInt(1000, 10000));

  await getDb().delete(loginRequests).where(lt(loginRequests.expiresAt, new Date()));

  await getDb()
    .insert(loginRequests)
    .values({
      code,
      startTokenHash: hashToken(startToken),
      browserSecretHash: hashToken(browserSecret),
      expiresAt: new Date(Date.now() + LOGIN_REQUEST_SECONDS * 1000),
    });

  return { startToken, browserSecret, code };
}

/** 2-qadam: botda Start bosildi. So'rov birinchi bosgan odamga biriktiriladi. */
export async function claimLoginRequest(startToken: string, telegramId: number) {
  const [request] = await getDb()
    .update(loginRequests)
    .set({ telegramId })
    .where(
      and(
        eq(loginRequests.startTokenHash, hashToken(startToken)),
        eq(loginRequests.status, 'pending'),
        or(isNull(loginRequests.telegramId), eq(loginRequests.telegramId, telegramId)),
        isLive()
      )
    )
    .returning({ id: loginRequests.id, code: loginRequests.code });

  return request;
}

/** 3-qadam: o'sha odam botda tasdiqladi. */
export async function approveLoginRequest(id: string, tgUser: TelegramUser) {
  const pending = and(
    eq(loginRequests.id, id),
    eq(loginRequests.telegramId, tgUser.id),
    eq(loginRequests.status, 'pending'),
    isLive()
  );

  const [request] = await getDb().select().from(loginRequests).where(pending);
  if (!request) return false;

  const userId = await upsertTelegramUser(tgUser);

  const approved = await getDb()
    .update(loginRequests)
    .set({ status: 'approved', userId })
    .where(pending)
    .returning({ id: loginRequests.id });

  return approved.length > 0;
}

export async function rejectLoginRequest(id: string, telegramId: number) {
  await getDb()
    .delete(loginRequests)
    .where(and(eq(loginRequests.id, id), eq(loginRequests.telegramId, telegramId)));
}

/** 4-qadam: brauzer natijani oladi. Tasdiqlangan so'rov faqat bir marta ishlaydi. */
export async function consumeLoginRequest(browserSecret: string) {
  const mine = and(eq(loginRequests.browserSecretHash, hashToken(browserSecret)), isLive());

  const [approved] = await getDb()
    .delete(loginRequests)
    .where(and(mine, eq(loginRequests.status, 'approved')))
    .returning({ userId: loginRequests.userId });

  if (approved?.userId) return { status: 'approved' as const, userId: approved.userId };

  const [pending] = await getDb().select({ id: loginRequests.id }).from(loginRequests).where(mine);

  return { status: pending ? ('pending' as const) : ('expired' as const) };
}
