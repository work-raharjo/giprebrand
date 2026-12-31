# giprebrand

Situs rebrand `gip.co.id` untuk PT Galactic Indonesia Perkasa. Halaman lama gip.marine dialihkan ke halaman Starlink kapal, sedangkan gip.event dan gip.network dialihkan ke bagian layanan di beranda.

Dibangun dengan Next.js 15 (App Router). Seluruh halaman ter-render statis, tanpa database dan tanpa variabel lingkungan.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Deploy ke Vercel

Vercel mendeteksi Next.js secara otomatis. Impor repositori ini, biarkan seluruh pengaturan pada nilai bawaan, lalu deploy. Tidak ada environment variable yang perlu diisi.

## Struktur

```
app/
  (id)/              Halaman Indonesia: id/ (beranda), starlink-kapal/, tentang-kami/, legalitas/, kontak/
  (en)/              Halaman Inggris: page.js (beranda), en/starlink-maritime/, en/about/, en/legal/, en/contact/
  robots.js          Izin perayapan dan alamat sitemap
  sitemap.js         Sitemap kedua bahasa, lengkap dengan pasangan hreflang
  globals.css        Seluruh styling dan design token
components/
  Chrome.js          Header, footer, pengalih bahasa, helper WhatsApp
  LeadForm.js        Formulir dengan validasi, mengirim ke WhatsApp
  StickyChat.js      Tombol WhatsApp melayang
  RootShell.js       Kerangka <html> bersama, metadata global, dan data terstruktur
  BarHeader.js       Header gelap untuk beranda dan halaman Starlink kapal
  ContactSection.js  Blok kontak di beranda dan halaman Starlink kapal
  IndustryTabs.js    Tab industri di beranda
  MastScene.js       Animasi gulir pemasangan terminal di tiang kapal
  mastScene3d.js     Versi 3D adegan tersebut (three.js), dimuat menyusul setelah halaman tampil
  GenScene.js        Perbandingan dua generasi terminal, tabel dan pengatur gulir
  genScene3d.js      Adegan 3D untuk perbandingan tersebut
  terminals3d.js     Model 3D kedua terminal, dipakai bersama
  pages/             Isi halaman bersama: Home, Maritime, About, Legal, Contact
lib/
  content.js         Data tanpa bahasa: gambar, perusahaan, kantor, partner, klien
  home.en.js         Teks beranda Inggris
  home.id.js         Teks beranda Indonesia
  maritime.js        Teks halaman Starlink kapal, kedua bahasa
  strings.js         Teks Indonesia dan Inggris untuk halaman lain, serta judul dan deskripsi semua halaman
  i18n.js            Resolusi bahasa, pembentuk tautan, dan metadata per halaman
public/
  gip-mark.jpg       Logo GIP
  og/                Gambar pratinjau tautan, satu per bahasa
  partners/          Logo partner teknologi
  clients/           Logo klien
```

## Dua bahasa

Beranda Inggris berada di `/` dan beranda Indonesia di `/id`. Untuk halaman lain, bahasa Indonesia berada di akar (`/starlink-kapal`, `/kontak`) dan bahasa Inggris memakai awalan `/en` (`/en/starlink-maritime`, `/en/contact`). `/en` dialihkan ke `/`. Kedua versi dirender statis, bukan diterjemahkan di sisi klien, sehingga keduanya bisa diindeks mesin pencari.

Tombol pengalih berada di kanan header. Tombol itu menautkan ke halaman setara di bahasa lain, jadi pembaca tidak kehilangan posisinya.

Teks setiap bahasa harus berstruktur identik: `home.en.js` dengan `home.id.js`, serta objek `id` dan `en` di `maritime.js` dan `strings.js`. Selalu ubah keduanya.

Pemetaan rute berada di `strings.<bahasa>.routes`. Seluruh tautan internal memanggil `href(lang, key)` dari `lib/i18n.js`, bukan menulis path literal, supaya awalan dan slug tetap konsisten.

Halaman legalitas disetel `noindex` di kedua bahasa dan tidak dimasukkan ke sitemap sampai ditinjau penasihat hukum.

## SEO

Alamat resmi situs adalah `https://www.gip.co.id` (`SITE` di `lib/i18n.js`), karena Vercel mengalihkan domain tanpa www ke sana. Judul dan deskripsi tiap halaman berada di `meta` pada `lib/strings.js`. Canonical, hreflang, dan gambar pratinjau dibentuk otomatis oleh `pageMetadata`.

## Mengubah isi

Teks beranda berada di `lib/home.en.js` dan `lib/home.id.js`, teks Starlink kapal di `lib/maritime.js`, teks halaman lain di `lib/strings.js`. Logo partner, logo klien, alamat kantor, dan data gambar berada di `lib/content.js`.

Warna aksen adalah navy `#1c3f94`. Warna cyan pada logo tidak dipakai sebagai warna aksen.

## Yang harus diganti sebelum peluncuran

1. **Foto.** Seluruh gambar masih berasal dari Unsplash sebagai penampung sementara. Ganti dengan dokumentasi proyek asli, terutama pada blok portfolio dan studi kasus. Lihat `CREDITS.md`.
2. **Angka kredibilitas.** Nilai pada `stats` di `lib/strings.js` masih contoh, dan sekarang tampil tanpa disclaimer.
3. **Isi halaman legalitas.** Perlu ditinjau penasihat hukum sebelum dipublikasikan.

## Formulir

`LeadForm` melakukan validasi di sisi klien lalu membuka WhatsApp dengan ringkasan isian. Tidak ada data yang dikirim ke server. Jika nanti dibutuhkan penyimpanan lead, tambahkan Route Handler di `app/api/` dan panggil dari `submit()`.
