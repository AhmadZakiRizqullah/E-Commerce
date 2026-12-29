# Redesign toko elektronik: hasil pemeriksaan

29 Desember 2026. Rancangannya ada di [berkas rancangan](2026-12-29-redesign-toko-elektronik-design.md).

## Pemeriksaan otomatis

| Pemeriksaan | Hasil |
|---|---|
| Tes unit | 16 lolos, 0 gagal |
| Build tanpa database, termasuk tipe dan lint | Berhasil. 5 peringatan soal `<img>` biasa dibiarkan, karena alamat foto diisi bebas oleh penjual |
| Tata letak, kontras, ukuran sentuh, label, judul | 17 halaman di 5 lebar (320, 375, 768, 1024, 1440). Halaman pembeli: 0 temuan |
| Keranjang dengan peringatan produk hilang dan checkout dengan pesan galat | 320 dan 1024: 0 temuan |
| Galat hidrasi, dengan berkas sengaja diperlambat atau dikirim baris demi baris | 0 dari 175 pemuatan |
| 320 permintaan halaman produk hampir bersamaan | Semua 200 |
| 18 perpindahan halaman dan tombol di mode pengembangan | 0 galat, 0 peringatan di konsol |

## Klik satu per satu

| Tempat | Yang dicoba dan terbukti bekerja |
|---|---|
| Pita atas | Nama toko, Produk, Keranjang, penanda halaman, Cari dengan kata, kosong, huruf besar, spasi ganda, dan tanda baca |
| Beranda | Lima tautan kategori, Lihat detail produk, Lihat semua produk, baris produk |
| Katalog | Kategori, baris produk, Lihat semua produk saat tidak ada yang cocok. Tombol kembali browser memulihkan pencarian |
| Detail | Semua produk, nama kategori, Tambah ke keranjang, Lihat keranjang |
| Keranjang | Tambah, kurangi (mati saat jumlahnya 1), Hapus, Lanjutkan belanja, Isi data pengiriman, Lihat semua produk saat kosong |
| Checkout | Isian kosong tertahan. Nomor HP salah, harga berubah, produk dihapus, dan server putus masing-masing memunculkan pesan. Isian tetap ada selama keranjangnya belum kosong. Pesanan berhasil membuka halaman pesanan dan mengosongkan keranjang |
| 404 dan halaman gagal | Lihat semua produk. Coba lagi saat database masih mati dan sesudah pulih |
| Dashboard | Pesanan, Produk, Simpan ongkir, Tandai dibayar, Batalkan, tambah, edit, dan hapus produk, Batal, tutup pesan, Keluar |

Tautan "Kabari lewat WhatsApp" hanya diperiksa alamatnya, tidak diklik, karena membuka layanan luar.

## Keadaan selain normal

| Keadaan | Yang tampil |
|---|---|
| Toko kosong | "Belum ada produk yang dijual." |
| Tidak ada hasil | "Tidak ada produk yang cocok." dan tautan ke semua produk |
| Memuat | "Memuat daftar produk...", "Memuat keranjang...", "Membuka..." pada produk yang diketuk |
| Database mati, beranda | Kategori dan cara pesan tetap tampil, produknya diganti pesan |
| Database mati, katalog | Pesan gagal, lalu pulih sendiri tanpa dimuat ulang |
| Database mati, detail dan pesanan | "Halaman gagal dimuat" dan tombol Coba lagi |

## Gerbang antislop

Dial: ENERGY 2, RHYTHM 2, MOTION 1.

### Blok 1: Hard Gate

| Aturan | Status | Bukti |
|---|---|---|
| R-02 | PASS | 50 berkas di `src` diperiksa, tidak ada tanda pisah panjang |
| R-03 | PASS | Halaman pembeli tidak melebar dan target sentuhnya minimal 44px di semua lebar. Catatan: tombol kecil dashboard tingginya 31px, sudah begitu sebelumnya dan di luar cakupan |
| R-17, R-18, R-28, R-36, R-38 | PASS | Testimoni, diskon 50%, dan Subscribe dibuang. Tidak ada FAQ, statistik, atau klaim. Produk contoh diberi keterangan di deskripsinya dan di kaki halaman |
| R-23 | PASS | Foto contoh disetujui bersama rancangan. Logo berupa nama toko |
| R-24, R-26 | PASS | Lihat daftar klik di atas |
| R-25 | PASS | Semua teks halaman pembeli minimal 4,5:1, atau 3:1 untuk teks besar |
| R-27 | PASS | Lihat tabel keadaan di atas |
| R-32 | PASS | Tab maju dan mundur mengikuti urutan yang terlihat di 375px dan 1280px. Garis fokus selalu tampak. Checkout selesai hanya dengan keyboard |
| R-33 | PASS dengan catatan | Satu blok `globals.css` sempat diubah lewat skrip ganti teks. Blok itu sudah ditulis ulang langsung di berkasnya |
| R-34 | Tidak berlaku | Satu mode warna, sesuai keputusan |
| R-35 | PASS | Versi jadi dijalankan dan diklik, buktinya di atas |
| R-37 | PASS | Arah disepakati sebelum pengerjaan |
| R-39 | PASS dengan catatan | Isian pencarian tidak punya label tertulis, penjelasnya tombol Cari di sebelahnya dan nama untuk pembaca layar. Selebihnya: tombol dan tautan asli, semua punya nama, isian lain punya label, satu `h1` per halaman, `lang="id"`, judul berbeda per halaman. Tidak ada animasi sendiri, dan transisi Bootstrap berhenti saat gerak dikurangi |
| R-40 | PASS | Foto halaman pembeli punya ukuran, foto utama diprioritaskan, tidak ada skrip pihak ketiga. Kecepatan halaman tidak diukur |

