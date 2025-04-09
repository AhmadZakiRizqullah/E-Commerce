import { notFound } from 'next/navigation';
import { Product } from '@/models/Product';
import { connectDB } from '@/lib/db';
import Image from 'next/image';

export async function generateStaticParams() {
  await connectDB();
  const products = await Product.find();
  return products.map((product: any) => ({ id: product._id.toString() }));
}

export default async function ProductDetail({ params }: { params: { id: string } }) {
  await connectDB();
  const product = await Product.findById(params.id);
  if (!product) return notFound();

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Gambar Produk */}
        <div className="col-md-6">
          <Image src={product.image} width={500} height={500} alt={product.name} className="img-fluid rounded" />
          <div className="d-flex mt-3">
            {product.thumbnails.map((thumb: string, index: number) => (
              <Image key={index} src={thumb} width={80} height={80} alt="Thumbnail" className="rounded mx-1" />
            ))}
          </div>
        </div>

        {/* Informasi Produk */}
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p className="text-muted">{product.category}</p>
          <h3 className="text-primary">Rp {product.price.toLocaleString()}</h3>
          <p>{product.description}</p>
          <p>
            <strong>Stok:</strong> {product.stock > 0 ? `${product.stock} Tersedia` : 'Habis'}
          </p>
          <button className="btn btn-success btn-lg">🛒 Tambah ke Keranjang</button>
        </div>
      </div>

      {/* Review & Rating */}
      <section className="reviews mt-5">
        <h3>💬 Ulasan Pelanggan</h3>
        <div className="review-box">
          {product.reviews.length > 0 ? (
            product.reviews.map((review: any, index: number) => (
              <div key={index} className="border p-3 rounded mb-3">
                <h5>{review.user}</h5>
                <p className="text-warning">⭐ {review.rating} / 5</p>
                <p>{review.comment}</p>
              </div>
            ))
          ) : (
            <p>Belum ada ulasan.</p>
          )}
        </div>
      </section>

      {/* Produk Terkait */}
      <section className="related-products mt-5">
        <h3>🔥 Produk Terkait</h3>
        <div className="row">
          {product.relatedProducts.map((related: any, index: number) => (
            <div key={index} className="col-md-3">
              <div className="card shadow-sm border-0">
                <Image src={related.image} width={200} height={200} alt={related.name} className="card-img-top" />
                <div className="card-body text-center">
                  <h6>{related.name}</h6>
                  <p className="text-primary fw-bold">Rp {related.price.toLocaleString()}</p>
                  <a href={`/products/${related._id}`} className="btn btn-sm btn-outline-primary">
                    Lihat Detail
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
