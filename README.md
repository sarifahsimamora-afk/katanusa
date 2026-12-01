# 🌿 KataNusa — Kamus Digital Bahasa Daerah Indonesia

Aplikasi web full-stack (React + Vite + Tailwind di `client/`, Express + SQLite di `server/`).
Versi ini berfokus pada **Bahasa Lampung** (Dialek Api & Nyo) dan dirancang modular untuk bahasa daerah lain.

## Menjalankan

Prasyarat: Node.js 18+.

```bash
# 1. pasang dependensi (sekali saja)
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..

# 2. (opsional) konfigurasi backend
cp server/.env.example server/.env      # lalu isi JWT_SECRET & ADMIN_PASSWORD

# 3. jalankan backend + frontend bersamaan
npm run dev
```

- Frontend: http://localhost:5173  ·  API: http://localhost:5000/api/health
- Saat database masih kosong, server membuat tabel + data awal otomatis. **Database lama Anda
  (`server/data/katanusa.sqlite`) tidak diubah/ditimpa** — cukup biarkan file itu di tempatnya.
- Akun admin awal (hanya untuk development, jika `ADMIN_PASSWORD` kosong): `admin@katanusa.id` / `admin123`.
  **Segera ganti** lewat *Panel Admin → Pengaturan*. Server menampilkan peringatan selama password itu masih dipakai.
- Uji backend: jalankan server, lalu `npm run test:api` (50 pemeriksaan).

## Produksi
- `NODE_ENV=production` dan `JWT_SECRET` (acak, ≥ 24 karakter) **wajib** diisi, kalau tidak server menolak start.
- Atur `CORS_ORIGINS` ke domain frontend. Jangan pernah membagikan/commit `server/.env`.
- `npm run build` menghasilkan `client/dist` (sajikan dengan web server dan proxy `/api` & `/uploads` ke backend).

## Struktur halaman (routing hash)
`#/` Beranda · `#/kamus` · `#/kamus/:id` Detail · `#/kategori` · `#/kuis` · `#/budaya` · `#/favorit` · `#/tentang` ·
`#/admin` (login) · `#/admin/{kosakata|kategori|bahasa|dialek|artikel|pengguna|laporan|pengaturan}`.

## Keamanan & perilaku data
- Endpoint publik **hanya** menampilkan kosakata `verified`. Draf/menunggu verifikasi hanya terlihat oleh admin (token).
- Kuis dinilai di server: soal dikirim **tanpa** kunci jawaban; kunci & pembahasan baru dikirim setelah menjawab.
- Tidak ada lagi "data contoh" otomatis di frontend: kegagalan server tampil sebagai pesan error yang jelas.
- Login dibatasi (10 percobaan/15 menit), password di-hash bcrypt, secret JWT tidak lagi tertanam di kode.
- Unggah audio dibatasi ekstensi (.mp3 .wav .ogg .m4a .webm) dan 10 MB.
