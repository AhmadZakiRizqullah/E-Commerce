'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Hapus "${name}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    setFailed(false);
    try {
      await axios.delete(`/api/products/${id}`);
      router.refresh();
    } catch (error) {
      console.error('Error deleting product:', error);
      setFailed(true);
    }
  };

  return (
    <>
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={handleDelete}>Hapus</button>
      {failed && <div className="text-danger small" role="alert">Gagal dihapus</div>}
    </>
  );
}
