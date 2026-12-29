// Tambah kategori baru di sini. Form produk dan menu katalog ikut berubah.
export const categories = ['Audio', 'Laptop', 'Ponsel', 'Aksesori'] as const;

// Satu spesifikasi per baris, misalnya "Baterai: 30 jam".
export function specRows(specs = '') {
  return specs
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => {
      const [label, ...value] = line.split(':');
      return [label.trim(), value.join(':').trim()];
    });
}

interface Searchable {
  name: string;
  description: string;
  category?: string;
  specs?: string;
}

export function filterProducts<T extends Searchable>(products: T[], category: string, search: string) {
  const words = search.toLowerCase().split(/\s+/);
  return products.filter((product) => {
    const text = [product.name, product.category, product.specs, product.description].join(' ').toLowerCase();
    return (!category || product.category === category) && words.every((word) => text.includes(word));
  });
}

export function catalogHref(category: string, search = '') {
  const query = new URLSearchParams({ ...(category && { kategori: category }), ...(search && { cari: search }) });
  return query.size ? `/product?${query}` : '/product';
}
