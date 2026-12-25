import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { orderCode } from '@/lib/order';
import { Order, type IOrder } from '@/models/Order';

export const metadata = { title: 'Pesanan Masuk' };

async function setPaid(id: string, paid: boolean) {
  'use server';
  if (!(await getServerSession(authOptions))) throw new Error('Login diperlukan');
  await connectDB();
  await Order.updateOne({ _id: String(id) }, { paid: Boolean(paid) });
  revalidatePath('/dashboard/orders');
}

export default async function OrdersPage() {
  // Diperiksa lagi selain di middleware, karena halaman ini berisi data pribadi pembeli.
  if (!(await getServerSession(authOptions))) redirect('/api/auth/signin?callbackUrl=/dashboard/orders');
  await connectDB();
  // shortcut: hanya 100 pesanan terbaru, tambahkan pembagian halaman kalau toko sudah ramai
  const orders: IOrder[] = await Order.find().sort({ createdAt: -1 }).limit(100);

  return (
    <div className="container py-4">
      <h1 className="h2 mb-4">Pesanan Masuk</h1>
      {orders.length === 0 ? (
        <p className="text-muted">Belum ada pesanan.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-top">
            <thead>
              <tr>
                <th scope="col">Pesanan</th>
                <th scope="col">Pembeli</th>
                <th scope="col">Barang</th>
                <th scope="col" className="text-end">Total</th>
                <th scope="col">Pembayaran</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <strong>{orderCode(order._id)}</strong>
                    <br />
                    {order.createdAt.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' })}
                  </td>
                  <td>
                    {order.name}
                    <br />
                    {order.phone}
                    <br />
                    <span style={{ whiteSpace: 'pre-line' }}>{order.address}</span>
                  </td>
                  <td>
                    {order.items.map((item, index) => (
                      <div key={index}>{item.name} × {item.quantity}</div>
                    ))}
                  </td>
                  <td className="text-end text-nowrap">Rp {order.total.toLocaleString('id-ID')}</td>
                  <td>
                    <form action={setPaid.bind(null, order._id, !order.paid)}>
                      <span className={`badge ${order.paid ? 'text-bg-success' : 'text-bg-warning'}`}>
                        {order.paid ? 'Sudah dibayar' : 'Menunggu pembayaran'}
                      </span>
                      <br />
                      <button type="submit" className={`btn btn-sm mt-2 ${order.paid ? 'btn-outline-secondary' : 'btn-success'}`}>
                        {order.paid ? 'Batalkan' : 'Tandai dibayar'}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
