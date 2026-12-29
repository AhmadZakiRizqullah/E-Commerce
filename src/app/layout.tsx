import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import { Fragment } from 'react';
import type { Metadata } from 'next';
import { IBM_Plex_Sans } from 'next/font/google';
import CartProvider from '@/components/CartProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const plex = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-plex' });

export const metadata: Metadata = {
  title: { default: 'E-Commerce', template: '%s | E-Commerce' },
  description: 'Toko elektronik dengan spesifikasi yang tertulis langsung di daftar produk.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={plex.variable}>
      <body>
        <CartProvider>
          <Navbar />
          {/* shortcut: React bawaan Next 15.5 salah mencocokkan isi <main> kalau berkas error.tsx terlambat dimuat (galat #418).
              Fragment ber-key mencegahnya. Hapus kalau Next sudah naik versi dan galatnya tidak muncul lagi. */}
          <main><Fragment key="halaman">{children}</Fragment></main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
