import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split } from './split.js';

test('splits a bill with a tip', () => {
  assert.deepEqual(split(100, 4, 10), { tip: 10, grand: 110, perPerson: 27.5 });
});

test('refuses nonsense', () => {
  assert.throws(() => split(0, 2, 10));
  assert.throws(() => split(100, 0, 10));
  assert.throws(() => split(100, 2, -1));
});
