// Seluruh teks situs, per bahasa.
// Struktur kedua objek harus identik. Menambah kunci di salah satu bahasa
// tanpa pasangannya akan membuat teks hilang di bahasa yang lain.

export const strings = {
  id: {
    code: "id",
    htmlLang: "id",
    ogLocale: "id_ID",
    label: "Bahasa Indonesia",
    shortLabel: "ID",
    switchTo: "Baca dalam bahasa Inggris",

    routes: {
      home: "/id",
      maritime: "/starlink-kapal",
      about: "/tentang-kami",
      legal: "/legalitas",
      contact: "/kontak",
    },

    nav: {
      mainLabel: "Navigasi utama",
      about: "Tentang",
      contact: "Hubungi kami",
      enter: "Masuk",
    },

    imagesAlt: {
      connect: "Rak server dengan indikator hijau menyala",
      connectAlt: "Kabel ethernet terpasang pada perangkat jaringan",
      marine: "Pandangan udara kapal kontainer di tengah laut",
      crowd: "Kerumunan penonton di ruang pertunjukan gelap",
    },

    // TODO ganti dengan data operasional aktual sebelum peluncuran.
    stats: [
      { label: "Event ditangani", value: "120+" },
      { label: "Uptime rata rata", value: "99,8%" },
      { label: "Kota dijangkau", value: "18" },
      { label: "Respons awal", value: "< 1 jam" },
    ],

    home: {
      clientsLabel: "Klien",
    },

    form: {
      required: "Wajib diisi",
      contactLabel: "Nama dan nomor yang bisa dihubungi",
      contactPlaceholder: "Budi, 0812 3456 7890",
      contactKey: "Kontak",
      sendWa: "Kirim lewat WhatsApp",
      sendRequest: "Kirim permintaan",
      sent: "Ringkasan permintaan sudah disiapkan di WhatsApp. Kalau jendelanya tidak terbuka, izinkan popup lalu coba lagi.",
      greeting: (subject) => `Halo GIP, saya ingin menanyakan ${subject}.`,
      generalGreeting: "Halo GIP, saya ingin berkonsultasi.",
    },

    footer: {
      blurb: "Pasang, jalankan, dan jaga infrastruktur teknis di lapangan.",
      services: "Layanan",
      serviceList: ["Kapal dan lepas pantai", "Lokasi terpencil", "Kantor multi cabang", "Event dan venue"],
      company: "Perusahaan",
      contact: "Kontak",
      offices: "Kantor",
      about: "Tentang kami",
      legal: "Legalitas",
      contactLink: "Kontak",
      rights: "Seluruh hak dilindungi.",
    },

    sticky: { label: "Hubungi kami", aria: "Hubungi kami lewat WhatsApp" },

    about: {
      eyebrow: "Tentang kami",
      title: "Satu kompetensi, tiga medan yang berbeda",
      p1: "PT Galactic Indonesia Perkasa bekerja di seluruh Indonesia dengan kantor di Jakarta, Batam, dan Bandung. Kami memulai dari layanan jaringan terkelola, lalu berkembang ke produksi teknis event dan konektivitas maritim karena pelanggan kami membutuhkan hal yang sama di tiga situasi yang berbeda.",
      p2: "Model bisnis kami berbasis paket bandwidth dan layanan terkelola. Perangkat di lokasi kami miliki dan rawat sendiri, sementara kapasitas upstream disediakan mitra pemegang lisensi telekomunikasi. Struktur ini membuat tanggung jawab operasional jelas dan waktu penanganan insiden lebih pendek.",
      workEyebrow: "Cara kami bekerja",
      workTitle: "Lingkup dikunci sebelum pekerjaan dimulai",
      workBody: "Setiap pekerjaan diawali site survey dan diakhiri berita acara. Kriteria penerimaan ditulis di muka, sehingga tidak ada perdebatan mengenai apa yang dianggap selesai. Untuk layanan berlangganan, target ketersediaan dan waktu pemulihan tercantum di SLA.",
    },

    legal: {
      eyebrow: "Legalitas dan kepatuhan",
      title: "Dokumen yang biasa diminta procurement",
      lede: "Halaman ini merangkum identitas badan hukum dan posisi kepatuhan kami. Salinan dokumen lengkap tersedia atas permintaan untuk keperluan vendor registration.",
      rows: {
        entity: "Nama badan hukum",
        address: "Alamat terdaftar",
        npwp: "NPWP",
        kbli: "KBLI",
        pic: "Penanggung jawab",
      },
      licenseTitle: "Posisi terhadap lisensi telekomunikasi",
      licenseBody: "GIP beroperasi sebagai penyedia layanan terkelola dan penjual kembali jasa telekomunikasi. Kapasitas upstream disediakan mitra pemegang lisensi penyelenggaraan telekomunikasi, dan kewajiban yang melekat pada lisensi tersebut berada pada pemegang lisensi. GIP bertanggung jawab atas perangkat di lokasi pelanggan, konfigurasi, pemantauan, dan dukungan operasional.",
      note: "Isi halaman ini perlu ditinjau penasihat hukum perusahaan sebelum dipublikasikan.",
    },

    contact: {
      eyebrow: "Kontak",
      title: "Mari bicara",
      lede: "Untuk kebutuhan yang mendesak, WhatsApp adalah jalur tercepat. Untuk pengadaan formal, kirimkan kerangka kebutuhan lewat surel dan kami balas dengan penawaran tertulis.",
      waTitle: "WhatsApp",
      waBody: "Respons di bawah satu jam pada jam kerja.",
      waCta: "Buka WhatsApp",
      mailTitle: "Surel dan telepon",
      officesTitle: "Kantor",
    },

    // Judul sudah lengkap dengan nama GIP, tidak ditambah apa pun oleh layout.
    meta: {
      home: { title: "Starlink Kapal, Jaringan Kantor, dan Event | GIP", description: "GIP memasang dan memantau Starlink untuk kapal, internet lokasi terpencil, jaringan kantor multi cabang, dan jaringan event di seluruh Indonesia." },
      maritime: { title: "Starlink untuk Kapal: Pemasangan dan Pemantauan | GIP", description: "Internet Starlink untuk kapal kerja, kapal niaga, dan rig di Indonesia. Survei, pemasangan di pelabuhan, jaringan kapal, pemantauan 24/7, dan laporan bulanan." },
      about: { title: "Tentang PT Galactic Indonesia Perkasa | GIP", description: "PT Galactic Indonesia Perkasa membangun dan mengoperasikan jaringan untuk kapal, perusahaan, dan event, dengan kantor di Jakarta, Batam, dan Bandung." },
      legal: { title: "Legalitas PT Galactic Indonesia Perkasa | GIP", description: "Identitas badan hukum, klasifikasi usaha, dan posisi kepatuhan PT Galactic Indonesia Perkasa." },
      contact: { title: "Kontak GIP: Jakarta, Batam, dan Bandung", description: "Hubungi GIP lewat WhatsApp, surel, atau telepon untuk Starlink kapal, jaringan kantor, dan kebutuhan event. Kantor di Jakarta, Batam, dan Bandung." },
    },
  },

  en: {
    code: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    label: "English",
    shortLabel: "EN",
    switchTo: "Read in Indonesian",

    routes: {
      // Beranda Inggris berada di akar situs. /en dialihkan ke sini.
      home: "/",
      maritime: "/en/starlink-maritime",
      about: "/en/about",
      legal: "/en/legal",
      contact: "/en/contact",
    },

    nav: {
      mainLabel: "Main navigation",
      about: "About",
      contact: "Contact us",
      enter: "Explore",
    },

    imagesAlt: {
      connect: "Server rack with green status indicators lit",
      connectAlt: "Ethernet cables patched into a network device",
      marine: "Aerial view of a container ship at sea",
      crowd: "Audience gathered in a darkened performance space",
    },

    // TODO replace with actual operational figures before launch.
    stats: [
      { label: "Events delivered", value: "120+" },
      { label: "Average uptime", value: "99.8%" },
      { label: "Cities covered", value: "18" },
      { label: "First response", value: "< 1 hour" },
    ],

    home: {
      clientsLabel: "Clients",
    },

    form: {
      required: "Required",
      contactLabel: "Name and contact number",
      contactPlaceholder: "John, +62 812 3456 7890",
      contactKey: "Contact",
      sendWa: "Send via WhatsApp",
      sendRequest: "Send request",
      sent: "Your request summary is ready in WhatsApp. If the window did not open, allow pop-ups and try again.",
      greeting: (subject) => `Hello GIP, I would like to enquire about ${subject}.`,
      generalGreeting: "Hello GIP, I would like to discuss a requirement.",
    },

    footer: {
      blurb: "Installing, running, and maintaining technical infrastructure in the field.",
      services: "Services",
      serviceList: ["Ships and offshore", "Remote sites", "Multi-branch offices", "Events and venues"],
      company: "Company",
      contact: "Contact",
      offices: "Offices",
      about: "About us",
      legal: "Legal",
      contactLink: "Contact",
      rights: "All rights reserved.",
    },

    sticky: { label: "Contact us", aria: "Contact us on WhatsApp" },

    about: {
      eyebrow: "About us",
      title: "One competence, three different environments",
      p1: "PT Galactic Indonesia Perkasa operates across Indonesia with offices in Jakarta, Batam, and Bandung. We began with managed network services and expanded into event technical production and maritime connectivity because our customers needed the same thing in three different situations.",
      p2: "Our model is based on bandwidth packages and managed services. We own and maintain the equipment on site, while upstream capacity is supplied by licensed telecommunications partners. This structure keeps operational responsibility clear and shortens incident handling time.",
      workEyebrow: "How we work",
      workTitle: "Scope is locked before work begins",
      workBody: "Every engagement opens with a site survey and closes with a handover record. Acceptance criteria are written up front, so there is no argument about what counts as finished. For subscription services, availability targets and time to restore are stated in the SLA.",
    },

    legal: {
      eyebrow: "Legal and compliance",
      title: "The documents procurement usually asks for",
      lede: "This page summarises our corporate identity and compliance position. Full copies of the underlying documents are available on request for vendor registration.",
      rows: {
        entity: "Legal entity",
        address: "Registered address",
        npwp: "Tax ID (NPWP)",
        kbli: "Business classification (KBLI)",
        pic: "Responsible officer",
      },
      licenseTitle: "Position on telecommunications licensing",
      licenseBody: "GIP operates as a managed service provider and reseller of telecommunications services. Upstream capacity is supplied by partners holding telecommunications operating licences, and the obligations attached to those licences rest with the licence holder. GIP is responsible for customer-premises equipment, configuration, monitoring, and operational support.",
      note: "This page should be reviewed by corporate counsel before publication.",
    },

    contact: {
      eyebrow: "Contact",
      title: "Let us talk",
      lede: "For urgent requirements, WhatsApp is the fastest route. For formal procurement, send an outline by email and we will respond with a written quotation.",
      waTitle: "WhatsApp",
      waBody: "Response within one hour during working hours.",
      waCta: "Open WhatsApp",
      mailTitle: "Email and phone",
      officesTitle: "Offices",
    },

    meta: {
      home: { title: "Starlink Maritime & Managed Networks in Indonesia | GIP", description: "GIP installs and monitors Starlink for ships, internet for remote sites, multi-branch office networks, and event networks across Indonesia." },
      maritime: { title: "Starlink for Ships in Indonesia: Installation & Support | GIP", description: "Starlink internet for work vessels, commercial vessels, and rigs in Indonesia. Survey, installation in port, network on board, 24/7 monitoring, monthly reports." },
      about: { title: "About PT Galactic Indonesia Perkasa | GIP", description: "PT Galactic Indonesia Perkasa builds and operates networks for ships, companies, and events, with offices in Jakarta, Batam, and Bandung." },
      legal: { title: "Legal: PT Galactic Indonesia Perkasa | GIP", description: "Corporate identity, business classification, and compliance position of PT Galactic Indonesia Perkasa." },
      contact: { title: "Contact GIP: Jakarta, Batam, and Bandung", description: "Reach GIP by WhatsApp, email, or phone about Starlink for ships, office networks, and events. Offices in Jakarta, Batam, and Bandung." },
    },
  },
};
