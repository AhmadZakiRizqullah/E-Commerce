'use client';
import Link from 'next/link';
import { signOut } from 'next-auth/react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="container pt-4 d-flex justify-content-end gap-2">
        <Link href="/dashboard/orders" className="btn btn-sm btn-outline-primary">Pesanan</Link>
        <Link href="/dashboard/products" className="btn btn-sm btn-outline-primary">Tambah Produk</Link>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => signOut({ callbackUrl: '/' })}>
          Keluar
        </button>
      </div>
      {children}
    </>
  );
}
