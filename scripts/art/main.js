import { S } from './scenes.js';
import { shot } from './kit.js';
import { WEEK_5 } from './week-5.js';
import { WEEK_6 } from './week-6.js';
import { WEEK_7 } from './week-7.js';
import { WEEK_8 } from './week-8.js';
import { WEEK_9 } from './week-9.js';
import { WEEK_10 } from './week-10.js';
import { WEEK_11 } from './week-11.js';
import { WEEK_12 } from './week-12.js';
import { WEEK_13 } from './week-13.js';
import { WEEK_14 } from './week-14.js';
import { WEEK_15 } from './week-15.js';
import { WEEK_16 } from './week-16.js';

/** Saytda eng kattasi 140px ko'rinadi, telefon ekrani uchun zaxirasi bilan */
const SIZE = 320;

const WEEKS = {
  5: WEEK_5,
  6: WEEK_6,
  7: WEEK_7,
  8: WEEK_8,
  9: WEEK_9,
  10: WEEK_10,
  11: WEEK_11,
  12: WEEK_12,
  13: WEEK_13,
  14: WEEK_14,
  15: WEEK_15,
  16: WEEK_16,
};
const week = new URLSearchParams(location.search).get('week');
const scenes = week ? WEEKS[week] : Object.assign({}, S, ...Object.values(WEEKS));
const names = Object.keys(scenes);
document.body.style.cssText = 'margin:12px;display:flex;flex-wrap:wrap;gap:12px';

for (const name of names) {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high';
  context.drawImage(shot(scenes[name]), 0, 0, SIZE, SIZE);
  canvas.style.cssText = 'width:198px;border-radius:36px';
  document.body.append(canvas);
  const file = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.84));
  await fetch(`/${name}.webp`, { method: 'POST', body: file });
}

document.title = `Tayyor: ${names.length} ta rasm`;
