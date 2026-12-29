# Redesign toko elektronik: rancangan

Disetujui 29 Desember 2026.

## Tujuan

Toko ini menjadi portofolio: orang yang menilai membukanya, mengeklik, dan mencoba memesan. Karena itu tidak boleh ada tombol mati atau isi karangan, dan tampilannya harus punya ciri sendiri, bukan bawaan Bootstrap.

Pembeli elektronik membandingkan spesifikasi. Jadi spesifikasi tampil langsung di daftar produk, dan baris spesifikasi menjadi ciri visual seluruh toko.

## Keputusan

| Hal | Keputusan |
|---|---|
| Nama | Tetap "E-Commerce" |
| Cakupan | Halaman pembeli: beranda, katalog, detail, keranjang, checkout, status pesanan |
| Gaya | Lembar spesifikasi, satu mode warna |
| Isi beranda | Testimoni, diskon 50%, dan Subscribe dibuang |
| Kategori | Berfungsi: produk punya kategori, katalog bisa disaring dan dicari |
| Dashboard | Susunannya tetap. Form produk bertambah dua isian: kategori dan spesifikasi |

**Tidak dikerjakan:** perbandingan dua produk, produk terkait, ulasan, stok, halaman login penjual, mode gelap.

**Dianggap gagal kalau:** ada tombol yang tidak melakukan apa-apa, halaman bergeser ke samping di HP, atau produk lama tanpa kategori membuat halaman rusak.

## Pendekatan

1. **Tetap memakai Bootstrap, gayanya ditimpa (dipilih).** Dashboard masih bergantung padanya, dan warnanya ikut berubah lewat variabel yang sama.
2. **Pindah ke Tailwind.** Dashboard harus ditulis ulang, padahal tidak termasuk cakupan.
3. **CSS sendiri tanpa Bootstrap di halaman pembeli.** Ada dua sistem gaya berdampingan, dan form serta pesan kesalahan harus dibuat lagi.

## Arah visual

Dibaca sebagai: toko elektronik portofolio, untuk penilai dan pembeli yang membandingkan spesifikasi, bergaya lembar data teknis. Dial antislop: ENERGY 2, RHYTHM 2, MOTION 1.

| Pilihan | Nilai | Alasan |
|---|---|---|
| Hijau papan sirkuit | `#0C4A33` | Warna papan yang ada di dalam semua barang yang dijual |
| Tembaga (satu-satunya aksen) | `#94420F` | Warna jalur di papan itu. Hanya untuk harga, penanda posisi, dan garis fokus |
| Kertas, tinta | `#F5F7F2`, `#10291E` | Terbaca seperti lembar data cetak |
| Alas foto, garis, teks redup | `#E1E9DD`, `#C9D4C6`, `#4D5F52` | Turunan hijau yang sama, jadi palet tidak bertambah |
| IBM Plex Sans | 400, 500, 600 | Dibuat untuk konteks teknis, dan angkanya bisa disejajarkan |
| Daftar berbaris, bukan kartu | garis tipis di antara baris | Mata bisa turun lurus membandingkan nilai |
| Jarak | rapat di dalam satu produk, longgar antar bagian | Satu produk terbaca sebagai satu kelompok |
| Sudut 3px, tanpa bayangan | tombol dan isian | Lembar cetak tidak melayang |
| Tanpa ikon dan emoji | label teks | "Hapus" lebih jelas daripada gambar tempat sampah |

**Ciri berulang:** baris spesifikasi, label di kiri dan nilai di kanan dengan garis tipis di atasnya. Dipakai di daftar, detail, cara pesan, ringkasan keranjang, dan nota pesanan.

## Data

- `category`: salah satu dari `Audio`, `Laptop`, `Ponsel`, `Aksesori`. Wajib di form, boleh kosong pada produk lama.
- `specs`: teks biasa, satu spesifikasi per baris dengan format `Nama: nilai`. Baris tanpa titik dua tetap tampil sebagai label saja. Produk lama boleh kosong.

## Halaman

- **Pita atas:** nama toko, pencarian, Produk, Keranjang dengan jumlah isi. Di HP semuanya terlihat tanpa menu tersembunyi.
- **Beranda:** kategori, satu kalimat pembuka, produk paling baru sebagai lembar spesifikasi besar, enam produk baru berikutnya, cara pesan.
- **Katalog:** alamatnya `/product?kategori=Audio&cari=kabel`, jadi bisa dibagikan. Pencarian mencocokkan semua kata pada nama, kategori, spesifikasi, dan deskripsi. Penyegaran otomatis tiap 10 detik dipertahankan.
- **Detail:** foto, nama, harga, tombol tambah, spesifikasi lengkap, deskripsi. Kotak ulasan dibuang karena tidak ada fitur untuk menulis ulasan.
- **Keranjang dan checkout:** daftar yang muat di 320px, ringkasan di samping pada layar lebar. Isian checkout tetap.
- **Status pesanan:** langkah berikutnya untuk pembeli paling atas, lalu nota.
- **Keadaan lain:** kosong, memuat, dan gagal ada di setiap halaman yang mengambil data. Halaman 404 dan halaman gagal memakai bahasa Indonesia.

## Urutan kerja

1. **Data produk.** `src/lib/catalog.ts` berisi `categories`, `specRows(specs)`, `filterProducts(products, category, search)`, `catalogHref(category, search)`, dengan tes di `catalog.test.mjs`. Lalu model, validasi, form, dan halaman edit.
2. **Kerangka.** `globals.css`, `layout.tsx`, `Navbar`, `Footer`, `CategoryNav`, `SpecList`, `not-found.tsx`, `error.tsx`.
3. **Beranda dan katalog.** `ProductList` menggantikan `ProductCard`, `Catalog` berisi bagian klien katalog.
4. **Detail produk.** `ProductInfo` berisi spesifikasi dan deskripsi sebagai bagian klien, alasannya tertulis di berkasnya.
5. **Keranjang, checkout, status pesanan.**
6. **Produk contoh.** `scripts/seed.mjs`: menambah yang belum ada, tidak pernah menghapus atau menimpa.
7. **Pemeriksaan.** Tes unit, tipe, lint, build tanpa database, lalu setiap tombol dicoba di browser pada 320px, 375px, dan layar lebar.

## Yang paling mungkin bermasalah

1. Produk lama tanpa kategori dan spesifikasi: tampil normal tanpa tabel kosong.
2. Database mati atau belum diatur: bagian tetap beranda muncul, produknya diganti pesan, dan build tetap berhasil.
3. Pencarian berisi tanda baca, huruf besar, atau spasi ganda: hasilnya benar dan tidak ada galat.
4. Nama produk atau nilai spesifikasi yang sangat panjang di layar 320px: turun baris, tidak melebar.
5. Kategori ngawur di alamat: tampil semua produk.
