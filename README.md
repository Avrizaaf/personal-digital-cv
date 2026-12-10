# Personal Digital CV — Avriza Aziz Faturrohman

Website CV pribadi untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** (Personal Digital CV — *Build Your Own Digital Identity*), dibuat dengan metode **Vibe Coding** (AI-assisted development).

🔗 **Live:** https://NAMA-PROJECT.vercel.app  <!-- ISI setelah deploy -->
📁 **Repository:** https://github.com/USERNAME/personal-digital-cv  <!-- ISI -->

## Deskripsi

Tema visual website ini **gelap dan kalem**, seperti ruang kontrol di malam hari: latar arang gelap dengan aksen teal lembut dan warna pasir. Proyek utama yang ditampilkan adalah tugas akhir dari magang di PT PLN (Persero) UP2B Jateng & DIY, yaitu dashboard Grafana untuk pemantauan status dan beban skema kelistrikan.

Bagian yang tersedia:

| Bagian | Isi |
|---|---|
| Profile | Nama, foto, deskripsi singkat |
| About Me | Minat & hobi, karakter, fokus, tujuan karier |
| Education | Riwayat pendidikan (timeline) |
| Skills | Teknis, tools, nonteknis, dan bahasa (tab) |
| Experience | Magang PT PLN (Persero) UP2B Jateng & DIY, POLINES TV |
| Projects | Tugas akhir (dashboard Grafana PLN) + 6 praktikum kampus |
| Certificates | Cisco Networking Academy, TOEIC 575 |
| Contact | Email, LinkedIn, GitHub, tombol salin email |

## Fitur interaktif

- Tombol unduh CV versi ATS (PDF)
- Latar hero berupa titik-titik jaringan yang bergerak pelan (Canvas API), berhenti saat tidak terlihat
- Kartu praktikum dengan detail yang bisa dibuka-tutup
- Ilustrasi dashboard proyek dibuat dengan SVG
- Efek mengetik (typing effect) pada bidang minat di hero
- Menu navigasi responsif (hamburger di smartphone) dan penanda section aktif
- Progress bar posisi scroll
- Animasi muncul saat scroll (IntersectionObserver)
- Tab kategori skill (bisa pakai tombol panah keyboard)
- Tombol salin email ke clipboard
- Menghormati pengaturan *reduced motion* untuk aksesibilitas

## Teknologi

- **HTML5** — struktur halaman semantik, meta SEO & Open Graph
- **CSS3** — custom properties, Grid, Flexbox, animasi, media query
- **JavaScript (ES6+)** — interaksi tanpa library/framework
- **Google Fonts** — Archivo, IBM Plex Sans, IBM Plex Mono
- **AI Coding Agent:** Claude (Anthropic) <!-- ganti kalau kamu pakai tools lain, mis. Cursor / Antigravity -->
- **Hosting:** Vercel · **Version control:** GitHub

## Struktur folder

```
personal-digital-cv/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── foto.svg      (placeholder — ganti dengan foto asli)
│   ├── CV-ATS-Avriza-Aziz-Faturrohman.pdf
│   └── favicon.svg
└── README.md
```

## Menjalankan secara lokal

Cukup buka `index.html` di browser, atau jalankan server lokal:

```bash
npx serve .
# atau
python -m http.server 8000
```

## Cara mengedit isi

- Teks profil, pendidikan, pengalaman, sertifikat, dan kontak ada di `index.html`.
- Daftar **skill** dan **praktikum** ada di bagian `DATA` paling atas `js/main.js`.
- Bagian yang diberi kotak garis putus-putus oranye (class `isi`) dan teks `[isi]` masih harus diisi. Hapus class `isi` setelah diisi.
- Ganti foto: simpan foto sebagai `assets/foto.jpg`, lalu ubah `src="assets/foto.svg"` di `index.html`.

## Deploy

1. Push ke GitHub (repository **Public**):
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-digital-cv.git
   git push -u origin main
   ```
2. Buka vercel.com → **Add New → Project** → pilih repository → Framework Preset: **Other** → **Deploy**.
3. Setiap `git push` berikutnya akan otomatis di-deploy ulang oleh Vercel.

---
© Avriza Aziz Faturrohman · Politeknik Negeri Semarang
