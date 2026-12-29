import test from 'node:test';
import assert from 'node:assert/strict';

import { getExercise } from './exercise';
import { course } from '../../../content/russian';

// ----------------------------------------------------------------------

const word = (ru: string, uz: string, level = 0) => ({ ru, uz, level, audio: '/a.mp3' });

const all = [
  word('идти́', 'bormoq, ketmoq (piyoda)'),
  word('е́хать', 'bormoq, ketmoq (transportda)'),
  word('кот', 'mushuk'),
  word('дом', 'uy'),
  word('чай', 'choy'),
];

test("yangi so'z: eshitib tanlash, ma'nosi yaqin variant yo'q", () => {
  Array.from({ length: 20 }).forEach(() => {
    const exercise = getExercise(all[0], all);
    assert.ok(exercise.type === 'listen');
    assert.deepEqual([...exercise.options].sort(), [
      'bormoq, ketmoq (piyoda)',
      'choy',
      'mushuk',
      'uy',
    ]);
  });
});

test("variant yetmasa yoki ovozi bo'lmasa, aytish mashqi", () => {
  assert.equal(getExercise(all[2], all.slice(2)).type, 'recall');
  assert.equal(getExercise({ ...all[2], audio: undefined }, all).type, 'recall');
});

test("so'z mustahkamlangach yoziladi, uzun yoki ko'p variantlisi aytiladi", () => {
  const type = (ru: string, level: number) => getExercise(word(ru, 'x', level), all).type;

  assert.deepEqual(
    [1, 2, 3, 5].map((level) => type('кот', level)),
    ['recall', 'recall', 'type', 'type']
  );
  assert.equal(type('О́чень прия́тно!', 3), 'type');
  assert.equal(type('до́лжен, должна́', 3), 'recall');
  assert.equal(type('Вы не могли́ бы…?', 3), 'recall');
  assert.equal(type('Я немно́го говорю́ по-ру́сски.', 3), 'recall');
});

test("kursdagi deyarli hamma so'zni yozsa bo'ladi", () => {
  const words = course.modules
    .flatMap((module) => module.days.flatMap((day) => day.items))
    .flatMap((item) => (item.type === 'words' && item.data.vocab ? item.data.words : []))
    .map(({ ru, uz }) => word(ru, uz, 3));
  const typed = words.filter((item) => getExercise(item, words).type === 'type');

  assert.ok(typed.length / words.length > 0.9, `${typed.length} / ${words.length}`);
});
