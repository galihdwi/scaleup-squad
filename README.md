# Scaleup Squad — Node.js Website

Landing page ini dibuat ulang dari referensi PDF yang diberikan. Proyek memakai **Node.js bawaan tanpa dependency npm** dan melakukan render HTML sederhana di server.

## Menjalankan

Persyaratan: Node.js 18 atau lebih baru.

```bash
npm start
```

Buka:

```text
http://localhost:3000
```

Untuk mode development dengan auto-reload (Node.js 18.11+):

```bash
npm run dev
```

Port dapat diubah:

```bash
PORT=8080 npm start
```

Tahun copyright default mengikuti referensi PDF (`2024`) dan dapat diubah saat menjalankan server:

```bash
COPYRIGHT_YEAR=2026 npm start
```

## Struktur

- `server.js` — HTTP server Node.js dan SSR tahun copyright.
- `views/index.html` — struktur halaman.
- `public/styles.css` — desain responsif desktop/mobile.
- `public/app.js` — menu mobile, dropdown, dan slider testimonial.
- `public/assets/` — aset gambar yang diekstrak dari PDF referensi.

## Font

Halaman memakai Google Fonts **Inter** dan **DM Serif Text**. Saat offline, browser akan memakai font fallback.
