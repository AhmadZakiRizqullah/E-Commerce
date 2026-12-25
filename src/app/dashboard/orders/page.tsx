import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { grandTotal, orderCode, orderStatus, rupiah, shippingInput, whatsappNumber } from '@/lib/order';
import { Order, type IOrder } from '@/models/Order';

export const metadata = { title: 'Pesanan Masuk' };

async function setShipping(id: string, formData: FormData) {
  'use server';
  if (!(await getServerSession(authOptions))) throw new Error('Login diperlukan');
  const shipping = shippingInput.safeParse(formData.get('shipping'));
  if (!shipping.success) return;
  await connectDB();
  await Order.updateOne({ _id: String(id), paid: false }, { shipping: shipping.data });
  revalidatePath('/dashboard/orders');
}

async function setPaid(id: string, paid: boolean) {
  'use server';
  if (!(await getServerSession(authOptions))) throw new Error('Login diperlukan');
  await connectDB();
  await Order.updateOne({ _id: String(id), ...(paid && { shipping: { $ne: null } }) }, { paid: Boolean(paid) });
  revalidatePath('/dashboard/orders');
}

function whatsappLink(order: IOrder) {
  const text =
    `Halo ${order.name}, ongkir pesanan ${orderCode(order._id)} adalah ${rupiah(order.shipping ?? 0)}. ` +
    `Total yang perlu ditransfer ${rupiah(grandTotal(order))}. ` +
    `Petunjuk pembayaran: ${process.env.NEXTAUTH_URL}/orders/${order._id}`;
  return `https://wa.me/${whatsappNumber(order.phone)}?text=${encodeURIComponent(text)}`;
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
                  <td className="text-end text-nowrap">
                    {order.shipping != null && (
                      <div className="text-muted small">
                        Barang {rupiah(order.total)}
                        <br />
                        Ongkir {rupiah(order.shipping)}
                      </div>
                    )}
                    {rupiah(grandTotal(order))}
                  </td>
                  <td>
                    <span className={`badge ${orderStatus(order).color}`}>{orderStatus(order).label}</span>
                    {!order.paid && (
                      <form action={setShipping.bind(null, order._id)} className="mt-2">
                        <label htmlFor={`shipping-${order._id}`} className="form-label small mb-1">Ongkir</label>
                        <div className="input-group input-group-sm flex-nowrap">
                          <span className="input-group-text">Rp</span>
                          <input
                            id={`shipping-${order._id}`}
                            name="shipping"
                            className="form-control"
                            style={{ minWidth: '90px' }}
                            inputMode="numeric"
                            pattern="\d+|\d{1,3}(\.\d{3})+"
                            title="Angka saja, misalnya 15000 atau 15.000"
                            defaultValue={order.shipping?.toLocaleString('id-ID')}
                            required
                          />
                          <button type="submit" className="btn btn-outline-primary">Simpan ongkir</button>
                        </div>
                      </form>
                    )}
                    {!order.paid && order.shipping != null && (
                      <a href={whatsappLink(order)} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-success mt-2">
                        Kabari lewat WhatsApp
                      </a>
                    )}
                    {(order.paid || order.shipping != null) && (
                      <form action={setPaid.bind(null, order._id, !order.paid)}>
                        <button type="submit" className={`btn btn-sm mt-2 ${order.paid ? 'btn-outline-secondary' : 'btn-success'}`}>
                          {order.paid ? 'Batalkan' : 'Tandai dibayar'}
                        </button>
                      </form>
                    )}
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
