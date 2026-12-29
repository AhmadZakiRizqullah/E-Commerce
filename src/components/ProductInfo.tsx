'use client'; // Sengaja: isi panjang dari komponen server dikirim terpotong, dan React bawaan Next 15.5 bisa gagal mencocokkannya (galat #418).
import SpecList from '@/components/SpecList';
import { specRows } from '@/lib/catalog';

export default function ProductInfo({ specs, description }: { specs?: string; description: string }) {
  const rows = specRows(specs);

  return (
    <>
      {rows.length > 0 && (
        <>
          <h2 className="h5 mt-4">Spesifikasi</h2>
          <SpecList rows={rows} />
        </>
      )}

      <h2 className="h5 mt-4">Deskripsi</h2>
      <p className="description">{description}</p>
    </>
  );
}
