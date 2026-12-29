import test from 'node:test';
import assert from 'node:assert/strict';

import { getEntries, createItemReader } from './entries';

// ----------------------------------------------------------------------

const words = (...list: object[]) => ({
  type: 'words',
  title: "So'zlar",
  body: '',
  data: { hide: 'none', words: list },
});

const KOT = { ru: 'кот', uz: 'mushuk', audio: '/audio/ru/narrator/kot.mp3' };

test("belgi matnga bog'langan: o'zgarmasa saqlanadi, tuzatilsa yangilanadi", () => {
  const [a] = getEntries(words(KOT));
  const [b] = getEntries(words({ ...KOT }));
  const [c] = getEntries(words({ ...KOT, uz: 'pishak' }));

  assert.equal(a.key, b.key);
  assert.notEqual(a.key, c.key);
});

test('takror faqat dialogda qoladi', () => {
  const read = createItemReader();
  const line = { speaker: 'Jasur', ru: 'Кот!', uz: 'Mushuk!' };
  const dialog = {
    type: 'dialog',
    title: 'Dialog',
    body: '',
    data: { scenes: [{ lines: [line, line] }], after: '' },
  };

  assert.equal(read(words(KOT, KOT)).entries.length, 1);
  assert.equal(read(words(KOT)).entries.length, 0);
  assert.equal(read(dialog).entries.length, 2);
  assert.equal(read(dialog).entries.length, 2);
});

test("ruschasi yo'q matn chiqmaydi, savolda to'g'ri javob belgilanadi", () => {
  const entries = getEntries({
    type: 'quiz',
    title: 'Test',
    body: 'Shunchaki taxmin qiling, xato qilish mumkin.',
    data: {
      questions: [
        { question: 'КАССА?', options: ['Kafe', 'Kassa'], answer: 1, explanation: 'С = s' },
        { question: 'Mushuk?', accept: ['кот'], explanation: 'k-o-t' },
      ],
    },
  });

  assert.equal(entries.length, 2);
  // Variantlari ruscha bo'lmagan savol o'zbekcha izohlar qatoriga o'tadi
  assert.deepEqual(
    entries.map((e) => !!e.uzbek),
    [true, false]
  );
  assert.deepEqual(
    entries[0].options?.map((o) => o.correct),
    [false, true]
  );
  assert.deepEqual(entries[1].options, [{ text: 'кот', correct: true }]);
});

test("daftar: so'z, eshitib yoziladigan gap va namuna tekshiruvga chiqadi", () => {
  const entries = getEntries({
    type: 'notebook',
    title: 'Bugungi yozuv',
    body: '',
    data: {
      copy: [KOT],
      dictation: [{ ru: 'Кто там?', uz: 'Kim?', audio: KOT.audio }],
      own: { task: 'Salom bering', sample: 'Приве́т!' },
    },
  });

  assert.deepEqual(
    entries.map(({ ru }) => ru),
    ['кот', 'Кто там?', 'Приве́т!']
  );
});
