'use client';
import Link from 'next/link';
import DeleteProductButton from '@/components/DeleteProductButton';
import { rupiah } from '@/lib/rupiah';

interface Row {
  id: string;
  name: string;
  price: number;
  image: string;
}

// Komponen klien, karena tabel server yang panjang dikirim terpotong-potong dan React kadang gagal menampilkan perubahannya.
export default function ProductTable({ products }: { products: Row[] }) {
  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead>
          <tr>
            <th scope="col">Produk</th>
            <th scope="col" className="text-end">Harga</th>
            <th scope="col" className="text-end">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <img src={product.image} alt="" className="me-3 rounded" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                <span>{product.name}</span>
              </td>
              <td className="text-end text-nowrap">{rupiah(product.price)}</td>
              <td className="text-end text-nowrap">
                <Link href={`/dashboard/products/${product.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                <DeleteProductButton id={product.id} name={product.name} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
