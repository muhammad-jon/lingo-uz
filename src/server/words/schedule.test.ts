import test from 'node:test';
import assert from 'node:assert/strict';

import { gradeWord, getWordKey, getDueWords } from './schedule';

// ----------------------------------------------------------------------

const TODAY = '2027-01-10';

test('bilgan sari oraliq uzayadi: 2, 4, 7, 14, 30, 60, 60 kun', () => {
  let level = 0;
  const dates = Array.from({ length: 7 }, () => {
    const next = gradeWord(level, true, TODAY);
    ({ level } = next);
    return next.dueOn;
  });

  assert.deepEqual(dates, [
    '2027-01-12',
    '2027-01-14',
    '2027-01-17',
    '2027-01-24',
    '2027-02-09',
    '2027-03-11',
    '2027-03-11',
  ]);
});

test("bilmagan so'z ertaga qaytadi va boshidan boshlaydi", () => {
  assert.deepEqual(gradeWord(5, false, TODAY), { level: 0, dueOn: '2027-01-11' });
});

test("urg'u tuzatilsa ham so'z o'sha so'z", () => {
  assert.equal(getWordKey('хо́стел'), getWordKey('хосте́л'));
});

test("bugungi navbat: yangi so'z ertasiga, muddati o'tgani birinchi, takrori bir marta", () => {
  const word = (key: string, learnedOn: string) => ({ key, learnedOn });
  const words = [
    word('bugun', TODAY),
    word('kecha', '2027-01-09'),
    word('kecha', '2027-01-09'),
    word('kutadi', '2027-01-01'),
    word('eski', '2027-01-01'),
    word('yomon', '2027-01-01'),
  ];
  const states = [
    { word: 'kutadi', level: 3, dueOn: '2027-01-11' },
    { word: 'eski', level: 2, dueOn: '2027-01-08' },
    { word: 'yomon', level: 0, dueOn: '2027-01-08' },
  ];

  assert.deepEqual(
    getDueWords(words, states, TODAY).map(({ key }) => key),
    ['yomon', 'eski', 'kecha']
  );
});
