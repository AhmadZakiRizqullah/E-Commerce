import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { productInput } from '@/lib/product';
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
  const input = productInput.safeParse(await req.json().catch(() => null));
  if (!input.success) {
    return NextResponse.json({ error: input.error.issues[0].message }, { status: 400 });
  }
  await connectDB();
  const product = await Product.create(input.data);
  return NextResponse.json(product, { status: 201 });
}
