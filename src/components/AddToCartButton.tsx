'use client';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, type RootState } from '@/lib/cart';

export default function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state: RootState) => state.cart.items[productId] ?? 0);

  return (
    <>
      <button type="button" className="btn btn-primary btn-lg w-100" onClick={() => dispatch(addToCart(productId))}>
        Tambah ke keranjang
      </button>
      <p className="mt-2 mb-0" role="status">
        {quantity > 0 && (
          <>
            {quantity} di keranjang. <Link href="/cart" className="text-link">Lihat keranjang</Link>
          </>
        )}
      </p>
    </>
  );
}
