import test from 'node:test';
import assert from 'node:assert/strict';

import { calcStreak } from './streak';

test('ketma-ket kunlar sanaladi, oy chegarasidan ham', () => {
  assert.equal(calcStreak(['2027-03-01', '2027-02-28', '2027-02-27'], '2027-03-01'), 3);
});

test("bugun o'qilmagan bo'lsa kechagi ketma-ketlik saqlanadi", () => {
  assert.equal(calcStreak(['2027-01-09', '2027-01-08'], '2027-01-10'), 2);
});

test("uzilish va bo'sh holat", () => {
  assert.equal(calcStreak(['2027-01-10', '2027-01-08'], '2027-01-10'), 1);
  assert.equal(calcStreak(['2027-01-08'], '2027-01-10'), 0);
  assert.equal(calcStreak([], '2027-01-10'), 0);
});
