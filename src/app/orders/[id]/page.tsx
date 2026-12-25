import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { orderCode } from '@/lib/order';
import { Order, type IOrder } from '@/models/Order';

export const metadata = { title: 'Pesanan Anda', robots: { index: false } };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const order: IOrder | null = await Order.findById(id);
  if (!order) return notFound();

  const total = `Rp ${order.total.toLocaleString('id-ID')}`;

  return (
    <div className="container py-5" style={{ maxWidth: '720px' }}>
      <h1 className="h2">Pesanan {orderCode(order._id)}</h1>
      <p>
        <span className={`badge ${order.paid ? 'text-bg-success' : 'text-bg-warning'}`}>
          {order.paid ? 'Sudah dibayar' : 'Menunggu pembayaran'}
        </span>
      </p>

      {!order.paid && (
        <div className="alert alert-info">
          {process.env.BANK_ACCOUNT ? (
            <>
              Transfer <strong>{total}</strong> ke <strong>{process.env.BANK_ACCOUNT}</strong> dan tulis kode{' '}
              <strong>{orderCode(order._id)}</strong> di berita transfer. Status di halaman ini berubah setelah penjual memeriksa pembayaran Anda.
            </>
          ) : (
            <>Pesanan Anda sudah kami terima. Penjual akan menghubungi nomor HP Anda untuk pembayaran.</>
          )}
        </div>
      )}

      <ul className="list-group my-4">
        {order.items.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between">
            <span>{item.name} × {item.quantity}</span>
            <span>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
          </li>
        ))}
        <li className="list-group-item d-flex justify-content-between fw-bold">
          <span>Total</span>
          <span>{total}</span>
        </li>
      </ul>
      <p className="text-muted">Simpan alamat halaman ini untuk melihat status pesanan Anda.</p>
    </div>
  );
}
