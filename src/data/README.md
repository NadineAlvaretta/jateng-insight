# Panduan Data JATENG INSIGHT

Data konten website disimpan di folder ini sebagai array JavaScript. Setiap entri ditulis sebagai object agar field dapat diedit tanpa mengubah urutan parameter fungsi.

## Artikel — `articles.js`

Tambahkan object baru di dalam `articles`, dengan field:

- `id`: angka unik.
- `slug`: alamat artikel yang unik, huruf kecil dan dipisahkan tanda hubung.
- `title`, `excerpt`: judul dan ringkasan.
- `category`: harus sama persis dengan nama kategori di `categories.js`.
- `region`: harus sama persis dengan nama daerah di `regions.js`.
- `tags`: array kata kunci.
- `author`, `publishedAt` (`YYYY-MM-DD`), `readingTime`.
- `featuredImage`: URL gambar.
- `featured`: opsional, tampilkan di pilihan redaksi jika `true`.

`createArticle()` menyediakan isi bawaan yang menggunakan judul, ringkasan, kategori, dan daerah agar sesuai untuk berbagai topik. Untuk mengganti isi suatu artikel, tambahkan `content` berupa array blok. Referensi bersifat khusus per artikel; tambahkan `references` hanya jika sumber artikelnya sudah tersedia:

```js
content: [
  { type: 'heading', text: 'Judul bagian' },
  { type: 'paragraph', text: 'Isi paragraf.' },
  { type: 'quote', text: 'Kutipan.' },
  { type: 'image', src: 'URL gambar', caption: 'Keterangan gambar.' },
],
references: [
  { title: 'Nama sumber', url: 'https://contoh.id' },
],
imageCaption: 'Keterangan gambar utama',
```

Jenis blok yang digunakan halaman artikel: `heading`, `paragraph`, `quote`, dan `image`.

## Kategori — `categories.js`

Setiap kategori memiliki `id`, `name`, `slug`, `description`, dan `coverImage`. Nama kategori dipakai artikel, sedangkan slug dipakai URL.

## Daerah — `regions.js`

Setiap daerah memiliki `id`, `name`, `slug`, `type`, `description`, `image`, `geographicInfo`, `history`, `tourism`, `culinary`, dan `culture`. `type` berisi `Kabupaten` atau `Kota`. Pastikan nama dan slug tidak duplikat; relasi artikel menggunakan `name`.

## Fakta — `funFacts.js`

Setiap fakta memiliki `id`, `title`, `description`, `category`, dan `source`. Isi `source` dengan sumber yang dapat diperiksa.
