import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { startSession } from 'src/server/auth/session';
import { LOGIN_COOKIE } from 'src/server/auth/cookies';
import { isSameOrigin } from 'src/server/auth/same-origin';
import { consumeLoginRequest } from 'src/server/auth/login-requests';

// ----------------------------------------------------------------------

/** Brauzer botdagi tasdiqni kutadi. Tasdiqlangan bo'lsa sessiya shu javobda ochiladi. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const secret = (await cookies()).get(LOGIN_COOKIE)?.value;
  const result = secret ? await consumeLoginRequest(secret) : { status: 'expired' as const };
  const response = NextResponse.json({ status: result.status });

  if (result.status === 'approved') {
    await startSession(response, result.userId);
    response.cookies.delete(LOGIN_COOKIE);
  }

  return response;
}
