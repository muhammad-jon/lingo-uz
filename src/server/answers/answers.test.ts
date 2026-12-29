import test from 'node:test';
import assert from 'node:assert/strict';

import { getAccuracy, getHardQuestions } from './stats';
import { getQuestions, getQuestionKey } from './questions';

// ----------------------------------------------------------------------

const KASSA = { question: 'КАССА?', options: ['Kafe', 'Kassa'], answer: 1, explanation: 'С = s' };

test("savol kaliti izoh va maydonlar tartibiga bog'liq emas", () => {
  const { question, options, answer } = KASSA;

  assert.equal(
    getQuestionKey(KASSA),
    getQuestionKey({ explanation: 'boshqa', answer, options, question })
  );
  assert.notEqual(getQuestionKey(KASSA), getQuestionKey({ ...KASSA, answer: 0 }));
});

test('savollar testdan va dialog tanlovidan olinadi', () => {
  assert.equal(getQuestions({ type: 'quiz', data: { questions: [KASSA, KASSA] } }).length, 2);
  assert.equal(getQuestions({ type: 'dialog', data: { scenes: [], choice: KASSA } }).length, 1);
  assert.equal(getQuestions({ type: 'dialog', data: { scenes: [] } }).length, 0);
  assert.equal(getQuestions({ type: 'video', data: null }).length, 0);
});

test("qiyin savollar: xatosi ko'pi birinchi, xatosizi chiqmaydi", () => {
  const row = (userId: string, questionKey: string, correct: boolean, answer = 'x') => ({
    userId,
    dayId: 'd',
    questionKey,
    correct,
    answer,
  });
  const rows = [
    row('1', 'oson', true),
    row('1', 'orta', false),
    row('2', 'orta', true),
    row('1', 'qiyin', false, 'a'),
    row('2', 'qiyin', false, 'b'),
    row('3', 'qiyin', false, 'b'),
  ];
  const hard = getHardQuestions(rows);

  assert.deepEqual(
    hard.map((stat) => stat.questionKey),
    ['qiyin', 'orta']
  );
  assert.deepEqual(hard[0].wrongAnswers, [
    { answer: 'b', count: 2 },
    { answer: 'a', count: 1 },
  ]);
  assert.equal(getAccuracy(rows), 33);
  assert.equal(getAccuracy([]), null);
});
