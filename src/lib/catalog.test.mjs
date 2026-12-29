import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalogHref, filterProducts, specRows } from './catalog.ts';

test('membaca spesifikasi per baris', () => {
  assert.deepEqual(specRows('Baterai: 30 jam\r\n\n  Berat : 250 g '), [['Baterai', '30 jam'], ['Berat', '250 g']]);
  assert.deepEqual(specRows('Rasio: 16:9'), [['Rasio', '16:9']]);
  assert.deepEqual(specRows('Tahan air'), [['Tahan air', '']]);
  assert.deepEqual(specRows(undefined), []);
});

const products = [
  { name: 'Headphone Nirkabel', category: 'Audio', specs: 'Baterai: 30 jam', description: 'Untuk perjalanan' },
  { name: 'Laptop 14 Inci', category: 'Laptop', specs: 'Memori: 16 GB', description: 'Ringan (1,3 kg)' },
  { name: 'Produk lama', description: 'Belum punya kategori' },
];
const names = (category, search) => filterProducts(products, category, search).map((product) => product.name);

test('menyaring menurut kategori', () => {
  assert.equal(names('', '').length, 3);
  assert.deepEqual(names('Audio', ''), ['Headphone Nirkabel']);
  assert.deepEqual(names('Ponsel', ''), []);
});

test('mencari semua kata di nama, spesifikasi, dan deskripsi', () => {
  assert.deepEqual(names('', '  NIRKABEL   30 '), ['Headphone Nirkabel']);
  assert.deepEqual(names('', '(1,3'), ['Laptop 14 Inci']);
  assert.deepEqual(names('', 'headphone laptop'), []);
  assert.deepEqual(names('Laptop', 'nirkabel'), []);
  assert.deepEqual(names('', 'undefined'), []);
});

test('membuat alamat katalog', () => {
  assert.equal(catalogHref(''), '/product');
  assert.equal(catalogHref('Audio'), '/product?kategori=Audio');
  assert.equal(catalogHref('Audio', 'kabel & tas'), '/product?kategori=Audio&cari=kabel+%26+tas');
});
