const DAY_MS = 24 * 60 * 60 * 1000;

/** Sanalar YYYY-MM-DD. Bugun hali o'qilmagan bo'lsa, kechagi ketma-ketlik uzilmaydi. */
export function calcStreak(dates: string[], today: string): number {
  const studied = new Set(dates.map((date) => Date.parse(date)));

  let cursor = Date.parse(today);
  if (!studied.has(cursor)) cursor -= DAY_MS;

  let streak = 0;
  while (studied.has(cursor)) {
    streak += 1;
    cursor -= DAY_MS;
  }

  return streak;
}
