/** @type {import('next').NextConfig} */
const nextConfig = {
  // RevenueScan is a self-contained static page in public/revenuescan/index.html.
  async rewrites() {
    return [{ source: "/revenuescan", destination: "/revenuescan/index.html" }];
  },
  async headers() {
    const scanHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ];
    return [
      { source: "/revenuescan", headers: scanHeaders },
      { source: "/revenuescan/:path*", headers: scanHeaders },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

module.exports = nextConfig;
