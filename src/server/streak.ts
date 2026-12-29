const DAY_MS = 24 * 60 * 60 * 1000;

/** Shuncha kunda bir marta qoldirilgan kun kechiriladi */
const SPARE_EVERY = 7;

export type StreakDay = 'done' | 'spare' | 'missed' | 'today' | 'future';

export type Streak = {
  count: number;
  /** Shu hafta, dushanbadan */
  week: StreakDay[];
  /** Ertaga qoldirsa ham olov o'chmaydi */
  hasSpare: boolean;
};

const toDay = (date: string) => Date.parse(date) / DAY_MS;

/**
 * Sanalar YYYY-MM-DD. Bugun hali o'qilmagan bo'lsa, olov uzilmaydi. Haftada bir kun qoldirsa ham:
 * bir marta uzilgani uchun kursni butunlay tashlab ketmasin. Kechirilgan kun songa qo'shilmaydi.
 */
export function getStreakState(dates: string[], today: string): Streak {
  const studied = new Set(dates.map(toDay));
  const end = toDay(today);
  const spared = new Set<number>();

  let count = 0;
  let lastSpare = -Infinity;

  for (let day = Math.min(end, ...Array.from(studied)); day <= end; day += 1) {
    if (studied.has(day)) {
      count += 1;
    } else if (day < end && count) {
      if (day - lastSpare >= SPARE_EVERY) {
        lastSpare = day;
        spared.add(day);
      } else {
        count = 0;
        lastSpare = -Infinity;
      }
    }
  }

  // 1970-01-01 payshanba edi
  const monday = end - ((end + 3) % 7);

  return {
    count,
    week: Array.from({ length: 7 }, (_, index) => {
      const day = monday + index;
      return (
        (studied.has(day) && 'done') ||
        (day === end && 'today') ||
        (day > end && 'future') ||
        (spared.has(day) && 'spare') ||
        'missed'
      );
    }),
    hasSpare: count > 0 && end + 1 - lastSpare >= SPARE_EVERY,
  };
}
