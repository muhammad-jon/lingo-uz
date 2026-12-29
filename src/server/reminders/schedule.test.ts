import test from 'node:test';
import assert from 'node:assert/strict';

import { planReminder, getTashkentTime } from './schedule';

// ----------------------------------------------------------------------

const base = { today: '2027-01-10', remindedOn: null, misses: 0, activeOn: null, doneToday: false };

test('Toshkent vaqti: kun UTC dan oldin almashadi', () => {
  assert.deepEqual(getTashkentTime(new Date('2027-01-09T19:30:00Z')), {
    today: '2027-01-10',
    hour: 0,
  });
});

test('birinchi eslatma yuboriladi, kuniga bittadan oshmaydi', () => {
  assert.deepEqual(planReminder(base), { send: true, misses: 1 });
  assert.equal(planReminder({ ...base, remindedOn: '2027-01-10' }).send, false);
});

test("bugungi dars tugagan bo'lsa yuborilmaydi", () => {
  assert.equal(planReminder({ ...base, doneToday: true }).send, false);
});

test('3 ta javobsiz eslatmadan keyin haftada bitta', () => {
  const quiet = { ...base, misses: 3, activeOn: '2027-01-01' };
  assert.equal(planReminder({ ...base, misses: 2, remindedOn: '2027-01-09' }).send, true);
  assert.equal(planReminder({ ...quiet, remindedOn: '2027-01-09' }).send, false);
  assert.equal(planReminder({ ...quiet, remindedOn: '2027-01-04' }).send, false);
  assert.equal(planReminder({ ...quiet, remindedOn: '2027-01-03' }).send, true);
});

test("o'quvchi qaytsa, yana har kuni", () => {
  assert.deepEqual(
    planReminder({ ...base, misses: 5, remindedOn: '2027-01-09', activeOn: '2027-01-09' }),
    { send: true, misses: 1 }
  );
});
