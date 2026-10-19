import faqJson from "@/content/faq.json";
import type { Bloco } from "@/components/ui/TextoRico";

export type Pergunta = { id: number; slug: string; categoria: string; pergunta: string; resposta: Bloco[] };
export type Categoria = { id: string; titulo: string };

export const CATEGORIAS = faqJson.categorias as Categoria[];
export const PERGUNTAS = faqJson.itens as Pergunta[];

export const perguntaPorSlug = (slug: string) => PERGUNTAS.find((p) => p.slug === slug);
export const tituloCategoria = (id: string) => CATEGORIAS.find((c) => c.id === id)?.titulo ?? id;

/** Texto puro da resposta (sem marcação de links) para schema e busca. */
export function respostaTexto(p: Pergunta) {
  return p.resposta
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join("\n")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export function jsonLdFaq(itens: Pergunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: respostaTexto(p) },
    })),
  };
}
