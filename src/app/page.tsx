import Link from 'next/link';
import { rupiah } from '@/lib/rupiah';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container text-center">
          <h1 className="fw-bold text-white">Temukan Produk Terbaik untuk Anda</h1>
          <p className="lead text-white-50">Dapatkan diskon hingga 50% untuk produk pilihan</p>
          <Link href="/product" className="btn btn-lg btn-light fw-bold">
            Jelajahi Sekarang
          </Link>
        </div>
      </section>

      {/* Kategori Produk */}
      <section className="categories py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Kategori Populer</h2>
          <div className="row mt-4">
            {[
              { name: 'Fashion', icon: '👗' },
              { name: 'Elektronik', icon: '📱' },
              { name: 'Kecantikan', icon: '💄' },
              { name: 'Olahraga', icon: '🏀' },
            ].map((category, index) => (
              <div key={index} className="col-md-3">
                <div className="category-card">
                  <span className="category-icon">{category.icon}</span>
                  <h5 className="mt-2">{category.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produk Terpopuler */}
      <section className="popular-products py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center">🔥 Produk Terpopuler</h2>
          <div className="row mt-4">
            {[
              {
                id: 1,
                name: 'Sneakers Nike Air',
                price: 1500000,
                image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
              },
              {
                id: 2,
                name: 'Tas Ransel Premium',
                price: 850000,
                image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62'
              },
              {
                id: 3,
                name: 'Jam Tangan Classic',
                price: 2000000,
                image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d'
              }
            ].map((product) => (
              <div key={product.id} className="col-md-4">
                <div className="card product-card shadow-sm border-0">
                  <img 
                    src={`${product.image}?auto=format&fit=crop&w=500&q=60`} 
                    className="card-img-top rounded" 
                    alt={product.name}
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="text-primary fw-bold">{rupiah(product.price)}</p>
                    <Link href="/product" className="btn btn-outline-primary btn-sm">
                      Lihat Produk
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="testimonials py-5">
        <div className="container text-center">
          <h2 className="fw-bold">💬 Apa Kata Mereka?</h2>
          <div className="row mt-4">
            {[
              { name: 'Andi', text: 'Produk berkualitas, sangat puas!' },
              { name: 'Rina', text: 'Pelayanan cepat dan ramah.' },
              { name: 'Budi', text: 'Barang sesuai deskripsi, recommended!' },
            ].map((testimonial, index) => (
              <div key={index} className="col-md-4">
                <div className="testimonial-card">
                  <p>&quot;{testimonial.text}&quot;</p>
                  <h6 className="fw-bold mt-2">- {testimonial.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta py-5 bg-primary text-white text-center">
        <div className="container">
          <h2 className="fw-bold">💌 Dapatkan Penawaran Terbaik!</h2>
          <p className="lead">Subscribe untuk mendapatkan diskon dan promo terbaru.</p>
          <div className="d-flex justify-content-center">
            <input type="email" className="form-control w-50 me-2" placeholder="Masukkan email Anda" />
            <button className="btn btn-light fw-bold">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}
