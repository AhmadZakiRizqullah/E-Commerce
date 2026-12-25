'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiShoppingCart, FiTrash2, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutForm from '@/components/CheckoutForm';
import { loadCart, removeFromCart, setQuantity, store, type RootState } from '@/lib/cart';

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

  if (ordered || !loaded || (!isEmpty && !products && !failed)) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 rounded-lg">
        <div className="card-header bg-white py-3">
          <h2 className="text-center font-weight-bold text-primary mb-0">
            <FiShoppingCart className="me-2" />Keranjang Belanja
          </h2>
        </div>
        <div className="card-body p-4">
          {goneCount > 0 && (
            <div className="alert alert-warning" role="alert">
              {goneCount} produk sudah tidak tersedia dan dihapus dari keranjang Anda.
            </div>
          )}
          {!isEmpty && !products ? (
            <div className="alert alert-danger mb-0" role="alert">
              Keranjang gagal dimuat. Isinya tetap tersimpan, silakan muat ulang halaman ini.
            </div>
          ) : isEmpty ? (
            <div className="text-center py-5">
              <div className="display-1 text-muted mb-4">
                <FiShoppingCart />
              </div>
              <h3 className="text-muted mb-4">Keranjang belanja Anda kosong</h3>
              <p className="text-muted mb-4">Silakan tambahkan produk ke keranjang Anda</p>
              <Link href="/product" className="btn btn-primary btn-lg">
                <FiArrowLeft className="me-2" />Lanjutkan Belanja
              </Link>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "50%" }}>Produk</th>
                      <th scope="col" className="text-center">Jumlah</th>
                      <th scope="col" className="text-end">Harga Satuan</th>
                      <th scope="col" className="text-end">Total</th>
                      <th scope="col" className="text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.product._id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={item.product.image} 
                              alt={item.product.name}
                              className="me-3"
                              style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                            />
                            <span>{item.product.name}</span>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="d-flex align-items-center justify-content-center">
                            <button 
                              className="btn btn-sm btn-outline-secondary"
                              aria-label="Kurangi jumlah"
                              disabled={item.quantity === 1}
                              onClick={() => dispatch(setQuantity({ id: item.product._id, quantity: item.quantity - 1 }))}
                            >
                              <FiMinus />
                            </button>
                            <span className="mx-2">{item.quantity}</span>
                            <button 
                              className="btn btn-sm btn-outline-secondary"
                              aria-label="Tambah jumlah"
                              onClick={() => dispatch(setQuantity({ id: item.product._id, quantity: item.quantity + 1 }))}
                            >
                              <FiPlus />
                            </button>
                          </div>
                        </td>
                        <td className="text-end">Rp {item.product.price.toLocaleString()}</td>
                        <td className="text-end">Rp {(item.product.price * item.quantity).toLocaleString()}</td>
                        <td className="text-center">
                          <button 
                            className="btn btn-sm btn-danger"
                            aria-label="Hapus"
                            onClick={() => dispatch(removeFromCart(item.product._id))}
                          >
                            <FiTrash2 />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="card mt-4 border-0 bg-light">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span>Subtotal</span>
                    <span className="fw-bold">Rp {total.toLocaleString()}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span>Pengiriman</span>
                    <span className="fw-bold">Dihitung setelah pesanan dibuat</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0">Total belum termasuk ongkir</span>
                    <span className="h5 mb-0 text-primary">Rp {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="d-flex justify-content-between mt-4">
                <Link href="/product" className="btn btn-outline-primary">
                  <FiArrowLeft className="me-2" />Lanjutkan Belanja
                </Link>
                {!checkingOut && (
                  <button className="btn btn-primary" onClick={() => setCheckingOut(true)}>
                    Checkout
                  </button>
                )}
              </div>
              {checkingOut && (
                <CheckoutForm
                  items={items}
                  total={total}
                  onStale={() => setRefresh(refresh + 1)}
                  onOrdered={handleOrdered}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
