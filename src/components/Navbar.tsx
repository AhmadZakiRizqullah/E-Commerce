'use client';
import { Suspense } from 'react';
import Form from 'next/form';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/cart';

function SearchField({ search = '' }: { search?: string }) {
  return (
    <Form action="/product" role="search" className="site-search">
      <input
        key={search}
        type="search"
        name="cari"
        aria-label="Cari produk"
        placeholder="Cari produk"
        defaultValue={search}
        className="form-control"
      />
      <button type="submit" className="btn">Cari</button>
    </Form>
  );
}

// Isian mengikuti alamat, jadi tetap benar setelah tombol kembali atau muat ulang.
function CurrentSearch() {
  return <SearchField search={useSearchParams().get('cari') ?? ''} />;
}

export default function Navbar() {
  const pathname = usePathname();
  const cartCount = useSelector((state: RootState) =>
    Object.values(state.cart.items).reduce((sum, quantity) => sum + quantity, 0)
  );

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="wordmark">E-Commerce</Link>
        <Suspense fallback={<SearchField />}>
          <CurrentSearch />
        </Suspense>
        <nav className="site-nav" aria-label="Menu utama">
          <Link href="/product" aria-current={pathname === '/product' ? 'page' : undefined}>Produk</Link>
          <Link href="/cart" aria-current={pathname === '/cart' ? 'page' : undefined}>
            Keranjang
            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
                <span className="visually-hidden"> barang</span>
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
