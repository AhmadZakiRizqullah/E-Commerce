'use client';
import { rupiah } from '@/lib/rupiah';

interface Props {
  items: { name: string; price: number; quantity: number }[];
  shipping: number | null;
  total: number;
}

// Komponen klien, karena daftar server yang panjang dikirim terpotong-potong dan React kadang salah mencocokkannya.
export default function OrderItems({ items, shipping, total }: Props) {
  return (
    <>
      <ul className="list-group my-4">
        {items.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between">
            <span>{item.name} × {item.quantity}</span>
            <span>{rupiah(item.price * item.quantity)}</span>
          </li>
        ))}
        <li className="list-group-item d-flex justify-content-between">
          <span>Ongkir</span>
          <span>{shipping !== null ? rupiah(shipping) : 'Sedang dihitung'}</span>
        </li>
        <li className="list-group-item d-flex justify-content-between fw-bold">
          <span>{shipping !== null ? 'Total' : 'Total belum termasuk ongkir'}</span>
          <span>{rupiah(total)}</span>
        </li>
      </ul>
      <p className="text-muted">Simpan alamat halaman ini untuk melihat status pesanan Anda.</p>
    </>
  );
}
