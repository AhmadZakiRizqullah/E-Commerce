import { randomUUID } from 'crypto';
import mongoose, { Schema, model } from 'mongoose';

export interface IOrder {
  _id: string;
  name: string;
  phone: string;
  address: string;
  items: { name: string; price: number; quantity: number }[];
  total: number; // harga barang saja, belum termasuk ongkir
  shipping?: number; // kosong sampai dihitung penjual
  paid: boolean;
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    // Acak, karena siapa pun yang tahu ID-nya bisa membuka halaman pesanan. ObjectId bisa ditebak.
    _id: { type: String, default: () => randomUUID() },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: [{ _id: false, name: String, price: Number, quantity: Number }],
    total: { type: Number, required: true },
    shipping: Number,
    paid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Order = mongoose.models.Order || model<IOrder>('Order', OrderSchema);
