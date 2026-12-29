import 'server-only';

import { loadWordPlan } from './plan';
import { requireUser } from '../current-user';

import type { Words } from '../content/format';

// ----------------------------------------------------------------------

type Word = Words['words'][number];

export type DueWord = Pick<Word, 'ru' | 'uz' | 'example' | 'audio'> & { key: string };

/** Brauzerga faqat keraklisi yuboriladi */
export const toDueWord = ({ key, ru, uz, example, audio }: DueWord): DueWord => ({
  key,
  ru,
  uz,
  example,
  audio,
});

export const getWordPlan = async (courseSlug: string) =>
  loadWordPlan(await requireUser(), courseSlug);
