import Link from 'next/link';
import { catalogHref, categories } from '@/lib/catalog';

export default function CategoryNav({ current, search }: { current?: string; search?: string }) {
  return (
    <nav className="category-nav" aria-label="Kategori produk">
      <div className="container">
        {['', ...categories].map((category) => (
          <Link key={category} href={catalogHref(category, search)} aria-current={category === current ? 'page' : undefined}>
            {category || 'Semua'}
          </Link>
        ))}
      </div>
    </nav>
  );
}
