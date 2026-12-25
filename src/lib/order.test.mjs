import assert from 'node:assert/strict';
import { test } from 'node:test';
import { grandTotal, orderInput, orderStatus, whatsappNumber } from './order.ts';

const ID = 'a'.repeat(24);
const valid = { name: 'Budi', phone: '0812-3456-7890', address: 'Jl. Merdeka No. 1, Bandung', items: { [ID]: 2 }, total: 50000 };
const accepts = (change) => orderInput.safeParse({ ...valid, ...change }).success;

test('menerima pesanan yang lengkap', () => {
  assert.equal(accepts({}), true);
  assert.equal(accepts({ phone: '+62 812 3456 7890' }), true);
});

test('menolak data pembeli yang tidak lengkap', () => {
  for (const change of [{ name: '  ' }, { phone: 'abc' }, { phone: '123' }, { address: 'Bandung' }, { address: 'x'.repeat(501) }]) {
    assert.equal(accepts(change), false, JSON.stringify(change).slice(0, 60));
  }
});

test('menolak isi keranjang yang tidak masuk akal', () => {
  for (const items of [{}, null, { [ID]: 0 }, { [ID]: -1 }, { [ID]: 1.5 }, { [ID]: 1000 }, { [ID]: '2' }, { $ne: 1 }]) {
    assert.equal(accepts({ items }), false, JSON.stringify(items));
  }
});

test('status dan total mengikuti ongkir dan pembayaran', () => {
  assert.equal(orderStatus({ paid: false }).label, 'Menunggu ongkir');
  assert.equal(orderStatus({ paid: false, shipping: null }).label, 'Menunggu ongkir');
  assert.equal(orderStatus({ paid: false, shipping: 0 }).label, 'Menunggu pembayaran');
  assert.equal(orderStatus({ paid: true, shipping: 15000 }).label, 'Sudah dibayar');
  assert.equal(grandTotal({ total: 50000 }), 50000);
  assert.equal(grandTotal({ total: 50000, shipping: 15000 }), 65000);
});

test('mengubah nomor HP ke format WhatsApp', () => {
  for (const phone of ['0812-3456-7890', '+62 812 3456 7890', '6281234567890', '81234567890']) {
    assert.equal(whatsappNumber(phone), '6281234567890', phone);
  }
});
