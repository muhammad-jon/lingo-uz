import { S } from './scenes.js';
import { shot } from './kit.js';

/** Saytda eng kattasi 140px ko'rinadi, telefon ekrani uchun zaxirasi bilan */
const SIZE = 320;

const names = Object.keys(S);
document.body.style.cssText = 'margin:12px;display:flex;flex-wrap:wrap;gap:12px';

for (const name of names) {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high';
  context.drawImage(shot(S[name]), 0, 0, SIZE, SIZE);
  canvas.style.cssText = 'width:198px;border-radius:36px';
  document.body.append(canvas);
  const file = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.84));
  await fetch(`/${name}.webp`, { method: 'POST', body: file });
}

document.title = `Tayyor: ${names.length} ta rasm`;
