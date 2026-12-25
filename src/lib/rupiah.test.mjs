import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseRupiah } from './rupiah.ts';

test('membaca rupiah dengan atau tanpa titik ribuan', () => {
  assert.equal(parseRupiah('15000'), 15000);
  assert.equal(parseRupiah(' 15.000 '), 15000);
  assert.equal(parseRupiah('1.250.000'), 1250000);
  assert.equal(parseRupiah('0'), 0);
  assert.equal(parseRupiah(15000), 15000);
});

test('menolak tulisan yang bukan rupiah utuh', () => {
  for (const input of ['', ' ', '15.5', '1.50', '-5000', '15,000', 'Rp 15.000', '1e5', 'gratis', 15.5, null, undefined]) {
    assert.equal(parseRupiah(input), null, String(input));
  }
});
