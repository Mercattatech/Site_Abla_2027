import type { MetadataRoute } from "next";
import { site, homologacao } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (homologacao) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/design-system", "/busca"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
