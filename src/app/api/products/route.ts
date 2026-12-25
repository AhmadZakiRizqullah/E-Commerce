import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { parseRupiah } from '@/lib/rupiah';
import { Product } from '@/models/Product';

export async function GET() {
  await connectDB();
  const products = await Product.find();
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  if (!(await getServerSession(authOptions))) {
    return NextResponse.json({ error: 'Login diperlukan' }, { status: 401 });
  }
  const { name, price: priceInput, description, image } = await req.json();
  const price = parseRupiah(priceInput);
  if (price === null) {
    return NextResponse.json({ error: 'Harga tidak valid' }, { status: 400 });
  }
  await connectDB();
  const product = await Product.create({ name, price, description, image });
  return NextResponse.json(product, { status: 201 });
}
