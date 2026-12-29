import { notFound } from 'next/navigation';
import { isValidObjectId } from 'mongoose';
import ProductForm, { type ProductData } from '@/components/ProductForm';
import { connectDB } from '@/lib/db';
import { Product } from '@/models/Product';

export const metadata = { title: 'Edit Produk' };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  await connectDB();
  const product: ProductData | null = await Product.findById(id);
  if (!product) return notFound();

  const { name, price, description, image, category, specs } = product;
  return <ProductForm product={{ _id: String(product._id), name, price, description, image, category, specs }} />;
}
