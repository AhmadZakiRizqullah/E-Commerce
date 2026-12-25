'use client';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { loadCart, parseCart, store } from '@/lib/cart';

const KEY = 'cart';

// Browser bisa memblokir localStorage; keranjang tetap jalan selama halaman tidak dimuat ulang.
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState().cart.items));
  } catch {}
};

export default function CartProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const load = () => store.dispatch(loadCart(parseCart(read())));
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY || e.key === null) load(); // berubah dari tab lain
    };

    load();
    const unsubscribe = store.subscribe(save);
    window.addEventListener('storage', onStorage);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
