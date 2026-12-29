import test from 'node:test';
import assert from 'node:assert/strict';

import { getStreakState } from './streak';

// ----------------------------------------------------------------------

const count = (dates: string[], today: string) => getStreakState(dates, today).count;

test('ketma-ket kunlar sanaladi, oy chegarasidan ham', () => {
  assert.equal(count(['2027-03-01', '2027-02-28', '2027-02-27'], '2027-03-01'), 3);
});

test("bugun o'qilmagan bo'lsa olov saqlanadi", () => {
  assert.equal(count(['2027-01-09', '2027-01-08'], '2027-01-10'), 2);
  assert.equal(count([], '2027-01-10'), 0);
});

test('haftada bir kun qoldirsa kechiriladi, ikkinchisida uziladi', () => {
  assert.equal(count(['2027-01-08', '2027-01-10'], '2027-01-10'), 2);
  assert.equal(count(['2027-01-08'], '2027-01-10'), 1);
  // Ketma-ket ikki kun
  assert.equal(count(['2027-01-07'], '2027-01-10'), 0);
  // 9 va 12-yanvar: orasi bir haftadan kam
  assert.equal(count(['2027-01-08', '2027-01-10', '2027-01-11', '2027-01-13'], '2027-01-13'), 1);
  // 9 va 16-yanvar: bir hafta o'tdi
  const days = [8, 10, 11, 12, 13, 14, 15, 17].map((day) => `2027-01-${day < 10 ? '0' : ''}${day}`);
  assert.equal(count(days, '2027-01-17'), 8);
});

test('shu hafta dushanbadan boshlanadi', () => {
  // 2027-01-14 — payshanba
  assert.deepEqual(getStreakState(['2027-01-11', '2027-01-13'], '2027-01-14'), {
    count: 2,
    week: ['done', 'spare', 'done', 'today', 'future', 'future', 'future'],
    hasSpare: false,
  });
  assert.deepEqual(getStreakState(['2027-01-17'], '2027-01-17').week, [
    ...Array.from({ length: 6 }, () => 'missed'),
    'done',
  ]);
  assert.equal(getStreakState(['2027-01-14'], '2027-01-14').hasSpare, true);
});
