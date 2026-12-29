import Link from 'next/link';

export const metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <div className="container page">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamatnya salah, atau produknya sudah dihapus dari toko.</p>
      <Link href="/product" className="btn btn-primary">Lihat semua produk</Link>
    </div>
  );
}
