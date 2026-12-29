import mongoose, { Schema, model, Document } from 'mongoose';

interface IProduct extends Document {
  name: string;
  price: number;
  description: string;
  image: string;
  // Kosong pada produk yang dibuat sebelum ada kategori dan spesifikasi.
  category?: string;
  specs?: string;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  category: String,
  specs: String,
});

export const Product = mongoose.models.Product || model<IProduct>('Product', ProductSchema);
