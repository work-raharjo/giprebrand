// Isi beranda berbahasa Indonesia, alamatnya /id. Pasangannya lib/home.en.js.

export const home = {
  nav: [
    { label: "Layanan", href: "#industries" },
    { label: "Cerita klien", href: "#story" },
    { label: "Cara kerja", href: "#how" },
  ],

  hero: {
    title: ["Di laut, di kantor, di panggung.", "Selalu tersambung."],
    sub: "GIP memasang, menjalankan, dan merawat jaringan di tempat yang tidak memberi kesempatan kedua. Satu tim lapangan, dari survei pertama sampai laporan bulanan.",
    ctaPrimary: "Ceritakan kebutuhan Anda",
    ctaSecondary: "Baca cerita Miclyn Enterprise",
    imageAlt: "Terminal Starlink Performance di atas dudukan miring",
    caption: "Starlink Performance Kit terbaru kami",
  },

  kit: {
    title: "Yang berubah di perangkat terbaru",
    before: "Flat High Performance",
    beforeNote: "Performance (Gen 2)",
    after: "Performance (Gen 3)",
    afterNote: "Generasi terbaru",
    alt: "Dua terminal Starlink berdampingan: Flat High Performance di dudukan gelap, dan Performance (Gen 3) yang lebih baru dan lebih ramping di dudukan perak",
    specs: [
      { label: "Tahan cuaca", before: "IP56", after: "IP69K" },
      { label: "Suhu", before: "−30 s.d. 50 °C", after: "−40 s.d. 60 °C" },
      { label: "Daya rata-rata", before: "110–150 W", after: "75–100 W" },
      { label: "Unduh puncak", before: "450 Mbps", after: "475 Mbps" },
      { label: "Berat", before: "5,9 kg", after: "5,2 kg" },
    ],
    note: "Angka terminal dari Starlink. Suhu adalah rentang operasi. IP69K berlaku saat kabel terpasang. Kecepatan nyata bergantung pada paket dan lokasi.",
  },

  mast: {
    title: "Cara kapal tersambung ke internet",
    alt: "Ilustrasi kapal di laut dengan terminal satelit di puncak tiang, tersambung ke satelit di atasnya",
    steps: [
      { title: "Dipasang di puncak tiang", desc: "Terminal kami pasang di tiang kapal, di atas bangunan yang bisa menghalangi pandangannya ke langit." },
      { title: "Tersambung ke satelit", desc: "Setelah menyala, terminal tersambung ke satelit di atasnya dan terus mengikutinya selama kapal bergerak." },
      { title: "Internet dari anjungan sampai kabin", desc: "Koneksi turun lewat tiang ke jaringan di kapal, untuk operasi dan untuk kru." },
    ],
  },

  clientsLabel: "Dipercaya tim di laut dan di darat",

  industries: {
    title: "Di mana tim Anda bekerja?",
    sub: "Pilih lokasi untuk melihat kebutuhan umumnya dan apa saja yang kami tangani.",
    items: [
      {
        name: "Kapal dan lepas pantai",
        image: "marine",
        alt: "Kapal kargo di laut dilihat dari atas",
        title: "Kapal yang tetap tersambung di laut lepas",
        body: "Anjungan, kantor di darat, dan kru memakai satu koneksi. Kami memasangnya saat kapal bersandar dan memantaunya selama kapal berlayar.",
        points: ["Starlink maritim, dipasang di pelabuhan", "Pengaturan trafik untuk operasi dan kru", "Laporan bulanan untuk pengelola kapal"],
        link: "Lihat layanan Starlink untuk kapal",
        route: "maritime",
      },
      {
        name: "Lokasi terpencil",
        src: "/home/remote-site.jpg",
        alt: "Terminal satelit terpasang di atap",
        title: "Lokasi kerja yang belum terjangkau kabel",
        body: "Tambang, lokasi proyek, dan pulau terpencil tetap harus mengirim data dan berkoordinasi setiap hari, meski tidak ada jaringan kabel di sekitarnya.",
        points: ["Koneksi satelit untuk lokasi dan mes pekerja", "Survei dan pemasangan oleh tim GIP", "Pemantauan jarak jauh setelah serah terima"],
        link: "Bicarakan lokasi Anda",
      },
      {
        name: "Kantor multi cabang",
        image: "connect",
        alt: "Rak server dengan lampu indikator hijau",
        title: "Setiap cabang dengan standar yang sama",
        body: "Jaringan setiap kantor mengikuti topologi yang sama, sehingga gangguan lebih mudah dilacak dan cabang baru lebih cepat dibuka.",
        points: ["Wi-Fi terkelola dan pemisahan trafik", "Pemantauan 24/7 dengan peringatan dini", "SLA tertulis dan dokumentasi topologi"],
        link: "Bicarakan kantor Anda",
      },
      {
        name: "Event dan venue",
        image: "crowd",
        alt: "Penonton berkumpul di ruang pertunjukan yang gelap",
        title: "Acara yang tidak bisa diulang besok",
        body: "Registrasi, pembayaran, dan siaran langsung berjalan bersamaan. Tim kami menyiapkan semuanya, berjaga selama acara, lalu membongkarnya kembali.",
        points: ["Wi-Fi event dan koneksi cadangan", "LED, tata suara, dan tata cahaya", "Teknisi di lokasi sepanjang acara"],
        link: "Bicarakan acara Anda",
      },
    ],
  },

  story: {
    title: "Perusahaan pemasang kabel bawah laut pun butuh internet di laut",
    body: [
      "OMS Group membangun jalur internet dunia di dasar laut. Kru Miclyn Enterprise tetap harus bisa online selama kapalnya berlayar.",
      "GIP memasang koneksinya pada Desember 2025, lalu memantau dan melaporkannya sejak saat itu.",
    ],
    facts: [
      { title: "Dipasang di pelabuhan", desc: "Terminal, router, dan kabel dipasang saat kapal bersandar di Batam." },
      { title: "Dipantau 24/7", desc: "Pusat operasi kami mengikuti koneksinya dan menyelidiki setiap gangguan." },
      { title: "Dilaporkan tiap bulan", desc: "Pengelola kapal menerima catatan tertulis tentang kinerja layanan." },
    ],
  },

  how: {
    title: "Satu tim yang bertanggung jawab",
    sub: "Anda tidak perlu mengoordinasikan teknisi pemasangan, penyedia kapasitas, dan tim pemantauan secara terpisah. Semuanya lewat GIP.",
    steps: [
      { title: "Survei", desc: "Kami mendatangi lokasi, memeriksa kondisinya, lalu mengirim penawaran tertulis." },
      { title: "Pasang", desc: "Tim lapangan kami memasang, menguji, dan menutup pekerjaan dengan berita acara yang ditandatangani." },
      { title: "Pantau", desc: "Pusat operasi kami mengawasi koneksi 24/7 dan menindaklanjuti setiap gangguan." },
      { title: "Lapor", desc: "Anda menerima laporan pemakaian dan penjelasan tertulis atas setiap gangguan." },
    ],
  },

  contact: {
    title: "Mulai dari satu lokasi",
    sub: "Satu kapal, satu kantor, atau satu acara sudah cukup untuk memulai. Tulis singkat saja, detail teknisnya kita bahas lewat telepon.",
    hurry: "Butuh cepat?",
    chat: "Chat lewat WhatsApp",
    note: "Membuka WhatsApp berisi ringkasan Anda",
    cta: "Kirim permintaan",
    greeting: "Halo GIP, saya ingin membicarakan kebutuhan kami.",
    fields: [
      { label: "Lokasi atau nama kapal", placeholder: "MV Contoh" },
      { label: "Kebutuhan Anda", placeholder: "Internet untuk 24 kru" },
    ],
  },
};