### Blok 2: Purpose-Gate

| Aturan | Status | Bukti |
|---|---|---|
| R-01, R-07, R-10, R-13, R-22 | PASS | Tidak ada gradasi, pola latar, efek kaca, cahaya, atau ilustrasi |
| R-04 | PASS | Halaman pembeli tanpa ikon. Dua ikon baru di form dashboard (label untuk kategori, daftar untuk spesifikasi) mengikuti isian lain di form itu |
| R-06 | PASS | IBM Plex Sans, alasannya di rancangan |
| R-08, R-09 | PASS | Tidak ada panah atau lencana. "Baru masuk" teks biasa dan memang produk terbaru |
| R-12 | PASS | Halaman pembeli tanpa bayangan |
| R-14 | PASS | Baris spesifikasi, bukan kartu |
| R-19 | PASS | MOTION 1: hanya perubahan saat disorot |

### Blok 3: Liveliness

| Pertanyaan | Status | Bukti |
|---|---|---|
| Dial ditetapkan dan dipatuhi | PASS | Beranda berisi lembar besar, daftar dua kolom, lalu cara pesan dua kolom tak seimbang |
| Satu titik fokus per layar | PASS | Produk terbaru, daftar, harga dan tombol, total, langkah berikutnya |
| Jarak sebagai struktur | PASS | Rapat di dalam satu produk, longgar antar bagian |
| Satu aksen | PASS | Tembaga hanya untuk harga, penanda posisi, dan garis fokus |
| Ciri berulang | PASS | Baris spesifikasi di daftar, detail, cara pesan, keranjang, dan pesanan |
| Design Read sebelum mulai | PASS | Tertulis di rancangan |

### Blok 4: Craftsmanship dan Quality Locks

| Aturan | Status | Bukti |
|---|---|---|
| C-1, R-31 | PASS | Alasan tiap pilihan ada di tabel rancangan |
| C-2, C-4, C-5 | PASS | Lihat daftar klik, tabel keadaan, dan Blok 1 |
| C-3, R-05 | PASS | Bagian beranda mengikuti isi toko. Cara pesan berisi empat hal yang benar terjadi, tanpa ikon bernomor |
| R-11 | PASS | Sudut 3px hanya pada tombol dan isian |
| R-15, R-16 | PASS | "Lihat detail produk", "Tambah ke keranjang", "Isi data pengiriman", "Buat pesanan". Tidak ada kata pemasaran |
| R-20, R-30 | PASS | Hijau papan sirkuit, tembaga, dan baris spesifikasi. Tidak meniru produk lain |
| R-21 | PASS | Mode terang saja, keputusan pemilik |
| R-29 | PASS | Hijau dan satu aksen, sisanya netral. Warna peringatan dan galat bawaan Bootstrap |

## Cacat yang ditemukan dan diperbaiki

1. **Galat hidrasi #418 yang muncul sesekali.** Berasal dari halaman gagal (`error.tsx`) yang baru ditambahkan. React bawaan Next 15.5 salah mencocokkan isi `<main>` kalau berkas itu terlambat dimuat, lalu menggambar ulang seluruh halaman. Diperbaiki di `layout.tsx`. Kasus serupa pada produk dengan puluhan baris spesifikasi diperbaiki lewat `ProductInfo`.
2. Urutan tombol Tab di HP melompat ke pencarian lebih dulu.
3. Halaman gagal tidak punya judul tab.
4. Nama produk panjang menekan baris keranjang di HP.
5. Merek terbaca di foto contoh headphone dan laptop.
6. Tombol tutup di form produk tidak punya nama untuk pembaca layar.

## Belum diperiksa dan batas yang diketahui

- Semua pengujian memakai database tiruan di memori. MongoDB sungguhan belum dicoba.
- Hanya dicoba di browser berbasis Chromium, dengan ukuran HP yang ditiru. HP sungguhan, Safari, Firefox, dan pembaca layar belum dicoba.
- Di browser yang belum mendukung `reading-flow`, tombol Tab di HP melewati pencarian dulu, baru menu.
- Saat database mati, halaman detail dan pesanan baru menampilkan pesan gagal sesudah sekitar 10 detik. Waktu tunggu itu sudah ada sebelumnya.
- Katalog disaring di browser. Cukup untuk puluhan produk, pindahkan ke database kalau sudah ratusan.
