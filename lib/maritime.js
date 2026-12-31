// Isi halaman Starlink untuk kapal, per bahasa. Struktur kedua objek harus identik.
// Jangan menulis klaim "unlimited" di sini: penawarannya terbatas waktu dan jenis kapal.
// Angka terminal diambil dari halaman spesifikasi Starlink, Desember 2026.

const id = {
  serviceName: "Starlink untuk kapal",
  hero: {
    title: ["Starlink untuk kapal,", "dipasang dan dipantau satu tim"],
    sub: "GIP memasang internet Starlink di kapal Anda saat bersandar, mengatur jaringan di dalamnya, lalu memantaunya selama kapal berlayar.",
    ctaPrimary: "Minta penawaran",
    ctaSecondary: "Lihat yang Anda dapatkan",
  },
  included: {
    title: "Yang Anda dapatkan",
    sub: "Satu layanan yang mencakup perangkat, pemasangan, dan pemantauan.",
    items: [
      { title: "Survei kapal", desc: "Kami memeriksa posisi tiang, jalur kabel, dan sumber listrik sebelum mengirim penawaran tertulis." },
      { title: "Pemasangan", desc: "Terminal, router, dan kabel dipasang dan diuji saat kapal bersandar, lalu ditutup dengan berita acara." },
      { title: "Jaringan kapal", desc: "Wi-Fi di kapal diatur supaya trafik operasi dan pemakaian kru tidak saling mengganggu." },
      { title: "Pemantauan", desc: "Pusat operasi kami mengawasi koneksi 24/7 dan menindaklanjuti setiap gangguan." },
      { title: "Laporan", desc: "Pengelola kapal menerima laporan pemakaian setiap bulan." },
    ],
  },
  vessels: {
    title: "Untuk kapal kerja, kapal niaga, dan rig",
    body: [
      "Kapal lepas pantai, kargo, dan tanker butuh koneksi yang sama andalnya dengan kantor di darat: untuk laporan posisi, pemeliharaan, dan komunikasi kru dengan keluarga.",
      "Kantor kami di Batam, Jakarta, dan Bandung. Kirim jadwal sandar berikutnya, dan kami cocokkan waktu pemasangannya.",
    ],
    alt: "Kapal kargo di laut dilihat dari atas",
  },
  terminal: {
    title: "Terminal yang kami pasang",
    sub: "Starlink Performance (Gen 3), generasi terbaru yang dirancang untuk pemakaian bergerak dan cuaca berat.",
    rows: [
      ["Tahan air dan debu", "IP69K dengan kabel terpasang"],
      ["Suhu operasi", "−40 s.d. 60 °C"],
      ["Ketahanan angin", "280 km/jam atau lebih"],
      ["Daya rata-rata", "75–100 W"],
      ["Sumber listrik", "100–240 V AC atau 12–56 V DC"],
      ["Unduh puncak", "475 Mbps"],
    ],
    note: "Angka dari Starlink. Kecepatan nyata bergantung pada paket dan lokasi kapal.",
  },
  story: {
    title: "Sudah berjalan di Miclyn Enterprise",
    body: "GIP memasang Starlink di kapal OMS Group ini pada Desember 2025, saat bersandar di Batam, dan memantaunya sejak saat itu.",
    link: "Baca ceritanya",
  },
  faq: {
    title: "Yang sering ditanyakan",
    items: [
      { q: "Berapa biaya Starlink untuk kapal?", a: "Biayanya bergantung pada terminal, paket data, dan jaringan di dalam kapal. Setelah survei, Anda menerima penawaran tertulis dengan rincian setiap komponennya." },
      { q: "Apakah bisa dipakai di luar perairan Indonesia?", a: "Starlink melayani banyak rute internasional, tetapi ketersediaannya bergantung pada paket dan negara yang dilewati. Kirim rute kapal Anda, dan kami periksa sebelum memberi penawaran." },
      { q: "Di mana terminal dipasang?", a: "Di titik tertinggi yang pandangannya ke langit tidak terhalang, umumnya di puncak tiang kapal." },
      { q: "Apa yang perlu disiapkan untuk penawaran?", a: "Nama dan jenis kapal, nomor IMO jika ada, rute, jumlah orang di kapal, serta jadwal dan pelabuhan sandar berikutnya." },
    ],
  },
  contact: {
    title: "Ceritakan kapal Anda",
    sub: "Tulis singkat saja. Kami balas dengan pertanyaan lanjutan atau jadwal survei.",
    greeting: "Halo GIP, saya ingin menanyakan Starlink untuk kapal.",
    fields: [
      { label: "Nama dan jenis kapal", placeholder: "MV Contoh, kapal kargo" },
      { label: "Rute atau wilayah operasi", placeholder: "Batam ke Balikpapan" },
      { label: "Jumlah orang di kapal", placeholder: "24" },
    ],
  },
};

