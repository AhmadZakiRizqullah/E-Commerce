'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/cart';

export default function Navbar() {
  const cartCount = useSelector((state: RootState) =>
    Object.values(state.cart.items).reduce((sum, quantity) => sum + quantity, 0)
  );
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold text-primary">
          🛍️ E-Commerce
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Menu navigasi"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto" onClick={() => setMenuOpen(false)}>
            <li className="nav-item">
              <Link href="/product" className="nav-link">
                Produk
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/cart" className="nav-link position-relative">
                🛒 Keranjang
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
