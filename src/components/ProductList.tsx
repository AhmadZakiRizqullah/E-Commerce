'use client';
import Link, { useLinkStatus } from 'next/link';
import type { ProductData } from '@/components/ProductForm';
import SpecList from '@/components/SpecList';
import { specRows } from '@/lib/catalog';
import { rupiah } from '@/lib/rupiah';

// Halaman detail menunggu database, jadi produk yang baru diketuk diberi tanda.
function Opening() {
  return useLinkStatus().pending ? <span className="fw-normal text-muted" role="status"> Membuka...</span> : null;
}

export default function ProductList({ products }: { products: Omit<ProductData, 'description'>[] }) {
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product._id} className="product-row">
          <img src={product.image} alt="" width={144} height={144} loading="lazy" className="photo" />
          <div>
            <Link href={`/products/${product._id}`} className="stretched-link">
              {product.name}
              <Opening />
            </Link>
            <SpecList rows={specRows(product.specs).slice(0, 3)} />
            <p className="price">{rupiah(product.price)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
