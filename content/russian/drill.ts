import type { Drill } from '../../src/server/content/format';

import { say } from './voice';

// ----------------------------------------------------------------------

const VOWEL = /[аоуэыияеёю]/i;

/** Bitta bo'g'in urg'usiz berilsa, sintezator unlini yutadi («не» → "ni"): urg'u bilan aytiladi. */
function sayPart(part: string) {
  const vowels = part.match(/[аоуэыияеёю]/gi) ?? [];
  const plain = part.includes('\u0301') || part.includes('ё') || vowels.length !== 1;
  return say(plain ? part : part.replace(VOWEL, '$&\u0301'));
}

/**
 * `syllables`: "ма мо та". `rounds`: ["ща", "Ш Щ"] — eshitiladi, harf tanlanadi.
 * To'g'ri javob matndan topiladi: variantlardan faqat bittasi so'zda bo'lishi kerak.
 * Topib bo'lmasa, uchinchi bo'lib yoziladi: ["семь", "7 8", "7"].
 */
export function drill(
  syllables: string,
  rounds: [said: string, options: string, answer?: string][]
): Drill {
  return {
    syllables: syllables.split(' ').map((ru) => ({ ru, audio: sayPart(ru) })),
    rounds: rounds.map(([text, choices, right]) => {
      const options = choices.split(' ');
      const matches = options.filter((option) =>
        right ? option === right : text.toLowerCase().includes(option.toLowerCase())
      );
      if (matches.length !== 1) throw new Error(`Harf mashqi: «${text}» uchun javob bitta emas`);
      return { text, audio: sayPart(text), options, answer: options.indexOf(matches[0]) };
    }),
  };
}
