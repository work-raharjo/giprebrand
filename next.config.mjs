/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      // Halaman lama gip.marine, gip.event, dan gip.network.
      { source: "/marine/:path*", destination: "/starlink-kapal", permanent: true },
      { source: "/en/marine", destination: "/en/starlink-maritime", permanent: true },
      { source: "/:line(event|network|connect)/:path*", destination: "/id#industries", permanent: true },
      { source: "/en/:line(event|network)", destination: "/#industries", permanent: true },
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
