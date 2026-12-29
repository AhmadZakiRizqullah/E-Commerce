'use client';
import SpecList from '@/components/SpecList';
import { rupiah } from '@/lib/rupiah';

interface Props {
  items: { name: string; price: number; quantity: number }[];
  shipping: number | null;
  total: number;
}

// Komponen klien, karena daftar server yang panjang dikirim terpotong-potong dan React kadang salah mencocokkannya.
export default function OrderItems({ items, shipping, total }: Props) {
  return (
    <section className="mt-5">
      <h2 className="h4">Rincian pesanan</h2>
      <SpecList
        rows={[
          ...items.map((item) => [`${item.name} × ${item.quantity}`, rupiah(item.price * item.quantity)]),
          ['Ongkir', shipping !== null ? rupiah(shipping) : 'Sedang dihitung'],
        ]}
      />
      <p className="total">
        {shipping !== null ? 'Total' : 'Total belum termasuk ongkir'} <span className="price">{rupiah(total)}</span>
      </p>
      <p className="text-muted">Simpan alamat halaman ini untuk melihat status pesanan Anda.</p>
    </section>
  );
}
