import { z } from 'zod';

export const orderInput = z.object({
  name: z.string().trim().min(1, 'Nama wajib diisi').max(100, 'Nama terlalu panjang'),
  phone: z.string().trim().regex(/^\+?\d[\d -]{7,18}$/, 'Nomor HP tidak valid'),
  address: z.string().trim().min(10, 'Alamat belum lengkap').max(500, 'Alamat terlalu panjang'),
  items: z
    .record(z.string().regex(/^[0-9a-f]{24}$/), z.number().int().min(1).max(999, 'Jumlah maksimal 999 per produk'))
    .refine((items) => Object.keys(items).length > 0, 'Keranjang kosong')
    .refine((items) => Object.keys(items).length <= 100, 'Maksimal 100 jenis produk per pesanan'),
  total: z.number(),
});

interface Payable {
  total: number;
  shipping?: number | null;
}

export const grandTotal = ({ total, shipping }: Payable) => total + (shipping ?? 0);

export function orderStatus({ paid, shipping }: { paid: boolean; shipping?: number | null }) {
  if (paid) return { label: 'Sudah dibayar', color: 'text-bg-success' };
  if (shipping == null) return { label: 'Menunggu ongkir', color: 'text-bg-secondary' };
  return { label: 'Menunggu pembayaran', color: 'text-bg-warning' };
}

export const whatsappNumber = (phone: string) => phone.replace(/\D/g, '').replace(/^0|^(?=8)/, '62');

export const orderCode = (id: string) => id.slice(0, 8).toUpperCase();
