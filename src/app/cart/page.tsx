'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutForm from '@/components/CheckoutForm';
import SpecList from '@/components/SpecList';
import { loadCart, removeFromCart, setQuantity, store, type RootState } from '@/lib/cart';
import { rupiah } from '@/lib/rupiah';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function CartPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, loaded } = useSelector((state: RootState) => state.cart);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [goneCount, setGoneCount] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [checkingOut, setCheckingOut] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const isEmpty = Object.keys(items).length === 0;

  useEffect(() => {
    if (!loaded || isEmpty) return;
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get<Product[]>('/api/products');
        const gone = Object.keys(store.getState().cart.items).filter((id) => !data.some((product) => product._id === id));
        if (gone.length > 0) setGoneCount(gone.length);
        gone.forEach((id) => dispatch(removeFromCart(id)));
        setProducts(data);
        setFailed(false);
      } catch (error) {
        console.error('Error fetching cart products:', error);
        setFailed(true);
      }
    };
    fetchProducts();
  }, [loaded, isEmpty, refresh, dispatch]);

  const handleOrdered = (id: string) => {
    setOrdered(true);
    dispatch(loadCart({}));
    router.push(`/orders/${id}`);
  };

  const cartItems = (products ?? [])
    .filter((product) => items[product._id])
    .map((product) => ({ product, quantity: items[product._id] }));
  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const loading = ordered || !loaded || (!isEmpty && !products && !failed);

  return (
    <div className="container page">
      <h1>Keranjang</h1>
      {goneCount > 0 && (
        <div className="alert alert-warning" role="alert">
          {goneCount} produk sudah tidak tersedia dan dihapus dari keranjang Anda.
        </div>
      )}
      {loading ? (
        <p className="notice" role="status">{ordered ? 'Membuka pesanan Anda...' : 'Memuat keranjang...'}</p>
      ) : isEmpty ? (
        <div className="notice">
          <p>Keranjang Anda masih kosong.</p>
          <Link href="/product" className="btn btn-primary">Lihat semua produk</Link>
        </div>
      ) : !products ? (
        <p className="notice" role="alert">Keranjang gagal dimuat. Isinya tetap tersimpan, silakan muat ulang halaman ini.</p>
      ) : (
        <div className="cart">
          <div>
            <ul className="cart-list">
              {cartItems.map(({ product, quantity }) => (
                <li key={product._id} className="cart-row">
                  <img src={product.image} alt="" width={96} height={96} className="photo" />
                  <div className="name">
                    <strong>{product.name}</strong>
                    <div className="text-muted">{rupiah(product.price)}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-link"
                    aria-label={`Hapus ${product.name}`}
                    onClick={() => dispatch(removeFromCart(product._id))}
                  >
                    Hapus
                  </button>
                  <div className="stepper">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      aria-label={`Kurangi jumlah ${product.name}`}
                      disabled={quantity === 1}
                      onClick={() => dispatch(setQuantity({ id: product._id, quantity: quantity - 1 }))}
                    >
                      −
                    </button>
                    <output>{quantity}</output>
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      aria-label={`Tambah jumlah ${product.name}`}
                      onClick={() => dispatch(setQuantity({ id: product._id, quantity: quantity + 1 }))}
                    >
                      +
                    </button>
                  </div>
                  <p className="price">{rupiah(product.price * quantity)}</p>
                </li>
              ))}
            </ul>
            <Link href="/product" className="btn btn-link px-0 mt-2">Lanjutkan belanja</Link>
          </div>

          <div>
            <h2 className="h4">Ringkasan</h2>
            <SpecList rows={[['Pengiriman', 'Dihitung setelah pesanan dibuat']]} />
            <p className="total">Total belum termasuk ongkir <span className="price">{rupiah(total)}</span></p>
            {checkingOut ? (
              <CheckoutForm
                items={items}
                total={total}
                onStale={() => setRefresh(refresh + 1)}
                onOrdered={handleOrdered}
              />
            ) : (
              <button type="button" className="btn btn-primary btn-lg w-100" onClick={() => setCheckingOut(true)}>
                Isi data pengiriman
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
