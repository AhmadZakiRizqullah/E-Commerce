// Mengisi toko dengan produk contoh: npm run seed
// Hanya menambah yang namanya belum ada, tidak pernah menghapus atau menimpa.
import mongoose from 'mongoose';
import { Product } from '../src/models/Product.ts';

const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=600&q=70`;

// Yang paling bawah menjadi produk terbaru, jadi tampil paling besar di beranda.
const products = [
  {
    name: 'Mouse Nirkabel',
    price: 189000,
    category: 'Aksesori',
    specs: 'Sambungan: USB 2,4 GHz\nBerat: 95 g\nBaterai: 1 × AA\nSensor: 1.600 DPI\nTombol: 3',
    description: 'Mouse kecil yang mudah dibawa bersama laptop. Produk contoh untuk portofolio.',
    image: photo('1527864550417-7fd91fc51a46'),
  },
  {
    name: 'Ponsel 6,7 inci 128 GB',
    price: 3299000,
    category: 'Ponsel',
    specs: 'Layar: 6,7 inci, 90 Hz\nPenyimpanan: 128 GB\nBaterai: 5.000 mAh\nRAM: 6 GB\nKamera: 48 MP\nBerat: 195 g',
    description: 'Layar lebar dan baterai besar untuk menonton dan membaca. Produk contoh untuk portofolio.',
    image: photo('1567581935884-3349723552ca'),
  },
  {
    name: 'Laptop 13 inci 8 GB',
    price: 7999000,
    category: 'Laptop',
    specs: 'Layar: 13,3 inci, 1920 × 1080\nRAM: 8 GB\nPenyimpanan: SSD 256 GB\nBaterai: 10 jam\nBerat: 1,2 kg\nColokan: 2 USB-C',
    description: 'Laptop ringan untuk mengetik, rapat video, dan pekerjaan kantor. Produk contoh untuk portofolio.',
    image: photo('1496181133206-80ce9b88a853'),
  },
  {
    name: 'Headphone Nirkabel',
    price: 749000,
    category: 'Audio',
    specs: 'Sambungan: Bluetooth 5.3\nBerat: 250 g\nDriver: 40 mm\nBaterai: 30 jam\nPengisian: USB-C',
    description: 'Headphone tanpa kabel yang bisa dilipat. Produk contoh untuk portofolio.',
    image: photo('1505740420928-5e560c06d30e'),
  },
  {
    name: 'Keyboard Mekanik 84 Tombol',
    price: 899000,
    category: 'Aksesori',
    specs: 'Sambungan: USB-C\nBerat: 780 g\nBaterai: Tidak ada\nSakelar: Merah, linear\nKabel: Bisa dilepas',
    description: 'Keyboard ringkas dengan tombol panah. Sakelarnya bisa diganti tanpa solder. Produk contoh untuk portofolio.',
    image: photo('1595225476474-87563907a212'),
  },
  {
    name: 'Ponsel 6,1 inci 256 GB',
    price: 5499000,
    category: 'Ponsel',
    specs: 'Layar: 6,1 inci, 120 Hz\nPenyimpanan: 256 GB\nBaterai: 4.000 mAh\nRAM: 8 GB\nKamera: 50 MP\nBerat: 172 g',
    description: 'Ukurannya masih nyaman dipakai dengan satu tangan. Produk contoh untuk portofolio.',
    image: photo('1585060544812-6b45742d762f'),
  },
  {
    name: 'Laptop 14 inci 16 GB',
    price: 12499000,
    category: 'Laptop',
    specs: 'Layar: 14 inci, 1920 × 1200\nRAM: 16 GB\nPenyimpanan: SSD 512 GB\nBaterai: 12 jam\nBerat: 1,4 kg\nColokan: 2 USB-C, 1 USB-A, HDMI',
    description: 'RAM lebih besar untuk membuka banyak aplikasi sekaligus. Produk contoh untuk portofolio.',
    image: photo('1593642632823-8f785ba67e45'),
  },
  {
    name: 'Headphone Kabel',
    price: 1150000,
    category: 'Audio',
    specs: 'Sambungan: Kabel 3,5 mm\nBerat: 210 g\nDriver: 40 mm\nBaterai: Tidak perlu\nImpedansi: 32 ohm\nPanjang kabel: 1,5 m',
    description: 'Rangka logam dan bantalan kulit. Bekerja langsung begitu kabelnya dicolokkan, tanpa mengisi daya. Produk contoh untuk portofolio.',
    // Dipotong supaya merek yang terukir di barangnya tidak terlihat.
    image: photo('1484704849700-f032a568e944') + '&crop=focalpoint&fp-x=0.68&fp-y=0.45&fp-z=1.35',
  },
];

await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
try {
  const existing = (await Product.find({ name: { $in: products.map(({ name }) => name) } })).map(({ name }) => name);
  const missing = products.filter(({ name }) => !existing.includes(name));
  await Product.insertMany(missing);
  console.log(`${missing.length} produk contoh ditambahkan, ${existing.length} sudah ada.`);
} finally {
  await mongoose.disconnect();
}
