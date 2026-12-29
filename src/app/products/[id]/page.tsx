import { notFound } from 'next/navigation';
import { isValidObjectId } from 'mongoose';
import { Product } from '@/models/Product';
import { connectDB } from '@/lib/db';
import { rupiah } from '@/lib/rupiah';
import AddToCartButton from '@/components/AddToCartButton';

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  await connectDB();
  const product = await Product.findById(id);
  if (!product) return notFound();

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Gambar Produk */}
        <div className="col-md-6">
          <img src={product.image} alt={product.name} className="img-fluid rounded" />
          <div className="d-flex mt-3">
            {product.thumbnails?.map((thumb: string, index: number) => (
              <img key={index} src={thumb} width={80} height={80} alt="Thumbnail" className="rounded mx-1" />
            ))}
          </div>
        </div>

        {/* Informasi Produk */}
        <div className="col-md-6">
          <h1>{product.name}</h1>
          {product.category && <p className="text-muted">{product.category}</p>}
          <h3 className="text-primary">{rupiah(product.price)}</h3>
          <p>{product.description}</p>
          {product.stock != null && (
            <p>
              <strong>Stok:</strong> {product.stock > 0 ? `${product.stock} Tersedia` : 'Habis'}
            </p>
          )}
          <AddToCartButton productId={product._id.toString()} />
        </div>
      </div>

      {/* Review & Rating */}
      <section className="reviews mt-5">
        <h3>💬 Ulasan Pelanggan</h3>
        <div className="review-box">
          {product.reviews?.length > 0 ? (
            product.reviews.map((review: { user: string; rating: number; comment: string }, index: number) => (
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
      {product.relatedProducts?.length > 0 && (
        <section className="related-products mt-5">
          <h3>🔥 Produk Terkait</h3>
          <div className="row">
            {product.relatedProducts.map((related: { _id: string; name: string; price: number; image: string }, index: number) => (
              <div key={index} className="col-md-3">
                <div className="card shadow-sm border-0">
                  <img src={related.image} alt={related.name} className="card-img-top" />
                  <div className="card-body text-center">
                    <h6>{related.name}</h6>
                    <p className="text-primary fw-bold">{rupiah(related.price)}</p>
                    <a href={`/products/${related._id}`} className="btn btn-sm btn-outline-primary">
                      Lihat Detail
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
