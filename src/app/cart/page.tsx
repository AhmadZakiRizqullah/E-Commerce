'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiShoppingCart, FiTrash2, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';

interface CartItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
  };
  quantity: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await axios.get('/api/cart');
      setCartItems(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await axios.put(`/api/cart/${itemId}`, { quantity: newQuantity });
      fetchCartItems();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      await axios.delete(`/api/cart/${itemId}`);
      fetchCartItems();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (loading) {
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
          {cartItems.length === 0 ? (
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
                      <tr key={item._id}>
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
                              onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            >
                              <FiMinus />
                            </button>
                            <span className="mx-2">{item.quantity}</span>
                            <button 
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => updateQuantity(item._id, item.quantity + 1)}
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
                            onClick={() => removeItem(item._id)}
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
                    <span className="fw-bold">Gratis</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0">Total</span>
                    <span className="h5 mb-0 text-primary">Rp {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="d-flex justify-content-between mt-4">
                <Link href="/product" className="btn btn-outline-primary">
                  <FiArrowLeft className="me-2" />Lanjutkan Belanja
                </Link>
                <button className="btn btn-primary">
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
