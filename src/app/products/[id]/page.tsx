import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isValidObjectId } from 'mongoose';
import AddToCartButton from '@/components/AddToCartButton';
import ProductInfo from '@/components/ProductInfo';
import { catalogHref } from '@/lib/catalog';
import { connectDB } from '@/lib/db';
import { rupiah } from '@/lib/rupiah';
import { Product } from '@/models/Product';

interface Props {
  params: Promise<{ id: string }>;
}

// Dipakai untuk judul dan isi halaman, jadi database cukup dibaca sekali.
const getProduct = cache(async (id: string) => {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  return Product.findById(id);
});

export async function generateMetadata({ params }: Props) {
  const product = await getProduct((await params).id);
  return { title: product?.name };
}

export default async function ProductDetail({ params }: Props) {
  const product = await getProduct((await params).id);
  if (!product) return notFound();

  return (
    <div className="container page pt-0">
      <nav className="crumbs" aria-label="Lokasi halaman">
        <Link href="/product">Semua produk</Link>
        {product.category && <Link href={catalogHref(product.category)}>{product.category}</Link>}
      </nav>

      <article className="datasheet">
        <img src={product.image} alt={product.name} width={800} height={600} fetchPriority="high" className="photo" />
        <div>
          <h1>{product.name}</h1>
          <p className="price mb-3">{rupiah(product.price)}</p>
          <AddToCartButton productId={product._id.toString()} />
          <ProductInfo specs={product.specs} description={product.description} />
        </div>
      </article>
    </div>
  );
}
