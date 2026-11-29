/** @type {import('next').NextConfig} */
const nextConfig = {
  // RevenueScan (public/revenuescan/) and the staff dashboard (public/staff/) are static builds
  // from the private devydev201/revenuescan repo.
  async rewrites() {
    return [
      { source: "/revenuescan", destination: "/revenuescan/index.html" },
      { source: "/staff", destination: "/staff/index.html" },
    ];
  },
  async headers() {
    const scanHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ];
    // Staff dashboard: same protections, never indexed, never cached by browsers or proxies.
    const staffHeaders = [
      ...scanHeaders,
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
    ];
    return [
      { source: "/revenuescan", headers: scanHeaders },
      { source: "/revenuescan/:path*", headers: scanHeaders },
      { source: "/staff", headers: staffHeaders },
      { source: "/staff/:path*", headers: staffHeaders },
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
