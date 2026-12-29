'use client';
import { useState } from 'react';
import axios from 'axios';
import type { CartItems } from '@/lib/cart';

interface Props {
  items: CartItems;
  total: number;
  onStale: () => void;
  onOrdered: (id: string) => void;
}

export default function CheckoutForm({ items, total, onStale, onOrdered }: Props) {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const buyer = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setMessage('');
    try {
      const { data } = await axios.post('/api/orders', { ...buyer, items, total });
      onOrdered(data.id);
    } catch (error) {
      const response = axios.isAxiosError(error) ? error.response : undefined;
      if (response?.status === 409) onStale();
      setMessage(response?.data?.error ?? 'Pesanan gagal dikirim. Periksa koneksi Anda, lalu coba lagi.');
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout">
      <h2 className="h4">Data pengiriman</h2>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Nama</label>
        <input id="name" name="name" className="form-control" autoComplete="name" maxLength={100} required autoFocus />
      </div>
      <div className="mb-3">
        <label htmlFor="phone" className="form-label">Nomor HP</label>
        <input id="phone" name="phone" type="tel" className="form-control" autoComplete="tel" placeholder="0812-3456-7890" required />
      </div>
      <div className="mb-3">
        <label htmlFor="address" className="form-label">Alamat lengkap</label>
        <textarea id="address" name="address" className="form-control" autoComplete="street-address" rows={3} maxLength={500} required />
      </div>
      {message && <div className="alert alert-danger" role="alert">{message}</div>}
      <p className="text-muted">Setelah pesanan dibuat, penjual menghitung ongkir dan mengabari Anda. Pembayaran lewat transfer bank.</p>
      <button type="submit" className="btn btn-primary btn-lg w-100" disabled={sending}>
        {sending ? 'Mengirim...' : 'Buat pesanan'}
      </button>
    </form>
  );
}