const en = {
  serviceName: "Starlink for ships",
  hero: {
    title: ["Starlink for ships,", "installed and watched by one team"],
    sub: "GIP fits Starlink internet on your vessel while she is in port, sets up the network on board, and monitors it while she sails.",
    ctaPrimary: "Request a quotation",
    ctaSecondary: "See what you get",
  },
  included: {
    title: "What you get",
    sub: "One service that covers the equipment, the installation, and the monitoring.",
    items: [
      { title: "Vessel survey", desc: "We check the mast position, cable route, and power supply before sending a written quotation." },
      { title: "Installation", desc: "Terminal, router, and cabling are fitted and tested in port, then closed with a signed handover document." },
      { title: "Network on board", desc: "Wi-Fi is set up so that ship operations and crew use do not get in each other’s way." },
      { title: "Monitoring", desc: "Our operations centre watches the connection 24/7 and follows up every disruption." },
      { title: "Reporting", desc: "The vessel manager receives a usage report every month." },
    ],
  },
  vessels: {
    title: "For work vessels, commercial vessels, and rigs",
    body: [
      "Offshore vessels, cargo ships, and tankers need a connection as dependable as the office ashore: for position reports, maintenance, and crew calls home.",
      "Our offices are in Batam, Jakarta, and Bandung. Send us the next port call and we’ll plan the installation around it.",
    ],
    alt: "Cargo ship at sea seen from above",
  },
  terminal: {
    title: "The terminal we install",
    sub: "Starlink Performance (Gen 3), the latest generation, designed for use in motion and in harsh weather.",
    rows: [
      ["Water and dust rating", "IP69K with cables connected"],
      ["Operating temperature", "−40 to 60 °C"],
      ["Wind survival", "280 km/h or more"],
      ["Average power", "75–100 W"],
      ["Power supply", "100–240 V AC or 12–56 V DC"],
      ["Peak download", "475 Mbps"],
    ],
    note: "Figures published by Starlink. Actual speed depends on the plan and the ship’s location.",
  },
  story: {
    title: "Already running on Miclyn Enterprise",
    body: "GIP installed Starlink on this OMS Group vessel in December 2025, while she was alongside in Batam, and has monitored it since.",
    link: "Read the story",
  },
  faq: {
    title: "Common questions",
    items: [
      { q: "How much does Starlink for a ship cost?", a: "It depends on the terminal, the data plan, and the network on board. After the survey you receive a written quotation that lists each component." },
      { q: "Does it work outside Indonesian waters?", a: "Starlink serves many international routes, but availability depends on the plan and the countries along the way. Send us your route and we’ll check it before quoting." },
      { q: "Where is the terminal mounted?", a: "At the highest point with a clear view of the sky, usually the top of the ship’s mast." },
      { q: "What do you need for a quotation?", a: "The vessel’s name and type, IMO number if she has one, route, number of people on board, and the date and port of the next call." },
    ],
  },
  contact: {
    title: "Tell us about your vessel",
    sub: "Keep it brief. We’ll reply with follow-up questions or a survey date.",
    greeting: "Hello GIP, I would like to ask about Starlink for a ship.",
    fields: [
      { label: "Vessel name and type", placeholder: "MV Example, cargo ship" },
      { label: "Route or operating area", placeholder: "Batam to Balikpapan" },
      { label: "People on board", placeholder: "24" },
    ],
  },
};

export function maritimeFor(lang) {
  return lang === "id" ? id : en;
}
