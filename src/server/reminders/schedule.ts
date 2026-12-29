/** Tanlash mumkin bo'lgan soatlar (Toshkent vaqti) */
export const REMINDER_HOURS = Array.from({ length: 16 }, (_, index) => index + 7);

/** Server o'chib turgan bo'lsa, eslatma shuncha soatgacha kechikib yuboriladi */
export const LATE_HOURS = 2;

/** Shuncha eslatmaga javob bo'lmasa, haftada bittaga tushadi */
const MAX_MISSES = 3;
const WEEK = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

export const formatHour = (hour: number) => `${String(hour).padStart(2, '0')}:00`;

export function getTashkentTime(now: Date) {
  const time = new Date(now.getTime() + 5 * 60 * 60 * 1000);
  return { today: time.toISOString().slice(0, 10), hour: time.getUTCHours() };
}

type State = {
  today: string;
  /** Oxirgi eslatma kuni, YYYY-MM-DD */
  remindedOn: string | null;
  /** Javobsiz qolgan eslatmalar soni */
  misses: number;
  /** Oxirgi marta dars tugatilgan, test yechilgan yoki so'z takrorlangan kun */
  activeOn: string | null;
  doneToday: boolean;
};

/** Bugun yuborish kerakmi. `misses`: yuborilgandan keyin yoziladigan qiymat. */
export function planReminder({ today, remindedOn, misses, activeOn, doneToday }: State) {
  if (doneToday || remindedOn === today) return { send: false, misses };

  const answered = !remindedOn || (!!activeOn && activeOn >= remindedOn);
  const current = answered ? 0 : misses;
  const daysAgo = remindedOn ? (Date.parse(today) - Date.parse(remindedOn)) / DAY_MS : Infinity;

  return { send: current < MAX_MISSES || daysAgo >= WEEK, misses: current + 1 };
}
