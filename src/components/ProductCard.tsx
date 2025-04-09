import Link from 'next/link';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card product-card shadow-sm border-0">
        <img src={product.image} className="card-img-top rounded" alt={product.name} />
        <div className="card-body text-center">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text fw-bold text-primary">Rp {product.price.toLocaleString()}</p>
          <Link href={`/products/${product._id}`} className="btn btn-outline-primary btn-sm">
            Detail Produk
          </Link>
        </div>
      </div>
    </div>
  );
}
