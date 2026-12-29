import path from 'path';
import test from 'node:test';
import { existsSync } from 'fs';
import assert from 'node:assert/strict';

import { course } from '../../content/russian';
import { getBadges, getPictures, getBadgeImage } from './achievements';

import type { Roadmap } from './queries/courses';

// ----------------------------------------------------------------------

const week = (...done: boolean[]) =>
  ({ days: done.map((value) => ({ done: value })) }) as Roadmap['modules'][number];

test('nishon haftaning hamma kuni tugagandagina beriladi', () => {
  const badges = getBadges({ modules: [week(true, true), week(true, false), week()] });

  assert.deepEqual(
    badges.map(({ number, done, earned }) => [number, done, earned]),
    [
      [1, 2, true],
      [2, 1, false],
      [3, 0, false],
    ]
  );
});

test('kursning har haftasiga nishon chizilgan', () => {
  course.modules.forEach((_, index) => {
    const file = getBadgeImage(index + 1);
    assert.ok(existsSync(path.join('public', file)), file);
  });
});

test("rasm so'z mustahkamlangani sari rangga kiradi", () => {
  const word = (key: string, image?: string) => ({ key, ru: key, uz: key, image });
  const state = (key: string, level: number, strong = false) => ({ key, level, strong });

  const pictures = getPictures(
    [
      word('yangi', 'a'),
      word('kulrang', 'b'),
      word('yarim', 'c'),
      word('unutgan', 'd'),
      word('kuchli', 'e'),
      word('rasmsiz'),
      word('kuchli', 'e'),
    ],
    [state('kulrang', 0), state('yarim', 1), state('unutgan', 4), state('kuchli', 3, true)]
  );

  assert.deepEqual(
    pictures.map(({ key, color }) => [key, color]),
    [
      ['yangi', null],
      ['kulrang', 0],
      ['yarim', 1 / 3],
      ['unutgan', 2 / 3],
      ['kuchli', 1],
    ]
  );
});
