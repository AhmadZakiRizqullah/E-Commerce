import Catalog from '@/components/Catalog';
import CategoryNav from '@/components/CategoryNav';
import { categories } from '@/lib/catalog';

interface Props {
  searchParams: Promise<{ kategori?: string | string[]; cari?: string | string[] }>;
}

async function readFilter(searchParams: Props['searchParams']) {
  const { kategori, cari = '' } = await searchParams;
  const category = categories.find((name) => name === kategori) ?? '';
  const search = String(cari).trim();
  const title = search ? `Hasil untuk "${search}"${category && ` di ${category}`}` : category || 'Semua produk';
  return { category, search, title };
}

export async function generateMetadata({ searchParams }: Props) {
  const { title } = await readFilter(searchParams);
  return { title };
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, search, title } = await readFilter(searchParams);

  return (
    <>
      <CategoryNav current={category} search={search} />
      <div className="container page">
        <h1>{title}</h1>
        <Catalog category={category} search={search} />
      </div>
    </>
  );
}
