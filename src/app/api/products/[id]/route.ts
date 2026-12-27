import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { isValidObjectId } from 'mongoose';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { productInput } from '@/lib/product';
import { Product } from '@/models/Product';

type Context = { params: Promise<{ id: string }> };

const unauthorized = () => NextResponse.json({ error: 'Login diperlukan' }, { status: 401 });
const notFound = () => NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });

export async function PUT(req: Request, { params }: Context) {
  if (!(await getServerSession(authOptions))) return unauthorized();
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  const input = productInput.safeParse(await req.json().catch(() => null));
  if (!input.success) {
    return NextResponse.json({ error: input.error.issues[0].message }, { status: 400 });
  }
  await connectDB();
  const product = await Product.findByIdAndUpdate(id, input.data, { returnDocument: 'after' });
  return product ? NextResponse.json(product) : notFound();
}

export async function DELETE(_req: Request, { params }: Context) {
  if (!(await getServerSession(authOptions))) return unauthorized();
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  await connectDB();
  await Product.deleteOne({ _id: id });
  return new NextResponse(null, { status: 204 });
}
