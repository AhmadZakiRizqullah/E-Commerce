import { z } from 'zod';
import { categories } from './catalog';
import { parseRupiah } from './rupiah';

export const productInput = z.object({
  name: z.string().trim().min(1, 'Nama wajib diisi'),
  price: z.unknown().transform(parseRupiah).pipe(z.number('Harga tidak valid')),
  description: z.string().trim().min(1, 'Deskripsi wajib diisi'),
  image: z.string().trim().min(1, 'Gambar wajib diisi'),
  category: z.enum(categories, 'Kategori wajib dipilih'),
  specs: z.string('Spesifikasi tidak valid').trim(),
});
