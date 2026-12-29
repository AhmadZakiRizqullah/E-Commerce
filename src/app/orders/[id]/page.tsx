import { notFound } from 'next/navigation';
import OrderItems from '@/components/OrderItems';
import SpecList from '@/components/SpecList';
import { connectDB } from '@/lib/db';
import { grandTotal, orderCode, orderStatus } from '@/lib/order';
import { rupiah } from '@/lib/rupiah';
import { Order, type IOrder } from '@/models/Order';

export const metadata = { title: 'Pesanan Anda', robots: { index: false } };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const order: IOrder | null = await Order.findById(id);
  if (!order) return notFound();

  const code = orderCode(order._id);
  const account = process.env.BANK_ACCOUNT;

  return (
    <div className="container page order">
      <h1>Pesanan {code}</h1>
      <section className="next-step">
        <p>Status: {orderStatus(order).label}</p>
        {order.paid ? (
          <>
            <h2>Pembayaran sudah diterima</h2>
            <p>Penjual sudah memeriksa transfer Anda.</p>
          </>
        ) : order.shipping == null ? (
          <>
            <h2>Jangan transfer dulu</h2>
            <p>
              Penjual sedang menghitung ongkir dan akan mengabari nomor HP Anda. Total akhir dan petunjuk pembayaran akan muncul di halaman ini.
            </p>
          </>
        ) : account ? (
          <>
            <h2>Transfer {rupiah(grandTotal(order))}</h2>
            <SpecList rows={[['Rekening tujuan', account], ['Berita transfer', code]]} />
            <p>Status di halaman ini berubah setelah penjual memeriksa pembayaran Anda.</p>
          </>
        ) : (
          <>
            <h2>Pesanan sudah kami terima</h2>
            <p>Penjual akan menghubungi nomor HP Anda untuk pembayaran.</p>
          </>
        )}
      </section>

      <OrderItems
        items={order.items.map(({ name, price, quantity }) => ({ name, price, quantity }))}
        shipping={order.shipping ?? null}
        total={grandTotal(order)}
      />
    </div>
  );
}
