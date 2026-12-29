/** Nazorat savolining izohi oxirida qaysi kunda o'tilgani yoziladi: "(3-kun)", "(3–4-kun)". */
const DAY_TAG = /\((\d+)(?:–(\d+))?-kun\)/;

/** Xato qilingan savollar bo'yicha haftaning qaysi kunlarini takrorlash kerak: xatosi ko'pi birinchi. */
export function getRepeatDays(explanations: string[]) {
  const counts = new Map<number, number>();

  explanations.forEach((explanation) => {
    const [, from, to = from] = explanation.match(DAY_TAG) ?? [];
    if (!from) return;
    for (let day = Number(from); day <= Number(to); day += 1) {
      counts.set(day, (counts.get(day) ?? 0) + 1);
    }
  });

  return Array.from(counts, ([day, mistakes]) => ({ day, mistakes })).sort(
    (a, b) => b.mistakes - a.mistakes || a.day - b.day
  );
}
