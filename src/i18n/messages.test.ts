import test from 'node:test';
import assert from 'node:assert/strict';

import en from '../../messages/en.json';
import ru from '../../messages/ru.json';
import uz from '../../messages/uz.json';

// ----------------------------------------------------------------------

/** "kalit {parametr}" ko'rinishida: kalit ham, parametrlar ham barcha tillarda bir xil bo'lsin. */
function describe(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [
          `${prefix}${key} ${Array.from(new Set(value.match(/\{\w+|<\w+>/g)))
            .sort()
            .join(' ')}`,
        ]
      : describe(value, `${prefix}${key}.`)
  );
}

test("ru va en tarjimalari uz bilan to'liq mos", () => {
  assert.deepEqual(describe(ru).sort(), describe(uz).sort());
  assert.deepEqual(describe(en).sort(), describe(uz).sort());
});
