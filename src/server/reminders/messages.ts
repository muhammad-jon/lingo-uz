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

export function reminderMessage({ number, title, minutes, coreMinutes, url }: Lesson) {
  const short = coreMinutes > 0 && coreMinutes < minutes;

  return {
    text: [
      `📖 Bugungi dars: ${number}-kun. ${title}`,
      `Vaqti: ${minutes} daqiqa.${
        short ? ` Vaqtingiz kammi? Faqat ★ qismlarini qiling: ${coreMinutes} daqiqa.` : ''
      }`,
    ].join('\n\n'),
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Darsni ochish', web_app: { url } }],
        [{ text: "⏰ Vaqtni o'zgartirish", callback_data: 'remind:menu' }],
      ],
    },
  };
}
