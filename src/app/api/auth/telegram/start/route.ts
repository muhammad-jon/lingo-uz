import { NextResponse } from 'next/server';

import { LOGIN_COOKIE } from 'src/server/auth/cookies';
import { getBotUsername } from 'src/server/telegram/api';
import { isSameOrigin } from 'src/server/auth/same-origin';
import { createLoginRequest, LOGIN_REQUEST_SECONDS } from 'src/server/auth/login-requests';

// ----------------------------------------------------------------------

/** Brauzerdan kirish: bir martalik bot havolasini beradi. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const username = await getBotUsername();
  const { startToken, browserSecret, code } = await createLoginRequest();

  const response = NextResponse.json({
    code,
    url: `https://t.me/${username}?start=${startToken}`,
  });

  response.cookies.set(LOGIN_COOKIE, browserSecret, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: LOGIN_REQUEST_SECONDS,
    secure: process.env.NODE_ENV === 'production',
  });

  return response;
}
