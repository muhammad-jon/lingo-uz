'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState, useEffect, useCallback } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';

import { getPathname } from 'src/i18n/navigation';

import { Iconify } from 'src/components/iconify';

import { postAuth, getTelegramWebApp } from 'src/auth/telegram-web-app';

// ----------------------------------------------------------------------

const POLL_MS = 2000;

type ErrorKey = 'errorWebApp' | 'errorExpired' | 'errorNetwork';

type LoginRequest = { code: string; url: string };

export function TelegramSignInView() {
  const t = useTranslations('signIn');

  const locale = useLocale();

  const [request, setRequest] = useState<LoginRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);

  // To'liq qayta yuklash: server yangi cookie bilan ochsin
  const openDashboard = useCallback(() => {
    window.location.replace(getPathname({ href: paths.dashboard.root, locale }));
  }, [locale]);

  // Telegram ichida: avtomatik kirish
  useEffect(() => {
    const webApp = getTelegramWebApp();
    if (!webApp) return;

    webApp.ready();
    webApp.expand();
    setLoading(true);

    postAuth('webapp', { initData: webApp.initData })
      .then(openDashboard)
      .catch(() => {
        setLoading(false);
        setError('errorWebApp');
      });
  }, [openDashboard]);

  // Brauzerda: botdagi tasdiqni kutish
  useEffect(() => {
    if (!request) return undefined;

    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;

    const poll = async () => {
      try {
        const { status } = await postAuth<{ status: string }>('status');
        if (stopped) return;

        if (status === 'approved') {
          openDashboard();
          return;
        }
        if (status === 'expired') {
          setRequest(null);
          setError('errorExpired');
          return;
        }
      } catch {
        // Tarmoq uzilishi: keyingi urinishda davom etadi
      }
      if (!stopped) timer = setTimeout(poll, POLL_MS);
    };

    timer = setTimeout(poll, POLL_MS);

    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [request, openDashboard]);

  const handleSignIn = useCallback(async () => {
    // Oyna bosish paytida ochilmasa, brauzer uni bloklaydi
    const tab = window.open('', '_blank');

    setError(null);
    setLoading(true);

    try {
      const created = await postAuth<LoginRequest>('start');
      setRequest(created);

      if (tab) {
        tab.opener = null;
        tab.location.href = created.url;
      }
    } catch {
      tab?.close();
      setError('errorNetwork');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <Stack spacing={3} alignItems="center">
      <Typography variant="h4">{t('title')}</Typography>

      {error && <Alert severity="error">{t(error)}</Alert>}

      {request ? (
        <>
          <Typography sx={{ color: 'text.secondary' }}>
            {t.rich('instruction', { b: (chunks) => <b>{chunks}</b> })}
          </Typography>

          <Typography variant="h2" sx={{ letterSpacing: 8 }}>
            {request.code}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" role="status">
            <CircularProgress size={16} />
            <Typography variant="body2">{t('waiting')}</Typography>
          </Stack>

          <Button href={request.url} target="_blank" rel="noopener">
            {t('openTelegram')}
          </Button>
        </>
      ) : (
        <Button
          size="large"
          variant="contained"
          disabled={loading}
          onClick={handleSignIn}
          startIcon={
            loading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <Iconify icon="ic:baseline-telegram" />
            )
          }
        >
          {loading ? t('loading') : t('button')}
        </Button>
      )}
    </Stack>
  );
}
