import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { isAdmin } from './admin.ts';

const setAdmin = (email, password) => Object.assign(process.env, { ADMIN_EMAIL: email, ADMIN_PASSWORD: password });

afterEach(() => {
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_PASSWORD;
});

test('menerima email dan kata sandi yang tepat', () => {
  setAdmin('admin@toko.test', 'rahasia');
  assert.equal(isAdmin('admin@toko.test', 'rahasia'), true);
});

test('menolak jika salah satunya keliru', () => {
  setAdmin('admin@toko.test', 'rahasia');
  assert.equal(isAdmin('admin@toko.test', 'salah'), false);
  assert.equal(isAdmin('lain@toko.test', 'rahasia'), false);
});

test('menolak semua login jika akun admin belum diatur', () => {
  assert.equal(isAdmin('', ''), false);
  assert.equal(isAdmin(undefined, undefined), false);
  setAdmin('admin@toko.test', '');
  assert.equal(isAdmin('admin@toko.test', ''), false);
});
