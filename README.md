# JATENG INSIGHT

Website editorial statis tentang sejarah, budaya, kuliner, wisata, seni, dan daerah di Jawa Tengah.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run build
npm run lint
npm run format
npm run format:check
```

## Struktur kode

- `src/pages/`: komponen halaman dan route.
- `src/components/`: komponen ant halaman yang dapat digunakan kembali.
- `src/layouts/`: kerangka halaman publik.
- `src/data/`: data artikel, kategori, daerah, dan fakta.
- `src/index.css`: token warna, komponen, dan aturan responsif.
- `public/images/`: gambar lokal yang diakses melalui path `/images/...`.

Untuk mengubah atau menambah data konten, lihat [panduan data](./src/data/README.md).

## Format kode

Jalankan `npm run format` setelah mengubah kode. Gunakan `npm run format:check` untuk memeriksa format tanpa mengubah file.
