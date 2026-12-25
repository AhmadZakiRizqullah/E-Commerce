import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addToCart, loadCart, parseCart, removeFromCart, setQuantity, store } from './cart.ts';

test('membuang isi keranjang tersimpan yang rusak', () => {
  assert.deepEqual(parseCart('{"a":2,"b":0,"c":-1,"d":1.5,"e":"3"}'), { a: 2 });
  for (const text of [null, '', 'null', '{rusak', '5']) assert.deepEqual(parseCart(text), {});
});

test('menambah, mengubah jumlah, dan menghapus produk', () => {
  const items = () => store.getState().cart.items;
  store.dispatch(loadCart({ a: 1 }));
  store.dispatch(addToCart('a'));
  store.dispatch(addToCart('b'));
  assert.deepEqual(items(), { a: 2, b: 1 });
  store.dispatch(setQuantity({ id: 'b', quantity: 5 }));
  store.dispatch(setQuantity({ id: 'a', quantity: 0 }));
  assert.deepEqual(items(), { a: 2, b: 5 });
  store.dispatch(removeFromCart('a'));
  assert.deepEqual(items(), { b: 5 });
});
