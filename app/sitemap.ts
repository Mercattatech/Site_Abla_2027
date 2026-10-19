import type { MetadataRoute } from "next";
import { artigos, eventos, noticias } from "@/lib/conteudo";
import { PERGUNTAS } from "@/lib/faq";
import { site } from "@/lib/site";

const ESTATICAS: [string, number][] = [
  ["/", 1],
  ["/associe-se", 0.9],
  ["/beneficios", 0.9],
  ["/setor-de-locacao", 0.8],
  ["/como-abrir-uma-locadora", 0.8],
  ["/anuario", 0.6],
  ["/quem-somos", 0.7],
  ["/historias", 0.5],
  ["/modernizacao", 0.5],
  ["/grandes-principios", 0.5],
  ["/diretoria", 0.6],
  ["/onde-estamos", 0.6],
  ["/codigo-de-conduta", 0.4],
  ["/noticias", 0.8],
  ["/artigos", 0.7],
  ["/eventos", 0.7],
  ["/videos", 0.5],
  ["/contato", 0.8],
  ["/perguntas-frequentes", 0.8],
  ["/imprensa", 0.6],
  ["/seja-parceiro", 0.6],
  ["/area-do-associado", 0.7],
  ["/politica-de-privacidade", 0.2],
  ["/acessibilidade", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ESTATICAS.map(([p, prioridade]) => ({ url: `${site.url}${p}`, priority: prioridade })),
    ...noticias().map((n) => ({ url: `${site.url}/noticia/${n.slug}`, lastModified: n.date, priority: 0.5 })),
    ...artigos().map((a) => ({ url: `${site.url}/artigo/${a.slug}`, lastModified: a.date, priority: 0.5 })),
    ...eventos().map((e) => ({ url: `${site.url}/eventos/${e.slug}`, priority: 0.5 })),
    ...PERGUNTAS.map((p) => ({ url: `${site.url}/perguntas-frequentes/${p.slug}`, priority: 0.5 })),
  ];
}
