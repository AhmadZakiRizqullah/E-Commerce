'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import type { ProductData } from '@/components/ProductForm';
import ProductList from '@/components/ProductList';
import { filterProducts } from '@/lib/catalog';

export default function Catalog({ category, search }: { category: string; search: string }) {
  const [products, setProducts] = useState<ProductData[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setFailed(true);
      }
    };

    fetchProducts();
    // Polling setiap 10 detik
    const interval = setInterval(fetchProducts, 10000);

    // Cleanup interval saat component unmount
    return () => clearInterval(interval);
  }, []);

  if (!products) {
    return failed ? (
      <p className="notice" role="alert">Daftar produk gagal dimuat. Halaman ini mencoba lagi setiap 10 detik.</p>
    ) : (
      <p className="notice" role="status">Memuat daftar produk...</p>
    );
  }

  // shortcut: disaring di browser, pindahkan ke database kalau produknya sudah ratusan
  const shown = filterProducts(products, category, search);
  if (products.length === 0) return <p className="notice">Belum ada produk yang dijual.</p>;
  if (shown.length === 0) {
    return (
      <p className="notice" role="status">
        Tidak ada produk yang cocok. <Link href="/product" className="text-link">Lihat semua produk</Link>
      </p>
    );
  }

  return (
    <>
      <p className="text-muted" role="status">{shown.length} produk</p>
      <ProductList products={shown} />
    </>
  );
}
