import type { Metadata } from "next";
import { site } from "@/lib/site";

type MetaArgs = {
  titulo: string;
  descricao: string;
  caminho: string;
  imagem?: string;
  tipo?: "website" | "article";
  semIndexar?: boolean;
};

/** Metadata padrão por página: title único, description, canonical e Open Graph. */
export function meta({ titulo, descricao, caminho, imagem, tipo = "website", semIndexar }: MetaArgs): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: titulo,
      description: descricao,
      url: caminho,
      type: tipo,
      locale: "pt_BR",
      siteName: `${site.nome} – ${site.nomeCompleto}`,
      ...(imagem ? { images: [{ url: imagem }] } : {}),
    },
    ...(semIndexar ? { robots: { index: false, follow: false } } : {}),
  };
}

export function jsonLdOrganizacao() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organizacao`,
    name: site.nomeCompleto,
    alternateName: site.nome,
    url: site.url,
    logo: `${site.url}/marca/logo-abla-horizontal.png`,
    foundingDate: site.fundacao,
    description: site.descricao,
    sameAs: [...site.redes.map((r) => r.url), site.links.uniabla],
    address: site.unidades
      .filter((u) => u.id !== "bh")
      .map((u) => ({
        "@type": "PostalAddress",
        streetAddress: u.endereco,
        addressLocality: u.cidade,
        addressRegion: u.uf,
        postalCode: u.cep,
        addressCountry: "BR",
      })),
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+55-11-5087-4100", contactType: "customer service", areaServed: "BR", availableLanguage: "Portuguese", email: "abla@abla.com.br" },
      { "@type": "ContactPoint", telephone: "+55-800-777-4200", contactType: "customer service", areaServed: "BR", contactOption: "TollFree", availableLanguage: "Portuguese" },
      { "@type": "ContactPoint", telephone: "+55-61-3225-6728", contactType: "customer service", areaServed: "BR", availableLanguage: "Portuguese", email: "adm.bsb@abla.com.br" },
    ],
  };
}

export function jsonLdBreadcrumb(itens: { nome: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nome,
      item: `${site.url}${it.href}`,
    })),
  };
}
