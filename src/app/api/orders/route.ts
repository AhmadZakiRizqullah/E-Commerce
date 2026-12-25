import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { orderInput } from '@/lib/order';
import { Order } from '@/models/Order';
import { Product } from '@/models/Product';

export async function POST(req: Request) {
  const input = orderInput.safeParse(await req.json().catch(() => null));
  if (!input.success) {
    return NextResponse.json({ error: input.error.issues[0].message }, { status: 400 });
  }
  const { items, total: shownTotal, ...buyer } = input.data;

  await connectDB();
  const products = await Product.find({ _id: { $in: Object.keys(items) } });
  const orderItems = products.map((product) => ({
    name: product.name as string,
    price: product.price as number,
    quantity: items[product._id.toString()],
  }));
  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Pembeli hanya boleh memesan dengan total yang benar-benar ia lihat.
  if (products.length !== Object.keys(items).length || Math.abs(total - shownTotal) >= 1) {
    return NextResponse.json(
      { error: 'Harga atau ketersediaan produk baru saja berubah. Periksa total terbaru, lalu kirim lagi.' },
      { status: 409 }
    );
  }

  const order = await Order.create({ ...buyer, items: orderItems, total });
  return NextResponse.json({ id: order._id }, { status: 201 });
}
