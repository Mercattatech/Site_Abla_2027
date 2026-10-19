import type { NextConfig } from "next";
import redirects from "./content/redirects.json";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    // Entradas com "tratadoEm": "proxy.ts" ficam documentadas no JSON, mas são resolvidas no proxy (query limpa).
    return redirects.filter((r) => !("tratadoEm" in r)).map((r) => ({
      source: r.from,
      destination: r.to,
      statusCode: 301 as const, // requisito do projeto: 301 (o padrão "permanent" do Next emite 308)
      ...(r.has ? { has: r.has as never } : {}),
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
