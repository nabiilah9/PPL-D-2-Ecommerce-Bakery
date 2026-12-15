# Seloyang Rasa Bakery (`PPL-D-2-Ecommerce-Bakery`)

Aplikasi e-commerce berbasis web untuk toko roti dan kue **Seloyang Rasa Bakery**, dikembangkan oleh Kelompok 2 pada mata kuliah **Proyek Perangkat Lunak (PPL-D)** Semester Ganjil 2026/2027, Program Studi S-1 Teknik Informatika, Universitas Trunojoyo Madura.

## Deskripsi Aplikasi

**Seloyang Rasa Bakery** menyediakan platform pemesanan produk roti dan kue secara daring mulai dari penjelajahan katalog, pengelolaan keranjang belanja, penerapan kupon diskon, perhitungan ongkos kirim otomatis, hingga pembayaran digital dan pemantauan pesanan.

### Fitur Utama
- **Autentikasi & Otorisasi Berbasis Peran:** Registrasi, login email/username, dan login Google (Laravel Socialite) dengan pembagian hak akses `ADMIN`, `CLIENT`, dan `COURIER`.
- **Katalog & Rekomendasi Produk:** Halaman beranda, katalog menu per kategori, detail produk, penawaran promo, serta rekomendasi produk terlaris berdasarkan skoring penjualan dan ulasan.
- **Keranjang, Kupon & Checkout:** Pengelolaan keranjang belanja, validasi kode kupon/diskon (persen maupun nominal tetap), dan pemilihan metode pengiriman.
- **Perhitungan Ongkos Kirim:** Integrasi API RajaOngkir untuk estimasi biaya pengiriman kurir (`JNE`, `SiCepat`, `J&T`) berdasarkan berat produk dan tujuan.
- **Pembayaran Digital:** Integrasi Midtrans Snap untuk pembayaran melalui Virtual Account bank dan e-wallet (`GoPay`, `ShopeePay`, `QRIS`, `DANA`) lengkap dengan *webhook* pembaruan status transaksi otomatis.
- **Ulasan & Dashboard Admin:** Pemberian rating/ulasan oleh pelanggan setelah transaksi serta dashboard Admin untuk pengelolaan produk, kategori, kupon, pesanan, dan analisis penjualan.

### Teknologi yang Digunakan
- **Backend:** PHP `^8.2`, Laravel `^12.0`, Inertia.js (`inertiajs/inertia-laravel ^2.0`), Laravel Socialite `^5.20`
- **Frontend:** React `^19.0.0`, TypeScript `^5.7.2`, Tailwind CSS `^4.0.0`, Vite `^6.0`, `@inertiajs/react ^2.0.0`
- **Database:** SQLite (default lokal)
- **Integrasi Eksternal:** Midtrans Snap (`midtrans/midtrans-php ^2.6`), RajaOngkir Komerce API v1, Google Maps API (`@react-google-maps/api`)
- **Pengujian:** PestPHP `^3.7`

## Cara Menjalankan Aplikasi (Lokal)

### Prasyarat
Pastikan perangkat Anda sudah terpasang:
- PHP `>= 8.2` beserta ekstensi standar Laravel (`pdo_sqlite`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`)
- Composer
- Node.js & npm

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/nabiilah9/PPL-D-2-Ecommerce-Bakery.git
   cd PPL-D-2-Ecommerce-Bakery
   ```

2. **Install dependensi backend dan frontend**
   ```bash
   composer install
   npm install
   ```

3. **Salin konfigurasi environment dan buat *application key***
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Siapkan database SQLite dan jalankan migrasi**
   ```bash
   touch database/database.sqlite
   php artisan migrate
   ```
   *(Di Windows PowerShell, gunakan `New-Item -ItemType File -Path database/database.sqlite -Force` sebagai pengganti `touch`.)*

5. **Lengkapi variabel API di file `.env`**
   Sesuaikan kunci layanan eksternal sesuai akun *sandbox*/pengembangan Anda:
   - `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, `MIDTRANS_IS_PRODUCTION=false`
   - `RAJAONGKIR_API_KEY`, `RAJAONGKIR_ORIGIN_ID`
   - `VITE_GOOGLE_MAPS_API_KEY`

6. **Jalankan server pengembangan**
   Gunakan perintah tunggal berikut untuk menjalankan server Laravel, *queue listener*, dan Vite sekaligus:
   ```bash
   composer run dev
   ```
   Atau jalankan secara terpisah pada dua terminal:
   ```bash
   php artisan serve
   npm run dev
   ```
   Aplikasi dapat diakses melalui `http://localhost:8000` (atau URL yang ditampilkan oleh `php artisan serve`).

7. **Menjalankan pengujian (opsional)**
   ```bash
   php artisan test
   ```

## Daftar Anggota Kelompok 2 & Peran

| No | NIM | Nama Lengkap | Peran |
| :--- | :--- | :--- | :--- |
| 1 | 23-047 | Yunika Lestari | `[Scrum Master/Project Manager]` |
| 2 | 23-092 | Nabiilah Rizqi Amalia | `[Product Owner/System Analyst]` |
| 3 | 23-108 | Riefqi Dwi Kurniawan | `[UI/UX Designer]` |
| 4 | 23-177 | Muhammad Hanif | `[QA/Tester, Dokumentasi & Branding]` |
| 5 | 23-195 | Mohammad Ariel Rifqi Ahsan | `[Frontend Developer]` |
| 6 | 23-176 | Muhammad Zulfri Choirul Anwar | `[Backend Developer]` |
