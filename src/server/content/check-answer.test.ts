import test from 'node:test';
import assert from 'node:assert/strict';

import { isCorrect } from './check-answer';

// ----------------------------------------------------------------------

const typed = (...accept: string[]) => ({ question: '?', explanation: '-', accept });

test("yozma javobda urg'u, ё/е, katta harf va tinish belgisi farq qilmaydi", () => {
  const question = typed('Ещё ко́фе, пожа́луйста!');
  assert.ok(isCorrect(question, '  еще кофе пожалуйста '));
  assert.ok(isCorrect(question, 'ЕЩЁ КОФЕ, ПОЖАЛУЙСТА.'));
  assert.equal(isCorrect(question, 'ещё кофе'), false);
});

test("telefon raqamini istalgancha bo'lib yozish mumkin", () => {
  ['3806', '38-06', '3 8 0 6', '3, 8, 0, 6'].forEach((answer) =>
    assert.ok(isCorrect(typed('3806'), answer), answer)
  );
  assert.equal(isCorrect(typed('3806'), '3860'), false);
});

test('«й» harfi «и» ga aylanib qolmaydi', () => {
  assert.ok(isCorrect(typed('чай'), 'чаи\u0306'));
  assert.equal(isCorrect(typed('чай'), 'чаи'), false);
});

test("bir nechta to'g'ri javob va variantli savol", () => {
  assert.ok(isCorrect(typed('семь', '7'), '7'));
  const choice = { question: '?', explanation: '-', options: ['a', 'b'], answer: 0 };
  assert.ok(isCorrect(choice, '0'));
  assert.equal(isCorrect(choice, '1'), false);
  assert.equal(isCorrect(choice, undefined), false);
});
