# 📱 CBT Informatika Kelas XI (Fase F) - Mobile Edition

Aplikasi Computer Based Test (CBT) berbasis web dengan tampilan **Mobile-First (Handphone)** yang responsif, modern, dan siap langsung dijalankan melalui **Vercel App**.

---

## ✨ Fitur & Ketentuan Khusus

1. **Peringatan Anti-Refresh & Anti-Buka Tab (Auto-Refresh Otomatis)**:
   - Peringatan jelas dan tegas pada halaman login, bar atas ujian, dan keyboard shortcut (F5 & Ctrl+R).
   - **Auto-Refresh Anti-Curang**: Jika siswa membuka tab baru, berpindah tab/aplikasi, keluar dari fokus jendela Chrome, menekan tombol Back, atau menutup/meninggalkan halaman saat mengerjakan ujian, halaman akan **otomatis me-refresh** dan sesi diulang dari awal (disertai notifikasi peringatan pada halaman masuk).
   - Terdapat `beforeunload` dialog pengaman untuk mencegah siswa memuat ulang halaman secara tidak sengaja saat ujian aktif (tetapi dilewati saat auto-refresh anti-curang berjalan).

2. **Instruksi Pengiriman Screenshot Nilai**:
   - Di kartu hasil akhir ujian (*score card*), terdapat instruksi jelas:
     > 📸 **PENTING**: Silakan **SCREENSHOT** nilai ini dan kirimkan ke Guru Mata Pelajaran: **Adis Wibawa Budi Santosa**.
   - Dilengkapi peringatan agar tidak me-refresh layar hasil sebelum screenshot berhasil diambil.

3. **60 Bank Soal Lengkap Informatika Kelas XI (Fase F)**:
   - Terdiri dari **30 Soal Bagian I (Latihan)** dan **30 Soal Bagian II (Ujian)**.
   - Cakupan Materi:
     1. Konsep Dasar Jaringan Komputer Lokal (LAN)
     2. Cara Kerja Internet & Protokol Komunikasi
     3. Keamanan Jaringan & Etika Berinternet
     4. Pengenalan Algoritma & Flowchart
     5. Pemrograman Dasar C++
   - Disertai kunci jawaban statis dan pembahasan lengkap untuk setiap butir soal.

4. **Tampilan Khusus Handphone (Mobile-First)**:
   - Layout ramping menyerupai aplikasi smartphone native (lebar optimal 520px di desktop/laptop).
   - **App Bar Atas**: Menampilkan Nama & Kelas, countdown timer (90 menit), dan progress bar.
   - **Bottom Sheet Drawer**: Laci nomor soal 1–60 dengan indikator warna (Sudah dijawab: hijau, Ragu-ragu: kuning, Belum dijawab: putih).
   - **Fixed Bottom Navigation**: Tombol navigasi Sebelum, Ragu, Lanjut/Selesai selalu menempel di bawah layar.
   - **Kartu Hasil & Skor Akhir**: Skor 0–100, KKM: 75, rincian benar/salah/kosong, tombol Cetak PDF, dan tinjauan kunci jawaban serta pembahasan.

---

## 🚀 Cara Menjalankan & Deploy ke Vercel

### Metode 1: Hubungkan ke Vercel via GitHub (Rekomendasi)
1. Buat repository baru di [GitHub](https://github.com/).
2. Unggah seluruh berkas project ini ke repository tersebut.
3. Buka dashboard [Vercel](https://vercel.com) > Klik **Add New...** > **Project**.
4. Import repository GitHub Anda, lalu klik **Deploy**.
5. Aplikasi CBT handphone Anda siap diakses melalui tautan `https://nama-project.vercel.app`!

### Metode 2: Deploy dengan Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

### Metode 3: Buka Langsung di Browser
Buka file `index.html` menggunakan browser di HP atau laptop Anda.
