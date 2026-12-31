# giprebrand

Situs rebrand `gip.co.id` untuk PT Galactic Indonesia Perkasa. Beranda memuat seluruh layanan. Halaman terpisah gip.event, gip.network, dan gip.marine sudah dihapus, dan alamat lamanya dialihkan ke bagian Industries di beranda.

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
  page.js            Beranda, hanya bahasa Inggris
  tentang-kami/      Halaman perusahaan
  legalitas/         Identitas badan hukum dan posisi kepatuhan
  kontak/            Jalur kontak
  en/                Seluruh halaman versi bahasa Inggris
    about/, legal/, contact/
  layout.js          Metadata global dan schema Organization
  sitemap.js         Sitemap kedua bahasa, lengkap dengan anotasi alternates
  globals.css        Seluruh styling dan design token
components/
  Chrome.js          Header, footer, pengalih bahasa, helper WhatsApp
  LeadForm.js        Formulir dengan validasi, mengirim ke WhatsApp
  StickyChat.js      Tombol WhatsApp melayang
  HtmlLang.js        Menyetel atribut lang pada <html> di sisi klien
  IndustryTabs.js    Tab industri di beranda
  MastScene.js       Animasi gulir pemasangan terminal di tiang kapal
  mastScene3d.js     Versi 3D adegan tersebut (three.js), dimuat menyusul setelah halaman tampil
  GenScene.js        Perbandingan dua generasi terminal, tabel dan pengatur gulir
  genScene3d.js      Adegan 3D untuk perbandingan tersebut
  terminals3d.js     Model 3D kedua terminal, dipakai bersama
  pages/             Isi halaman bersama: Home, About, Legal, Contact
lib/
  content.js         Data tanpa bahasa: gambar, perusahaan, kantor, partner, klien
  home.js            Teks beranda (Inggris)
  strings.js         Teks Indonesia dan Inggris untuk halaman lain
  i18n.js            Resolusi bahasa, pembentuk tautan, dan metadata per halaman
public/
  gip-mark.jpg       Logo GIP
  partners/          Logo partner teknologi
  clients/           Logo klien
```

## Dua bahasa

Beranda (`/`) hanya tersedia dalam bahasa Inggris, dan `/en` dialihkan ke sana. Untuk halaman lain, bahasa Indonesia berada di akar (`/tentang-kami`, `/kontak`) dan bahasa Inggris memakai awalan `/en` dengan slug yang disesuaikan (`/en/about`, `/en/contact`). Kedua versi dirender statis, bukan diterjemahkan di sisi klien, sehingga keduanya bisa diindeks mesin pencari.

Tombol pengalih berada di kanan header dalam bentuk pil dua segmen. Tombol itu menautkan ke halaman setara di bahasa lain, bukan ke beranda, jadi pembaca tidak kehilangan posisinya.

Menambah atau mengubah teks dilakukan di `lib/strings.js`. Berkas itu berisi dua objek dengan struktur identik, `id` dan `en`. Menambah kunci hanya di salah satu bahasa akan membuat teks hilang di bahasa yang lain, jadi selalu ubah keduanya.

Pemetaan rute berada di `strings.<bahasa>.routes`. Seluruh tautan internal memanggil `href(lang, key)` dari `lib/i18n.js`, bukan menulis path literal, supaya awalan dan slug tetap konsisten.

Halaman legalitas disetel `noindex` di kedua bahasa dan tidak dimasukkan ke sitemap sampai ditinjau penasihat hukum.

## Mengubah isi

Teks beranda berada di `lib/home.js`, teks halaman lain di `lib/strings.js`. Logo partner, logo klien, alamat kantor, dan data gambar berada di `lib/content.js`.

Warna aksen adalah navy `#1c3f94`. Warna cyan pada logo tidak dipakai sebagai warna aksen.

## Yang harus diganti sebelum peluncuran

1. **Foto.** Seluruh gambar masih berasal dari Unsplash sebagai penampung sementara. Ganti dengan dokumentasi proyek asli, terutama pada blok portfolio dan studi kasus. Lihat `CREDITS.md`.
2. **Angka kredibilitas.** Nilai pada `stats` di `lib/strings.js` masih contoh, dan sekarang tampil tanpa disclaimer.
3. **Isi halaman legalitas.** Perlu ditinjau penasihat hukum sebelum dipublikasikan.

## Formulir

`LeadForm` melakukan validasi di sisi klien lalu membuka WhatsApp dengan ringkasan isian. Tidak ada data yang dikirim ke server. Jika nanti dibutuhkan penyimpanan lead, tambahkan Route Handler di `app/api/` dan panggil dari `submit()`.
