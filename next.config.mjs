/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: false },
      // Halaman terpisah gip.event, gip.network, dan gip.marine sudah dihapus.
      // Isinya kini berada di bagian Industries pada beranda.
      { source: "/:line(event|network|marine|connect)/:path*", destination: "/#industries", permanent: false },
      { source: "/en/:line(event|network|marine)", destination: "/#industries", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
