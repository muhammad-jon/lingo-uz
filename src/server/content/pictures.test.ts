import path from 'path';
import test from 'node:test';
import { existsSync } from 'fs';
import assert from 'node:assert/strict';

import { course } from '../../../content/russian';

// ----------------------------------------------------------------------

const items = course.modules.flatMap((module) => module.days.flatMap((day) => day.items));

test('kursda yozilgan hamma rasm public/ da bor', () => {
  const files = new Set(JSON.stringify(course).match(/\/images\/[^"]+/g));

  assert.ok(files.size > 40);
  files.forEach((file) => assert.ok(existsSync(path.join('public', file)), file));
});

test("lug'at so'zi va qahramonga rasm bog'lanadi, mavhum so'zga yo'q", () => {
  const words = items.flatMap((item) => (item.type === 'words' ? item.data.words : []));
  const image = (ru: string) => words.find((word) => word.ru === ru && word.image)?.image;

  assert.equal(image('ключ'), '/images/course/klyuch.webp');
  assert.equal(image('До́брое у́тро!'), '/images/course/utro.webp');
  assert.equal(image('да'), undefined);

  const lines = items.flatMap((item) =>
    item.type === 'dialog' ? item.data.scenes.flatMap((scene) => scene.lines) : []
  );
  assert.ok(lines.every((line) => line.speaker !== 'Jasur' || line.image?.endsWith('/jasur.webp')));
});
