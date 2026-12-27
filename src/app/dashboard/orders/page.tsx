import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import OrderTable from '@/components/OrderTable';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { grandTotal, orderCode, orderStatus, whatsappNumber } from '@/lib/order';
import { parseRupiah, rupiah } from '@/lib/rupiah';
import { Order, type IOrder } from '@/models/Order';

export const metadata = { title: 'Pesanan Masuk' };

async function setShipping(id: string, formData: FormData) {
  'use server';
  if (!(await getServerSession(authOptions))) throw new Error('Login diperlukan');
  const shipping = parseRupiah(formData.get('shipping'));
  if (shipping === null) return;
  await connectDB();
  await Order.updateOne({ _id: String(id), paid: false }, { shipping });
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
        <OrderTable
          orders={orders.map((order) => ({
            id: order._id,
            code: orderCode(order._id),
            date: order.createdAt.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' }),
            name: order.name,
            phone: order.phone,
            address: order.address,
            items: order.items.map(({ name, quantity }) => ({ name, quantity })),
            itemsTotal: order.total,
            shipping: order.shipping ?? null,
            grandTotal: grandTotal(order),
            paid: order.paid,
            status: orderStatus(order),
            whatsapp: whatsappLink(order),
          }))}
          setShipping={setShipping}
          setPaid={setPaid}
        />
      )}
    </div>
  );
}
