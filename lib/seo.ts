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
export function meta({ titulo, descricao: original, caminho, imagem, tipo = "website", semIndexar }: MetaArgs): Metadata {
  // Buscadores exibem ~155–160 caracteres; corta em palavra inteira.
  const descricao = original.length > 160 ? `${original.slice(0, 157).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "")}…` : original;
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

const EDITOR = { "@type": "Organization", "@id": `${site.url}/#organizacao`, name: site.nomeCompleto, logo: { "@type": "ImageObject", url: `${site.url}/marca/logo-abla-horizontal.png` } };

/** NewsArticle (notícias) ou Article (artigos assinados). Datas em fuso de Brasília. */
export function jsonLdArtigo(a: { tipo: "NewsArticle" | "Article"; titulo: string; descricao: string; caminho: string; data: string; imagem?: string; autor?: { nome: string; cargo?: string | null } }) {
  return {
    "@context": "https://schema.org",
    "@type": a.tipo,
    headline: a.titulo.slice(0, 110),
    description: a.descricao,
    mainEntityOfPage: `${site.url}${a.caminho}`,
    url: `${site.url}${a.caminho}`,
    datePublished: `${a.data}T09:00:00-03:00`,
    inLanguage: "pt-BR",
    image: a.imagem ? [`${site.url}${a.imagem}`] : [`${site.url}/marca/logo-abla-horizontal.png`],
    author: a.autor ? { "@type": "Person", name: a.autor.nome, ...(a.autor.cargo ? { jobTitle: a.autor.cargo } : {}) } : EDITOR,
    publisher: EDITOR,
  };
}

export function jsonLdEvento(e: { nome: string; descricao: string; inicio: string; fim: string; local: string; cidade: string; endereco: string | null; caminho: string; inscricao: string; organizador: string; encerrado: boolean }) {
  const [cidade, uf] = e.cidade.split("/");
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.nome,
    description: e.descricao,
    startDate: e.inicio,
    endDate: e.fim,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${site.url}${e.caminho}`,
    location: {
      "@type": "Place",
      name: e.local,
      address: { "@type": "PostalAddress", ...(e.endereco ? { streetAddress: e.endereco } : {}), addressLocality: uf ? cidade : undefined, addressRegion: uf ?? cidade, addressCountry: "BR" },
    },
    organizer: { "@type": "Organization", name: e.organizador, url: site.url },
    ...(e.encerrado ? {} : { offers: { "@type": "Offer", url: e.inscricao, availability: "https://schema.org/InStock" } }),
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
