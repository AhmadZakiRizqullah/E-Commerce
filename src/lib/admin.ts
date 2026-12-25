import { createHash, timingSafeEqual } from 'crypto';

const hash = (value: string) => createHash('sha256').update(value).digest();
// Waktu pembandingan tetap, supaya kata sandi tidak bisa ditebak dari lamanya respons.
const isSame = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

export function isAdmin(email = '', password = '') {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return false;
  return isSame(email, ADMIN_EMAIL) && isSame(password, ADMIN_PASSWORD);
}
