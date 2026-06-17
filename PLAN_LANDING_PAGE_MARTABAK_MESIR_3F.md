# Plan Belajar & Coding Landing Page Martabak Mesir 3F

## Summary
Project ini adalah landing page UMKM **Martabak Mesir 3F** yang dibuat dari nol memakai React/Vite. Fokus halaman adalah membuat calon pembeli cepat memahami produk, melihat menu, percaya pada kualitas usaha, lalu order lewat WhatsApp.

UI terinspirasi dari `withjulienne.com`: minimal, putih bersih, headline editorial besar, CTA pill oranye, whitespace luas, dan grid kartu produk. Implementasi memakai CSS Modules agar styling tetap terstruktur dan mudah dipelajari.

## Stack
- React + Vite
- CSS Modules
- Lucide React untuk ikon ringan
- Git lokal untuk mencatat progress

## Struktur Belajar
1. Setup project React/Vite.
2. Pahami fungsi `package.json`, `index.html`, `src/main.jsx`, dan `src/App.jsx`.
3. Pisahkan data landing page di `src/data/landingData.js`.
4. Bangun UI utama di `src/App.jsx`.
5. Atur tampilan responsif di `src/App.module.css`.
6. Jalankan build untuk validasi.
7. Commit progress dengan Git.

## UI Direction
- Header minimal dengan logo teks **3F** dan nama brand.
- Hero editorial dengan headline besar dan subheadline abu-abu.
- CTA utama ke WhatsApp.
- Grid menu seperti card resep: ringan, rounded, foto/fallback visual di tengah, info menu di atas/bawah.
- Section tambahan: keunggulan, galeri, testimoni, lokasi, CTA akhir, footer.
- Light mode saja untuk versi awal.

## Responsive Rules
- Desktop: headline besar, layout lapang, grid 4-5 kolom.
- Tablet: grid 2-3 kolom, spacing lebih rapat.
- Mobile: navigasi disederhanakan, CTA menumpuk, grid 2 kolom, teks tidak terpotong.
- Tombol minimal tinggi 44px agar nyaman ditekan.
- Foto/fallback produk selalu punya ukuran stabil agar layout tidak lompat.

## Placeholder Data
Data berikut masih bisa diganti:
- Nomor WhatsApp
- Alamat
- Jam buka
- Link Google Maps
- Menu dan harga
- Foto produk asli
- Link Instagram/TikTok

## Git Workflow
Commit yang disarankan:
- `init react vite landing page`
- `add martabak mesir landing content`
- `polish responsive design`
- `add github deployment notes`

## Test Plan
- Jalankan dev server.
- Cek desktop, tablet, dan mobile.
- Cek semua CTA WhatsApp.
- Cek foto atau fallback visual tidak pecah.
- Jalankan production build.
- Cek `git status` sebelum commit.
