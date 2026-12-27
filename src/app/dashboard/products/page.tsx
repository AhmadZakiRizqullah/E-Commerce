import ProductForm, { type ProductData } from '@/components/ProductForm';
import ProductTable from '@/components/ProductTable';
import { connectDB } from '@/lib/db';
import { Product } from '@/models/Product';

export const metadata = { title: 'Kelola Produk' };
// Tanpa ini Next.js membekukan daftar produk saat build.
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  await connectDB();
  const products: ProductData[] = await Product.find().sort({ _id: -1 });

  return (
    <>
      <ProductForm />
      <div className="container pb-4">
        <h2 className="h4 mb-3">Daftar Produk</h2>
        {products.length === 0 ? (
          <p className="text-muted">Belum ada produk.</p>
        ) : (
          <ProductTable products={products.map(({ _id, name, price, image }) => ({ id: String(_id), name, price, image }))} />
        )}
      </div>
    </>
  );
}
