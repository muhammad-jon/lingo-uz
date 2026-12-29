import test from 'node:test';
import assert from 'node:assert/strict';

import { drillSchema } from './format';
import { drill } from '../../../content/russian/drill';

// ----------------------------------------------------------------------

test("harf mashqi: to'g'ri javob aytilgan bo'g'indan topiladi", () => {
  const data = drill('ша ща', [
    ['ща', 'Ш Щ'],
    ['мой', 'И Й'],
  ]);

  assert.deepEqual(
    data.rounds.map(({ options, answer }) => options[answer]),
    ['Щ', 'Й']
  );
  assert.ok(drillSchema.safeParse(data).success);
});

test("harf mashqi: javobi noaniq savol yozib bo'lmaydi", () => {
  assert.throws(() => drill('ма', [['ма', 'М А']]));
  assert.throws(() => drill('ма', [['ма', 'Н Т']]));
});
