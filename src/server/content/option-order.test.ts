import test from 'node:test';
import assert from 'node:assert/strict';

import { getOptionOrder } from './option-order';
import { course } from '../../../content/russian';

// ----------------------------------------------------------------------

test("variantlar tartibi doimiy, hech biri yo'qolmaydi", () => {
  const order = getOptionOrder('Bu nima?', ['choy', 'kofe', 'suv']);

  assert.deepEqual(order, getOptionOrder('Bu nima?', ['choy', 'kofe', 'suv']));
  assert.deepEqual([...order].sort(), [0, 1, 2]);
});

test("tartibli variantlar o'z o'rnida qoladi", () => {
  assert.deepEqual(getOptionOrder("Urg'u?", ["birinchi bo'g'inda", "oxirgi bo'g'inda"]), [0, 1]);
  assert.deepEqual(getOptionOrder('Nechta?', ['7', '8', '9']), [0, 1, 2]);
});

test("to'g'ri javobni har haftada o'rnidan topib bo'lmaydi", () => {
  course.modules.forEach((module) => {
    const places = module.days
      .flatMap((day) => day.items)
      .flatMap((item) => (item.type === 'quiz' ? item.data.questions : []))
      .flatMap((q) =>
        'options' in q && q.options.length === 3
          ? [getOptionOrder(q.question, q.options).indexOf(q.answer)]
          : []
      );

    [0, 1, 2].forEach((place) => {
      const share = places.filter((p) => p === place).length / places.length;
      assert.ok(share < 0.55, `${module.slug}: ${place + 1}-o'rin ${Math.round(share * 100)}%`);
    });
  });
});
