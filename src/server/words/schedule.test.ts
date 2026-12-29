import test from 'node:test';
import assert from 'node:assert/strict';

import { course } from '../../../content/russian';
import {
  addDays,
  gradeWord,
  getWordKey,
  shouldSave,
  getReviewPlan,
  LEARNED_LEVEL,
} from './schedule';

// ----------------------------------------------------------------------

const TODAY = '2027-01-10';

const YESTERDAY = '2027-01-09';

test("bilgan sari oraliq uzayadi: 3, 7, 16, 35, 80 kun, keyin o'rganildi", () => {
  let state = { level: 0, dueOn: TODAY };
  let last = YESTERDAY;
  const gaps = Array.from({ length: 6 }, () => {
    const today = state.dueOn;
    state = gradeWord(state.level, 'known', last, today);
    last = today;
    return (Date.parse(state.dueOn) - Date.parse(today)) / 86400000;
  });

  assert.deepEqual(gaps, [3, 7, 16, 35, 80, 80]);
  assert.equal(state.level, LEARNED_LEVEL);
});

test("bilmagan so'z ertaga qaytadi, lekin nolga tushmaydi", () => {
  assert.deepEqual(gradeWord(5, 'unknown', YESTERDAY, TODAY), { level: 3, dueOn: '2027-01-11' });
  assert.deepEqual(gradeWord(1, 'unknown', YESTERDAY, TODAY), { level: 0, dueOn: '2027-01-11' });
});

test("oson so'z ikki marta so'raladi", () => {
  const first = gradeWord(0, 'easy', YESTERDAY, TODAY);

  assert.deepEqual(first, { level: 3, dueOn: '2027-01-26' });
  assert.equal(gradeWord(first.level, 'easy', TODAY, first.dueOn).level, LEARNED_LEVEL);
});

test("uzoq tanaffusdan keyin ham bilsa, oraliq tanaffusdan qisqa bo'lmaydi", () => {
  assert.deepEqual(gradeWord(1, 'known', '2026-12-20', TODAY), { level: 4, dueOn: '2027-02-14' });
  // Juda uzoq tanaffusning o'zi "o'rganildi" qilmaydi
  assert.equal(gradeWord(1, 'known', '2026-01-01', TODAY).level, LEARNED_LEVEL - 1);
});

test("urg'u tuzatilsa ham so'z o'sha so'z", () => {
  assert.equal(getWordKey('хо́стел'), getWordKey('хосте́л'));
});

const word = (key: string, learnedOn: string) => ({ key, learnedOn });

test("navbat: kecha bilmagani birinchi, keyin oralig'iga nisbatan ko'p kechikkani", () => {
  const words = [
    word('bugun', TODAY),
    word('uzoq', '2026-10-01'),
    word('kecha', YESTERDAY),
    word('kecha', YESTERDAY),
    word('kutadi', '2027-01-01'),
    word('qisqa', '2027-01-01'),
    word('bilmadi', '2026-12-01'),
    word('tayyor', '2026-01-01'),
  ];
  const states = [
    { word: 'uzoq', level: 4, dueOn: '2027-01-05', misses: 0, reviewedOn: '2026-12-01' },
    { word: 'kutadi', level: 1, dueOn: '2027-01-11', misses: 0, reviewedOn: '2027-01-08' },
    { word: 'qisqa', level: 1, dueOn: '2027-01-07', misses: 0, reviewedOn: '2027-01-04' },
    // Pog'onasi baland, lekin kecha unutgan: mustahkam emas
    { word: 'bilmadi', level: 3, dueOn: TODAY, misses: 1, reviewedOn: YESTERDAY },
    {
      word: 'tayyor',
      level: LEARNED_LEVEL,
      dueOn: '2026-12-01',
      misses: 0,
      reviewedOn: '2026-09-01',
    },
  ];

  const plan = getReviewPlan(words, states, TODAY);

  assert.deepEqual(
    plan.due.map(({ key }) => key),
    ['bilmadi', 'qisqa', 'uzoq', 'kecha']
  );
  assert.deepEqual([plan.total, plan.strong, plan.learned], [7, 2, 1]);
});

test("kunlik me'yor: 20, ko'p yig'ilsa 30 yoki 40; bugun qilingani ayriladi", () => {
  const plan = (due: number, done: number) =>
    getReviewPlan(
      Array.from({ length: due + done }, (_, index) => word(`${index}`, YESTERDAY)),
      Array.from({ length: done }, (_, index) => ({
        word: `${index}`,
        level: 1,
        dueOn: addDays(TODAY, 3),
        misses: 0,
        reviewedOn: TODAY,
      })),
      TODAY
    );

  const today = (due: number, done: number) => plan(due, done).todayCount;
  const lesson = (due: number, done: number) => plan(due, done).lessonCount;

  assert.deepEqual([today(5, 0), today(40, 0), today(100, 0), today(500, 0)], [5, 20, 30, 40]);
  assert.deepEqual([today(20, 20), today(80, 20), today(70, 30)], [0, 10, 0]);
  // Dars boshida ko'pi bilan 20 ta, shu kuni ikkinchi marta chiqmaydi
  assert.deepEqual(
    [lesson(5, 0), lesson(500, 0), lesson(490, 10), lesson(480, 20)],
    [5, 20, 10, 0]
  );
});

test("qiyin so'zlar: ko'p xato qilingani birinchi, mustahkam bo'lgach chiqib ketadi", () => {
  const state = (name: string, level: number, misses: number) => ({
    word: name,
    level,
    misses,
    dueOn: '2027-02-01',
    reviewedOn: '2027-01-05',
  });
  const plan = getReviewPlan(
    ['yangi', 'bir', 'uch', 'yengdi'].map((key) => word(key, '2027-01-01')),
    [state('bir', 1, 1), state('uch', 2, 3), state('yengdi', 3, 5)],
    TODAY
  );

  assert.deepEqual(
    plan.hard.map(({ key }) => key),
    ['uch', 'bir']
  );
});

test("rejadan tashqari mashq: bilgani o'zgartirmaydi, bilmagani kuniga bir marta yoziladi", () => {
  const early = { failed: false, level: 2, dueOn: '2027-01-15', lastSeen: '2027-01-08' };

  assert.equal(shouldSave(early, 'known', TODAY), false);
  assert.equal(shouldSave(early, 'easy', TODAY), false);
  assert.equal(shouldSave(early, 'unknown', TODAY), true);
  assert.equal(
    shouldSave({ ...early, failed: true, lastSeen: TODAY, dueOn: '2027-01-11' }, 'unknown', TODAY),
    false
  );
  assert.equal(shouldSave({ ...early, dueOn: TODAY }, 'known', TODAY), true);
  // O'rganilgan so'z unutilgan bo'lsa, navbatga qaytadi
  const learned = { ...early, level: LEARNED_LEVEL, dueOn: '2026-12-01' };
  assert.equal(shouldSave(learned, 'known', TODAY), false);
  assert.equal(shouldSave(learned, 'unknown', TODAY), true);
});

test("ikki so'zning tarjimasi bir xil emas: o'quvchi qaysi biri so'ralganini biladi", () => {
  const byUz = new Map<string, string>();

  course.modules
    .flatMap((module) => module.days.flatMap((day) => day.items))
    .flatMap((item) => (item.type === 'words' && item.data.vocab ? item.data.words : []))
    .forEach(({ ru, uz }) => {
      const key = getWordKey(ru);
      assert.equal(byUz.get(uz.toLowerCase()) ?? key, key, uz);
      byUz.set(uz.toLowerCase(), key);
    });
});
