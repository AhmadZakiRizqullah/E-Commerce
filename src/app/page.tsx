import { Suspense } from 'react';
import Link from 'next/link';
import CategoryNav from '@/components/CategoryNav';
import type { ProductData } from '@/components/ProductForm';
import ProductList from '@/components/ProductList';
import SpecList from '@/components/SpecList';
import { specRows } from '@/lib/catalog';
import { connectDB } from '@/lib/db';
import { rupiah } from '@/lib/rupiah';
import { Product } from '@/models/Product';

// Tanpa ini Next.js membekukan daftar produk saat build.
export const dynamic = 'force-dynamic';

const howToOrder = [
  ['Akun', 'Tidak perlu mendaftar.'],
  ['Ongkir', 'Dihitung penjual setelah pesanan masuk. Tunggu total akhirnya sebelum transfer.'],
  ['Pembayaran', 'Transfer bank, dengan kode pesanan di berita transfer.'],
  ['Status', 'Tampil di halaman pesanan Anda. Simpan alamat halamannya setelah memesan.'],
];

async function NewestProducts() {
  let products: ProductData[];
  try {
    await connectDB();
    products = await Product.find().sort({ _id: -1 }).limit(7);
  } catch (error) {
    console.error('Error fetching newest products:', error);
    return <p className="notice" role="alert">Produk gagal dimuat. Muat ulang halaman ini sebentar lagi.</p>;
  }
  if (products.length === 0) return <p className="notice">Belum ada produk yang dijual.</p>;

  const [newest, ...others] = products.map(({ _id, name, price, image, specs }) => ({ _id: String(_id), name, price, image, specs }));

  return (
    <>
      <article className="datasheet">
        <img src={newest.image} alt={newest.name} width={800} height={600} fetchPriority="high" className="photo" />
        <div className="d-grid gap-3">
          <div>
            <p className="mb-1 text-muted">Baru masuk</p>
            <h2>{newest.name}</h2>
            <p className="price">{rupiah(newest.price)}</p>
          </div>
          <SpecList rows={specRows(newest.specs).slice(0, 6)} />
          <Link href={`/products/${newest._id}`} className="btn btn-primary btn-lg">Lihat detail produk</Link>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>Produk baru lainnya</h2>
            <Link href="/product" className="btn btn-link px-0">Lihat semua produk</Link>
          </div>
          <ProductList products={others} />
        </section>
      )}
    </>
  );
}

export default function Home() {
  return (
    <>
      <CategoryNav />
      <div className="container page pt-0">
        <div className="intro">
          <h1>Bandingkan spesifikasinya dulu, baru beli.</h1>
          <p>Spesifikasi utama tertulis langsung di daftar produk, jadi tidak perlu membuka halaman satu per satu.</p>
        </div>

        <Suspense fallback={<p className="notice min-vh-100" role="status">Memuat produk...</p>}>
          <NewestProducts />
        </Suspense>

        <section className="section how">
          <h2>Cara pesan</h2>
          <SpecList rows={howToOrder} />
        </section>
      </div>
    </>
  );
}
