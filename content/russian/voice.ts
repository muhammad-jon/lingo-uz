import { createHash } from 'crypto';

// ----------------------------------------------------------------------

/** Ovozlar sozlamasi: scripts/audio/generate.py */
export type Voice =
  | 'narrator'
  | 'jasur'
  | 'dima'
  | 'anna'
  | 'nilufar'
  | 'lena'
  | 'olga'
  | 'madina'
  | 'viktor'
  | 'rustam'
  | 'sveta'
  /** Sveta tez gapirganda (tinglash mashqi) */
  | 'svetafast';

export type Clip = { file: string; voice: Voice; text: string };

const clips = new Map<string, Clip>();

const LATIN: Record<string, string> = Object.fromEntries(
  'а-a б-b в-v г-g д-d е-e ё-yo ж-j з-z и-i й-y к-k л-l м-m н-n о-o п-p р-r с-s т-t у-u ф-f х-x ц-ts ч-ch ш-sh щ-sch ъ- ы-i ь- э-e ю-yu я-ya'
    .split(' ')
    .map((pair) => pair.split('-') as [string, string])
);

/**
 * Matn uchun ovoz fayli manzili. Bir xil matn va ovoz uchun fayl bitta.
 * Fayllarni `npm run content:audio` yaratadi; jonli ovoz yozilsa, shu nom bilan ustiga qo'yiladi.
 */
export function say(text: string, voice: Voice = 'narrator') {
  const name = Array.from(text.toLowerCase())
    .map((char) => LATIN[char] ?? (/\s/.test(char) ? '-' : ''))
    .join('')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
    .replace(/-$/, '');
  const hash = createHash('sha1').update(text).digest('hex').slice(0, 6);
  const file = `/audio/ru/${voice}/${name}-${hash}.mp3`;

  clips.set(file, { file, voice, text });
  return file;
}

export const getClips = () => Array.from(clips.values());
