import test from 'node:test';
import assert from 'node:assert/strict';

import { reviewMessage, reminderMessage } from './messages';

// ----------------------------------------------------------------------

const lesson = { number: 9, title: 'Sonlar', minutes: 45, coreMinutes: 20, url: 'https://a/dars/' };

const labels = (message: { reply_markup: { inline_keyboard: { text: string }[][] } }) =>
  message.reply_markup.inline_keyboard.flat().map(({ text }) => text);

test("eslatmada so'zlar soni va faqat so'zlar tugmasi", () => {
  const message = reminderMessage(lesson, { count: 18, url: 'https://a/words/' });

  assert.match(message.text, /18 ta eski so'z: 5 daqiqa/);
  assert.deepEqual(labels(message), [
    'Darsni ochish',
    "Faqat so'zlar: 18 ta",
    "⏰ Vaqtni o'zgartirish",
  ]);
});

test("takrorlaydigan so'z bo'lmasa, faqat dars", () => {
  const message = reminderMessage(lesson, { count: 0, url: 'https://a/words/' });

  assert.doesNotMatch(message.text, /so'z/);
  assert.deepEqual(labels(message), ['Darsni ochish', "⏰ Vaqtni o'zgartirish"]);
});

test("kurs tugagan: faqat so'zlar", () => {
  const message = reviewMessage({ count: 30, url: 'https://a/words/' });

  assert.match(message.text, /30 ta, 8 daqiqa/);
  assert.equal(labels(message)[0], "So'zlarni takrorlash");
});
