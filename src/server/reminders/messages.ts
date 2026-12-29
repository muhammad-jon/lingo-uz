import { getReviewMinutes } from '../words/schedule';
import { formatHour, REMINDER_HOURS } from './schedule';

// ----------------------------------------------------------------------

const ROW = 4;

export const reminderMenu = {
  text: "Har kuni soat nechada eslatay? (Toshkent vaqti)\n\nDarsni qilib bo'lgan kuningiz bezovta qilmayman.",
  reply_markup: {
    inline_keyboard: [
      ...Array.from({ length: REMINDER_HOURS.length / ROW }, (_, row) =>
        REMINDER_HOURS.slice(row * ROW, (row + 1) * ROW).map((hour) => ({
          text: formatHour(hour),
          callback_data: `remind:${hour}`,
        }))
      ),
      [{ text: "🔕 O'chirish", callback_data: 'remind:off' }],
    ],
  },
};

export const reminderSaved = (hour: number | null) =>
  hour === null
    ? "🔕 Eslatma o'chirildi. Qayta yoqish: /eslatma"
    : `🔔 Eslatma yoqildi: har kuni ${formatHour(hour)} da. O'zgartirish: /eslatma`;

type Lesson = {
  number: number;
  title: string;
  minutes: number;
  coreMinutes: number;
  url: string;
};

type Review = {
  /** Dars boshida chiqadigan eski so'zlar */
  count: number;
  url: string;
};

const settingsRow = [{ text: "⏰ Vaqtni o'zgartirish", callback_data: 'remind:menu' }];

export function reminderMessage(
  { number, title, minutes, coreMinutes, url }: Lesson,
  review: Review
) {
  const short = coreMinutes > 0 && coreMinutes < minutes;

  return {
    text: [
      `📖 Bugungi dars: ${number}-kun. ${title}`,
      `Vaqti: ${minutes} daqiqa.${
        short ? ` Vaqtingiz kammi? Faqat ★ qismlarini qiling: ${coreMinutes} daqiqa.` : ''
      }`,
      ...(review.count
        ? [
            `🔁 Dars boshida ${review.count} ta eski so'z: ${getReviewMinutes(review.count)} daqiqa.`,
          ]
        : []),
    ].join('\n\n'),
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Darsni ochish', web_app: { url } }],
        ...(review.count
          ? [[{ text: `Faqat so'zlar: ${review.count} ta`, web_app: { url: review.url } }]]
          : []),
        settingsRow,
      ],
    },
  };
}

/** Kursni tugatganlarga: dars qolmagan, lekin so'zlar unutilmasin */
export const reviewMessage = ({ count, url }: Review) => ({
  text: `🔁 Bugun takrorlanadigan so'zlar: ${count} ta, ${getReviewMinutes(count)} daqiqa. Kursni tugatdingiz, endi so'zlar unutilmasin!`,
  reply_markup: {
    inline_keyboard: [[{ text: "So'zlarni takrorlash", web_app: { url } }], settingsRow],
  },
});
