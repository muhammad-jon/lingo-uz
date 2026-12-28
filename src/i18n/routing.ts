import { defineRouting } from 'next-intl/routing';

// ----------------------------------------------------------------------

export const routing = defineRouting({
  locales: ['uz', 'ru', 'en'],
  defaultLocale: 'uz',
  localePrefix: 'always',
  // Sahifalar login ortida, qidiruv tizimlari uchun hreflang kerak emas
  alternateLinks: false,
  // Tanlangan til bir yil eslab qolinadi
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export type Locale = (typeof routing.locales)[number];

export const LANGUAGES: { value: Locale; label: string; countryCode: string }[] = [
  { value: 'uz', label: "O'zbekcha", countryCode: 'UZ' },
  { value: 'ru', label: 'Русский', countryCode: 'RU' },
  { value: 'en', label: 'English', countryCode: 'GB' },
];
