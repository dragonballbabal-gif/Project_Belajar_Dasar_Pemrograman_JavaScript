import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungsi sum menambahkan dua angka dengan benar', () => {
  const result = sum(8, 12);
  assert.strictEqual(result, 20);
});

test('fungsi sum bekerja untuk angka negatif', () => {
  const result = sum(-3, 6);
  assert.strictEqual(result, 3);
});

test('fungsi sum bekerja untuk nol', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});
