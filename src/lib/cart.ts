import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';

// ID produk -> jumlah. Nama dan harga selalu diambil dari database supaya tidak basi.
export type CartItems = Record<string, number>;

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: {} as CartItems, loaded: false },
  reducers: {
    loadCart: (_state, { payload }: PayloadAction<CartItems>) => ({ items: payload, loaded: true }),
    addToCart: (state, { payload: id }: PayloadAction<string>) => {
      state.items[id] = (state.items[id] ?? 0) + 1;
    },
    setQuantity: (state, { payload }: PayloadAction<{ id: string; quantity: number }>) => {
      if (payload.quantity >= 1) state.items[payload.id] = payload.quantity;
    },
    removeFromCart: (state, { payload: id }: PayloadAction<string>) => {
      delete state.items[id];
    },
  },
});

export const { loadCart, addToCart, setQuantity, removeFromCart } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;

export function parseCart(text: string | null): CartItems {
  try {
    const entries = Object.entries<number>(JSON.parse(text || '{}'));
    return Object.fromEntries(entries.filter(([, quantity]) => Number.isInteger(quantity) && quantity >= 1));
  } catch {
    return {};
  }
}
