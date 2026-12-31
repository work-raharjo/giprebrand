// Isi beranda. Beranda hanya tersedia dalam bahasa Inggris, jadi teksnya
// berada di sini, bukan di lib/strings.js yang berpasangan id dan en.

export const home = {
  meta: {
    title: "GIP | Connectivity for ships, offices, and events",
    description:
      "GIP installs, runs, and maintains networks for vessels, remote sites, multi-branch offices, and events. One field team, from the first survey to the monthly report.",
  },

  nav: [
    { label: "Industries", href: "#industries" },
    { label: "Client story", href: "#story" },
    { label: "How we work", href: "#how" },
  ],

  hero: {
    title: ["At sea, in the office,", "on stage. Always on."],
    sub: "GIP installs, runs, and maintains networks in places that give no second chance. One field team, from the first survey to the monthly report.",
    ctaPrimary: "Tell us what you need",
    ctaSecondary: "Read the Miclyn Enterprise story",
    imageAlt: "Starlink Performance terminal on its wedge mount",
    // Gen 3 adalah generasi terbaru. Gen 2 adalah nama baru Flat High Performance.
    caption: "Our latest Starlink Performance Kit",
  },

  // Perbandingan dua generasi perangkat, digerakkan oleh gulir. Lihat components/GenScene.js.
  // Angka diambil dari halaman spesifikasi Starlink, Desember 2026. Nama resmi
  // Flat High Performance sekarang adalah Performance (Gen 2).
  kit: {
    title: "What changed in the latest kit",
    before: "Flat High Performance",
    beforeNote: "Performance (Gen 2)",
    after: "Performance (Gen 3)",
    afterNote: "The latest generation",
    alt: "Two Starlink terminals side by side: the Flat High Performance on a dark mount, and the newer, narrower Performance (Gen 3) on a silver mount",
    specs: [
      { label: "Weather rating", before: "IP56", after: "IP69K" },
      { label: "Temperature", before: "−30 to 50 °C", after: "−40 to 60 °C" },
      { label: "Average power", before: "110–150 W", after: "75–100 W" },
      { label: "Peak download", before: "450 Mbps", after: "475 Mbps" },
      { label: "Weight", before: "5.9 kg", after: "5.2 kg" },
    ],
    note: "Figures published by Starlink for the terminal. Temperature is the operating range. IP69K applies with cables connected. Actual speed depends on plan and location.",
  },

  // Adegan terminal di tiang kapal, digerakkan oleh gulir. Lihat components/MastScene.js.
  mast: {
    title: "How a ship comes online",
    alt: "Illustration of a ship at sea with a satellite terminal at the top of its mast, linked to a satellite overhead",
    steps: [
      { title: "Fixed to the top of the mast", desc: "We mount the terminal on the ship’s mast pole, above the structures that could block its view of the sky." },
      { title: "Linked to the satellites", desc: "Once powered, the terminal connects to satellites overhead and follows them as the ship moves." },
      { title: "Online from bridge to cabin", desc: "The connection runs down the mast to the network on board, for operations and for the crew." },
    ],
  },

  clientsLabel: "Trusted by teams at sea and on land",

  industries: {
    title: "Where does your team work?",
    sub: "Pick a location to see what it usually needs and what we take care of.",
    // image merujuk kunci di lib/content.js, src merujuk berkas di public/.
    items: [
      {
        name: "Ships and offshore",
        image: "marine",
        alt: "Cargo ship at sea seen from above",
        title: "Ships that stay connected on the open sea",
        body: "The bridge, the office ashore, and the crew share one connection. We install it while the ship is in port and watch over it while she sails.",
        points: ["Maritime Starlink, installed in port", "Traffic management for operations and crew", "Monthly reports for the vessel manager"],
        link: "Talk to us about your vessel",
      },
      {
        name: "Remote sites",
        src: "/home/remote-site.jpg",
        alt: "Satellite terminal installed on a rooftop",
        title: "Worksites that cable has not reached",
        body: "Mines, project sites, and remote islands still need to send data and coordinate every day, even with no cable network nearby.",
        points: ["Satellite connection for sites and worker housing", "Survey and installation by the GIP team", "Remote monitoring after handover"],
        link: "Talk to us about your site",
      },
      {
        name: "Multi-branch offices",
        image: "connect",
        alt: "Server rack with green indicator lights",
        title: "Every branch on the same standard",
        body: "Every office network follows the same topology, so faults are easier to trace and new branches are quicker to open.",
        points: ["Managed Wi-Fi and traffic separation", "24/7 monitoring with early warning", "Written SLA and topology documentation"],
        link: "Talk to us about your offices",
      },
      {
        name: "Events and venues",
        image: "crowd",
        alt: "Audience gathered in a darkened performance space",
        title: "Events that can’t be repeated tomorrow",
        body: "Registration, payments, and live streams all run at once. Our team sets everything up, stays through the event, and takes it all down.",
        points: ["Event Wi-Fi and backup uplinks", "LED, sound, and lighting", "Engineers on site throughout the event"],
        link: "Talk to us about your event",
      },
    ],
  },

  // Data pemakaian kapal sengaja tidak dicantumkan sampai ada izin tertulis klien.
  story: {
    title: "Even the company that lays subsea cables needs internet at sea",
    body: [
      "OMS Group builds the internet’s routes across the seabed. The crew of Miclyn Enterprise still has to get online while she sails.",
      "GIP installed her connection in December 2025, and has monitored and reported on it since.",
    ],
    facts: [
      { title: "Installed in port", desc: "Terminal, router, and cabling fitted while the vessel was alongside in Batam." },
      { title: "Watched 24/7", desc: "Our operations centre follows the connection and investigates disruptions." },
      { title: "Reported monthly", desc: "The vessel manager receives a written record of how the service performed." },
    ],
  },

  how: {
    title: "One accountable team",
    sub: "You don’t have to coordinate installers, capacity providers, and monitoring teams separately. It all goes through GIP.",
    steps: [
      { title: "Survey", desc: "We visit the site, check the conditions, and send a written quotation." },
      { title: "Install", desc: "Our field team installs, tests, and closes the job with a signed handover document." },
      { title: "Monitor", desc: "Our operations centre watches the connection 24/7 and follows up every disruption." },
      { title: "Report", desc: "You receive usage reports and a written cause for any disruption." },
    ],
  },

  contact: {
    title: "Start with one location",
    sub: "One ship, one office, or one event is enough to begin. Keep it brief and we’ll work out the technical details by phone.",
    hurry: "In a hurry?",
    chat: "Chat on WhatsApp",
    note: "Opens WhatsApp with your summary",
    cta: "Send request",
    greeting: "Hello GIP, I would like to discuss a requirement.",
    fields: [
      { label: "Location or vessel name", placeholder: "MV Example" },
      { label: "What you need", placeholder: "Internet for 24 crew" },
    ],
  },
};
