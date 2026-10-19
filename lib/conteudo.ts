// Leitura do conteúdo em content/ (somente no servidor, em tempo de build).
import fs from "node:fs";
import path from "node:path";
import type { Bloco } from "@/components/ui/TextoRico";

const RAIZ = path.join(process.cwd(), "content");

export type Imagem = { src: string; alt: string; width: number; height: number; tipo?: "autor" };

export type Noticia = {
  slug: string;
  title: string;
  date: string;
  body: Bloco[];
  image?: Imagem;
  tema?: string;
};

export type Artigo = Noticia & {
  author: { name: string; role: string | null };
  authorBio?: string;
};

function lerPasta<T>(pasta: string): T[] {
  const dir = path.join(RAIZ, pasta);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as T);
}

const porData = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

let cacheNoticias: Noticia[] | null = null;
let cacheArtigos: Artigo[] | null = null;

export function noticias(): Noticia[] {
  return (cacheNoticias ??= lerPasta<Noticia>("noticias").sort(porData));
}

export function artigos(): Artigo[] {
  return (cacheArtigos ??= lerPasta<Artigo>("artigos").sort(porData));
}

export function noticia(slug: string) {
  return noticias().find((n) => n.slug === slug);
}

export function artigo(slug: string) {
  return artigos().find((a) => a.slug === slug);
}

/** Primeiro parágrafo, sem marcação, cortado em ~`max` caracteres (para cards e meta description). */
export function resumo(body: Bloco[], max = 180) {
  const p = body.find((b) => b.type === "p" && b.text.length > 40) as { text: string } | undefined;
  if (!p) return "";
  const t = p.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^\*+/, "");
  if (t.length <= max) return t;
  const corte = t.slice(0, max);
  return corte.slice(0, corte.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

export function tempoDeLeitura(body: Bloco[]) {
  const palavras = body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(palavras / 200));
}
