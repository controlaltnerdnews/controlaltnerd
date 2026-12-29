/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  staticPageGenerationTimeout: 240,
  experimental: { webpackMemoryOptimizations: true },
  // unoptimized: otimizador da Vercel estourou a cota do plano grátis (402
  // nas capas em 2026-12-24); servir a capa direta, como antes da auditoria.
  images: { unoptimized: true, minimumCacheTTL: 31536000,
    remotePatterns: [{ protocol: "https", hostname: "**" }, { protocol: "http", hostname: "**" }],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ctrlaltnerd.vercel.app" }],
        destination: "https://www.controlaltnerd.com.br/:path*",
        permanent: true,
      },
      {
        source: "/quiz",
        destination: "/categoria/quiz",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        ],
      },
    ];
  },
};
export default nextConfig;
