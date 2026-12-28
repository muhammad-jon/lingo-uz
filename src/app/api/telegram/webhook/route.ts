import { timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';

import { handleUpdate } from 'src/server/telegram/bot';
import { getWebhookSecret } from 'src/server/telegram/api';

// ----------------------------------------------------------------------

export async function POST(request: Request) {
  const received = Buffer.from(request.headers.get('x-telegram-bot-api-secret-token') ?? '');
  const expected = Buffer.from(getWebhookSecret());

  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  await handleUpdate(await request.json());

  return NextResponse.json({ ok: true });
}
