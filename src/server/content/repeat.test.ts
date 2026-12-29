import test from 'node:test';
import assert from 'node:assert/strict';

import { buildSchema } from './format';
import { getRepeatDays } from './repeat';
import { build } from '../../../content/russian/build';

// ----------------------------------------------------------------------

test("takrorlash kerak bo'lgan kunlar: ko'p xatosi birinchi, belgisiz izoh hisobga olinmaydi", () => {
  assert.deepEqual(
    getRepeatDays(['kalit. (4-kun)', 'suv. (2-kun)', 'Bu. (3–4-kun)', "izoh yo'q", '(14-hafta)']),
    [
      { day: 4, mistakes: 2 },
      { day: 2, mistakes: 1 },
      { day: 3, mistakes: 1 },
    ]
  );
});

test("gap tuzish: tinish belgisi va katta harf javobni aytib qo'ymaydi, ism katta qoladi", () => {
  const data = build([
    ['Jasur, bu nima?', 'Жасу́р, что э́то?', { extra: 'кто', also: ['Что э́то, Жасу́р?'] }],
  ]);

  assert.deepEqual(data.sentences[0].answers, [
    ['Жасу́р', 'что', 'э́то'],
    ['что', 'э́то', 'Жасу́р'],
  ]);
  assert.ok(buildSchema.safeParse(data).success);
});

test("gap tuzish: boshqa so'zli javob qabul qilinmaydi", () => {
  assert.equal(
    buildSchema.safeParse(build([['Bu', 'Э́то кот.', { also: ['Кот там.'] }]])).success,
    false
  );
});
