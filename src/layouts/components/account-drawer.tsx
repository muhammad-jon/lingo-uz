'use client';

import type { IconButtonProps } from '@mui/material/IconButton';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

import { useUser } from 'src/auth/user-context';
import { getTelegramWebApp } from 'src/auth/telegram-web-app';

import { AccountButton } from './account-button';
import { SignOutButton } from './sign-out-button';

// ----------------------------------------------------------------------

export function AccountDrawer(props: IconButtonProps) {
  const t = useTranslations('account');

  const { displayName, photoUrl } = useUser();

  const [open, setOpen] = useState(false);

  return (
    <>
      <AccountButton
        open={open}
        aria-label={t('profile')}
        onClick={() => setOpen(true)}
        photoURL={photoUrl ?? ''}
        displayName={displayName}
        {...props}
      />

      <Drawer
        open={open}
        anchor="right"
        onClose={() => setOpen(false)}
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: 320 } }}
      >
        <IconButton
          aria-label={t('close')}
          onClick={() => setOpen(false)}
          sx={{ top: 12, left: 12, position: 'absolute' }}
        >
          <Iconify icon="mingcute:close-line" />
        </IconButton>

        <Stack alignItems="center" spacing={2} sx={{ pt: 8, px: 2.5, flexGrow: 1 }}>
          <Avatar src={photoUrl ?? undefined} alt={displayName} sx={{ width: 96, height: 96 }}>
            {displayName.charAt(0).toUpperCase()}
          </Avatar>

          <Typography variant="subtitle1">{displayName}</Typography>
        </Stack>

        {/* Telegram ichida chiqish ma'nosiz: darhol qayta kiriladi */}
        {!getTelegramWebApp() && (
          <Box sx={{ p: 2.5 }}>
            <SignOutButton />
          </Box>
        )}
      </Drawer>
    </>
  );
}
