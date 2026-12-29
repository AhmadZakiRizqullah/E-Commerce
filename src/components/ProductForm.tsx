'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { FiBox, FiDollarSign, FiFileText, FiImage, FiList, FiPlus, FiTag } from 'react-icons/fi';
import { categories } from '@/lib/catalog';
import { rupiahHint, rupiahPattern } from '@/lib/rupiah';

export interface ProductData {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category?: string;
  specs?: string;
}

const emptyForm = { name: '', price: '', category: '', specs: '', description: '', image: '' };

// Dengan `product` form ini mengedit, tanpa `product` form ini menambah.
export default function ProductForm({ product }: { product?: ProductData }) {
  const router = useRouter();
  const [form, setForm] = useState(
    product
      ? {
          name: product.name,
          price: product.price.toLocaleString('id-ID'),
          category: product.category ?? '',
          specs: product.specs ?? '',
          description: product.description,
          image: product.image,
        }
      : emptyForm
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFailed(false);
    try {
      if (product) {
        await axios.put(`/api/products/${product._id}`, form);
        router.push('/dashboard/products');
      } else {
        await axios.post('/api/products', form);
        setSuccess(true);
        setForm(emptyForm);
      }
      router.refresh();
    } catch (error) {
      console.error('Error saving product:', error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-lg">
            <div className="card-header bg-transparent py-3">
              <h1 className="h3 text-center text-primary mb-0">
                {product ? 'Edit Produk' : <><FiPlus className="me-2" />Tambah Produk Baru</>}
              </h1>
            </div>
            <div className="card-body p-4">
              {success && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  Produk berhasil ditambahkan!
                  <button type="button" className="btn-close" aria-label="Tutup" onClick={() => setSuccess(false)}></button>
                </div>
              )}
              {failed && (
                <div className="alert alert-danger" role="alert">
                  Produk gagal disimpan. Jika sesi login Anda habis,{' '}
                  <a href="/api/auth/signin" target="_blank" className="alert-link">login lagi di tab baru</a>, lalu kirim ulang.
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label d-flex align-items-center">
                    <FiBox className="me-2 text-primary" /> Nama Produk
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name" 
                    value={form.name}
                    placeholder="Masukkan nama produk" 
                    className="form-control form-control-lg" 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="price" className="form-label d-flex align-items-center">
                    <FiDollarSign className="me-2 text-primary" /> Harga
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">Rp</span>
                    <input 
                      type="text" 
                      inputMode="numeric"
                      pattern={rupiahPattern}
                      title={rupiahHint}
                      id="price"
                      name="price" 
                      value={form.price}
                      placeholder="Masukkan harga produk" 
                      className="form-control form-control-lg" 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="category" className="form-label d-flex align-items-center">
                    <FiTag className="me-2 text-primary" /> Kategori
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    className="form-select form-select-lg"
                    onChange={handleChange}
                    required
                  >
                    <option value="">Pilih kategori</option>
                    {categories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="specs" className="form-label d-flex align-items-center">
                    <FiList className="me-2 text-primary" /> Spesifikasi
                  </label>
                  <textarea
                    id="specs"
                    name="specs"
                    value={form.specs}
                    placeholder={'Baterai: 30 jam\nBerat: 250 g'}
                    className="form-control form-control-lg"
                    rows={4}
                    onChange={handleChange}
                    aria-describedby="specs-hint"
                  />
                  <div id="specs-hint" className="form-text">
                    Satu spesifikasi per baris, dipisah titik dua. Tiga baris pertama tampil di daftar produk.
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label d-flex align-items-center">
                    <FiFileText className="me-2 text-primary" /> Deskripsi
                  </label>
                  <textarea 
                    id="description"
                    name="description" 
                    value={form.description}
                    placeholder="Masukkan deskripsi produk" 
                    className="form-control form-control-lg" 
                    rows={4}
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="image" className="form-label d-flex align-items-center">
                    <FiImage className="me-2 text-primary" /> URL Gambar
                  </label>
                  <input 
                    type="text" 
                    id="image"
                    name="image" 
                    value={form.image}
                    placeholder="Masukkan URL gambar produk" 
                    className="form-control form-control-lg" 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="d-grid">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg py-3" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Menyimpan...
                      </>
                    ) : (
                      <>{product ? 'Simpan Perubahan' : 'Tambah Produk'}</>
                    )}
                  </button>
                  {product && <Link href="/dashboard/products" className="btn btn-link mt-2">Batal</Link>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
