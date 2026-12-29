import test from 'node:test';
import assert from 'node:assert/strict';

import { courseSchema } from './format';
import { course } from '../../../content/russian';

// ----------------------------------------------------------------------

const withItem = (item: object) => ({
  slug: 'kurs',
  title: 'Kurs',
  description: 'Tavsif',
  status: 'draft',
  modules: [
    { slug: 'm', title: 'M', days: [{ slug: 'd', title: 'D', summary: 'S', items: [item] }] },
  ],
});

const words = (word: object) =>
  withItem({ type: 'words', title: 'W', data: { words: [{ ru: 'да', uz: 'ha', ...word }] } });

test('rus tili kursi formatga mos', () => {
  courseSchema.parse(course);
});

test("ovoz faqat /audio/ ichidagi mp3 yoki https bo'ladi", () => {
  assert.ok(courseSchema.safeParse(words({ audio: '/audio/ru/narrator/da-1a2b3c.mp3' })).success);
  assert.ok(courseSchema.safeParse(words({ audio: 'https://example.com/da.mp3' })).success);
  ['/audio/../secret.mp3', '//evil.com/a.mp3', 'http://example.com/a.mp3'].forEach((audio) =>
    assert.equal(courseSchema.safeParse(words({ audio })).success, false, audio)
  );
});

test("dialogdagi savolning javobi variantlardan tashqarida bo'lmaydi", () => {
  const dialog = (answer: number) =>
    withItem({
      type: 'dialog',
      title: 'D',
      data: {
        scenes: [{ lines: [{ speaker: 'Jasur', ru: 'Да.', uz: 'Ha.' }] }],
        choice: { question: '?', options: ['a', 'b'], answer, explanation: 'x' },
      },
    });
  assert.ok(courseSchema.safeParse(dialog(1)).success);
  assert.equal(courseSchema.safeParse(dialog(2)).success, false);
});

test("maqsadga bog'liq qism ikkala maqsad uchun ham yoziladi", () => {
  const mission = (goal: string) => ({
    type: 'exercise',
    title: goal,
    body: 'B',
    minutes: 5,
    goal,
  });
  const day = (items: object[]) => {
    const input = withItem(items[0]);
    input.modules[0].days[0].items = items;
    return courseSchema.safeParse(input).success;
  };
  assert.ok(day([mission('life'), mission('work')]));
  assert.equal(day([mission('life')]), false);
  // «Bajarildi» belgisi tur va sarlavhaga bog'langan
  assert.equal(day([mission('life'), mission('work'), mission('life'), mission('work')]), false);
});
