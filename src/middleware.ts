import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

import { routing } from 'src/i18n/routing';
import { SESSION_COOKIE } from 'src/server/auth/cookies';

// ----------------------------------------------------------------------

const handleI18n = createMiddleware(routing);

const DASHBOARD = new RegExp(`^/(${routing.locales.join('|')})/dashboard(/|$)`);

/**
 * Cookie borligini tekshiradi, sessiyaning o'zi `requireUser` da tekshiriladi.
 * HTTP redirect kerak: Telegram initData'ni URL fragmentida beradi va u shunda saqlanadi.
 */
export function middleware(request: NextRequest) {
  const locale = request.nextUrl.pathname.match(DASHBOARD)?.[1];

  if (locale && !request.cookies.has(SESSION_COOKIE)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/sign-in/`;
    return NextResponse.redirect(url);
  }

  // Birinchi kirishda brauzer tilidan qat'i nazar asosiy til ochiladi, keyin tanlangani (cookie)
  const headers = new Headers(request.headers);
  headers.delete('accept-language');

  return handleI18n(new NextRequest(request, { headers }));
}

export const config = { matcher: '/((?!api|_next|.*\\..*).*)' };
