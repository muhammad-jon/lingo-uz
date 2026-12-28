import { NextResponse } from 'next/server';

import { getBotToken } from 'src/server/telegram/api';
import { startSession } from 'src/server/auth/session';
import { upsertTelegramUser } from 'src/server/auth/users';
import { isSameOrigin } from 'src/server/auth/same-origin';
import { verifyInitData } from 'src/server/telegram/init-data';

// ----------------------------------------------------------------------

/** Telegram ichida (Mini App) kirish. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const initData = typeof body?.initData === 'string' ? body.initData : '';
  const tgUser = verifyInitData(initData, getBotToken());

  if (!tgUser) {
    return NextResponse.json({ error: 'invalid_init_data' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  await startSession(response, await upsertTelegramUser(tgUser), { embedded: true });

  return response;
}
