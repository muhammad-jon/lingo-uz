'use client';

import type { Locale } from 'src/i18n/routing';
import type { IconButtonProps } from '@mui/material/IconButton';

import { m } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';

import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useRouter, usePathname } from 'src/routes/hooks';

import { LANGUAGES } from 'src/i18n/routing';

import { varHover } from 'src/components/animate';
import { FlagIcon } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export function LanguagePopover({ sx, ...other }: IconButtonProps) {
  const t = useTranslations();

  const locale = useLocale();

  const router = useRouter();

  const pathname = usePathname();

  const popover = usePopover();

  const currentLang = LANGUAGES.find((lang) => lang.value === locale);

  // Foydalanuvchi o'sha sahifada qoladi, faqat til almashadi
  const handleChangeLang = (newLang: Locale) => {
    popover.onClose();
    router.replace(`${pathname}${window.location.search}`, { locale: newLang });
  };

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        aria-label={t('language')}
        onClick={popover.onOpen}
        sx={{
          p: 0,
          width: 40,
          height: 40,
          ...(popover.open && { bgcolor: 'action.selected' }),
          ...sx,
        }}
        {...other}
      >
        <FlagIcon code={currentLang?.countryCode} />
      </IconButton>

      <CustomPopover open={popover.open} anchorEl={popover.anchorEl} onClose={popover.onClose}>
        <MenuList sx={{ width: 160, minHeight: 72 }}>
          {LANGUAGES.map((option) => (
            <MenuItem
              key={option.value}
              lang={option.value}
              selected={option.value === locale}
              onClick={() => handleChangeLang(option.value)}
            >
              <FlagIcon code={option.countryCode} />
              {option.label}
            </MenuItem>
          ))}
        </MenuList>
      </CustomPopover>
    </>
  );
}
