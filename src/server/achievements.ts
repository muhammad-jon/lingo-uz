import { STRONG_LEVEL } from './words/schedule';

import type { Roadmap } from './queries/courses';

// ----------------------------------------------------------------------

/** Chizilishi: scripts/art. Kursning har haftasiga bittadan. */
export const getBadgeImage = (number: number) => `/images/course/nishon-${number}.webp`;

export type Badge = {
  /** Hafta raqami */
  number: number;
  image: string;
  done: number;
  total: number;
  earned: boolean;
};

/** Haftaning hamma kuni tugatilsa, nishon beriladi. Alohida saqlanmaydi: kun bekor qilinsa, qaytib olinadi. */
export const getBadges = ({ modules }: Pick<Roadmap, 'modules'>): Badge[] =>
  modules.map(({ days }, index) => {
    const done = days.filter((day) => day.done).length;
    return {
      number: index + 1,
      image: getBadgeImage(index + 1),
      done,
      total: days.length,
      earned: days.length > 0 && done === days.length,
    };
  });

// ----------------------------------------------------------------------

type PictureWord = { key: string; ru: string; uz: string; image?: string; audio?: string };

export type CollectionPicture = Omit<PictureWord, 'image'> & {
  image: string;
  /** null: so'z hali o'tilmagan. Aks holda rangi: 0 — kulrang, 1 — to'liq. */
  color: number | null;
};

/** Rasm so'z mustahkamlangani sari rangga kiradi. Bilmay qolgan so'zning rangi biroz qochadi. */
export function getPictures(
  words: PictureWord[],
  learned: { key: string; level: number; strong: boolean }[]
): CollectionPicture[] {
  const states = new Map(learned.map((word) => [word.key, word]));
  const seen = new Set<string>();

  return words.flatMap(({ image, ...word }) => {
    if (!image || seen.has(word.key)) return [];
    seen.add(word.key);

    const state = states.get(word.key);
    const color =
      state && (state.strong ? 1 : Math.min(state.level, STRONG_LEVEL - 1) / STRONG_LEVEL);

    return [{ ...word, image, color: color ?? null }];
  });
}
