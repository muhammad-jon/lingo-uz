import 'server-only';

import { sendDueReminders } from './send';

// ----------------------------------------------------------------------

const MINUTE = 60 * 1000;

/**
 * Faqat internetdagi saytda ishlaydi: lokal sayt ham haqiqiy bazaga ulangan bo'lishi mumkin,
 * o'quvchilarga u yerdan xabar ketmasin.
 */
export function startReminders() {
  const appUrl = process.env.APP_URL?.replace(/\/$/, '');

  if (process.env.NODE_ENV !== 'production' || !appUrl?.startsWith('https://')) return;

  const tick = async () => {
    try {
      const sent = await sendDueReminders(appUrl);
      if (sent) console.log(`Eslatma yuborildi: ${sent}`);
    } catch (error) {
      console.error('Eslatmalar tekshirilmadi:', error);
    }
    // Oldingisi tugamay keyingisi boshlanmasin
    setTimeout(tick, MINUTE);
  };

  setTimeout(tick, 5000);
}
