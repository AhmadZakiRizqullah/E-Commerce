'use client';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, type RootState } from '@/lib/cart';

export default function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state: RootState) => state.cart.items[productId] ?? 0);

  return (
    <>
      <button type="button" className="btn btn-success btn-lg" onClick={() => dispatch(addToCart(productId))}>
        🛒 Tambah ke Keranjang
      </button>
      <p className="mt-2" role="status">
        {quantity > 0 && (
          <>
            {quantity} di keranjang.{' '}
            <Link href="/cart" className="text-primary text-decoration-underline">Lihat keranjang</Link>
          </>
        )}
      </p>
    </>
  );
}
