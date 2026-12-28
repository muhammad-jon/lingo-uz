import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';

import { verifyInitData } from './init-data';

// ----------------------------------------------------------------------

const TOKEN = '123:test';
const NOW = 1_800_000_000;
const USER = { id: 7_000_000_001, first_name: 'Ali & Vali' };

function sign(fields: Record<string, string>, token = TOKEN) {
  const check = Object.keys(fields)
    .sort()
    .map((key) => `${key}=${fields[key]}`)
    .join('\n');
  const key = createHmac('sha256', 'WebAppData').update(token).digest();
  const hash = createHmac('sha256', key).update(check).digest('hex');
  return new URLSearchParams({ ...fields, hash }).toString();
}

const fields = (authDate = NOW, user: unknown = USER) => ({
  user: JSON.stringify(user),
  auth_date: String(authDate),
  signature: 'abc',
});

test("to'g'ri imzo qabul qilinadi", () => {
  assert.deepEqual(verifyInitData(sign(fields()), TOKEN, NOW), USER);
});

test("o'zgartirilgan foydalanuvchi rad etiladi", () => {
  const params = new URLSearchParams(sign(fields()));
  params.set('user', JSON.stringify({ ...USER, id: 1 }));
  assert.equal(verifyInitData(params.toString(), TOKEN, NOW), null);
});

test('boshqa bot tokeni rad etiladi', () => {
  assert.equal(verifyInitData(sign(fields(), '999:other'), TOKEN, NOW), null);
});

test('eskirgan, kelajakdagi va sanasiz data rad etiladi', () => {
  assert.equal(verifyInitData(sign(fields(NOW - 3601)), TOKEN, NOW), null);
  assert.equal(verifyInitData(sign(fields(NOW + 61)), TOKEN, NOW), null);
  assert.equal(verifyInitData(sign({ user: JSON.stringify(USER) }), TOKEN, NOW), null);
});

test("bo'sh yoki buzuq data rad etiladi", () => {
  assert.equal(verifyInitData('', TOKEN, NOW), null);
  assert.equal(verifyInitData('hash=zz', TOKEN, NOW), null);
  assert.equal(verifyInitData(sign(fields(NOW, null)), TOKEN, NOW), null);
});
