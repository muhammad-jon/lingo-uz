import { createHash } from 'crypto';

import type { Quiz, Build, Drill, Words, Dialog, Notebook, Question } from '../content/format';

// ----------------------------------------------------------------------

/** Tekshiruvchi bitta belgi qo'yadigan bo'lak: so'z, replika, savol yoki matn. */
export type ReviewEntry = {
  /** Mazmun xeshi: kurs qayta yuklansa belgi saqlanadi, matn tuzatilsa qayta tekshiriladi */
  key: string;
  speaker?: string;
  ru?: string;
  uz?: string;
  hint?: string;
  example?: string;
  audio?: string;
  options?: { text: string; correct: boolean }[];
  /** Markdown */
  body?: string;
  /** Asosan o'zbekcha izoh: o'zbekchani bilmaydigan tekshiruvchiga kerak emas */
  uzbek?: boolean;
};

export type ReviewItem = { type: string; title: string; entries: ReviewEntry[] };

type SourceItem = { type: string; title: string; body: string; data: unknown };

const CYRILLIC = /[а-яё]/i;

function entry(content: Omit<ReviewEntry, 'key'>): ReviewEntry {
  const key = createHash('sha256').update(JSON.stringify(content)).digest('hex').slice(0, 24);
  return { key, ...content };
}

const text = (body: string): ReviewEntry[] =>
  CYRILLIC.test(body) ? [{ ...entry({ body }), uzbek: true }] : [];

function question(q: Question): ReviewEntry {
  const options =
    'options' in q
      ? q.options.map((option, index) => ({ text: option, correct: index === q.answer }))
      : q.accept.map((option) => ({ text: option, correct: true }));

  const result = entry({
    ru: q.question,
    uz: q.explanation,
    audio: q.audio,
    options,
  });

  return q.audio || options.some((option) => CYRILLIC.test(option.text))
    ? result
    : { ...result, uzbek: true };
}

const hasRussian = (e: ReviewEntry) => !!e.audio || CYRILLIC.test(JSON.stringify(e));

/** Ruscha matni yoki ovozi bor bo'laklar, darsdagi tartibda. */
export function getEntries({ type, body, data }: SourceItem): ReviewEntry[] {
  const entries = text(body);

  if (data) {
    if (type === 'words' || type === 'grammar') {
      entries.push(...(data as Words).words.map(({ sign, ...word }) => entry(word)));
    } else if (type === 'dialog') {
      const { scenes, choice, after } = data as Dialog;
      entries.push(...scenes.flatMap((scene) => scene.lines.map(entry)));
      if (choice) entries.push(question(choice));
      entries.push(...text(after));
    } else if (type === 'drill') {
      const { syllables, rounds } = data as Drill;
      entries.push(
        ...[...syllables, ...rounds.map((r) => ({ ru: r.text, audio: r.audio }))].map(entry)
      );
    } else if (type === 'build') {
      entries.push(
        ...(data as Build).sentences.map(({ ru, uz, audio }) => entry({ ru, uz, audio }))
      );
    } else if (type === 'notebook') {
      const { copy = [], dictation, own } = data as Notebook;
      entries.push(...[...copy, ...dictation].map(entry), entry({ ru: own.sample, uz: own.task }));
    } else if (type === 'quiz') {
      entries.push(...(data as Quiz).questions.map(question));
    }
  }

  return entries.filter(hasRussian);
}

/** Bir xil bo'lak ikkinchi marta ko'rsatilmaydi. Dialog esa kontekst uchun to'liq qoladi. */
export function createItemReader() {
  const seen = new Set<string>();

  return (item: SourceItem): ReviewItem => {
    const entries = getEntries(item).filter(({ key }) => item.type === 'dialog' || !seen.has(key));
    const unique = entries.filter(
      ({ key }, index) => entries.findIndex((other) => other.key === key) === index
    );

    entries.forEach(({ key }) => seen.add(key));

    return {
      type: item.type,
      title: item.title,
      entries: item.type === 'dialog' ? entries : unique,
    };
  };
}
