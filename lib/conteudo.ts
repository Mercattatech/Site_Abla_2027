// Leitura do conteúdo em content/ (somente no servidor, em tempo de build).
import fs from "node:fs";
import path from "node:path";
import type { Bloco } from "@/components/ui/TextoRico";
import eventosJson from "@/content/eventos.json";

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

export type Evento = {
  slug: string;
  titulo: string;
  tipo: string;
  inicio: string;
  fim: string;
  local: string;
  cidade: string;
  endereco: string | null;
  organizador: string;
  resumo: string;
  descricao: Bloco[];
  programacao: string[];
  numerosEdicaoAnterior?: { valor: string; rotulo: string }[];
  inscricao: { href: string; rotulo: string; plataforma: string };
  expositores?: { nome: string; detalhe: string }[];
  video?: { youtubeId: string; titulo: string };
  noticiaRelacionada?: string;
  idAntigo?: number;
  pendente?: string;
  fonte?: string;
};

/** Data de hoje em São Paulo (AAAA-MM-DD). As páginas de eventos são revalidadas diariamente. */
export function hojeSP() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
}

export function eventos(): Evento[] {
  return (eventosJson as Evento[]).slice().sort((a, b) => a.inicio.localeCompare(b.inicio));
}

export const encerrado = (e: Evento) => e.fim < hojeSP();
export const proximosEventos = () => eventos().filter((e) => !encerrado(e));
export const eventosRealizados = () => eventos().filter(encerrado).reverse();
export const evento = (slug: string) => eventos().find((e) => e.slug === slug);

/** Primeiro parágrafo, sem marcação, cortado em ~`max` caracteres (para cards e meta description). */
export function resumo(body: Bloco[], max = 180) {
  const p = body.find((b) => b.type === "p" && b.text.length > 40) as { text: string } | undefined;
  if (!p) return "";
  const t = p.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^\*+/, "");
  if (t.length <= max) return t;
  const corte = t.slice(0, max);
  return corte.slice(0, corte.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

/** Title/description únicos: notícias homônimas ou com o mesmo início ganham a data. */
export function metaNoticia(n: Noticia) {
  const [a, m, d] = n.date.split("-");
  const data = `${d}/${m}/${a}`;
  const outras = noticias().filter((x) => x.slug !== n.slug);
  const tituloRepetido = outras.some((x) => x.title.trim() === n.title.trim());
  const base = resumo(n.body, 130);
  const descRepetida = outras.some((x) => resumo(x.body, 130) === base);
  return {
    titulo: tituloRepetido ? `${n.title.trim()} (${data})` : n.title,
    descricao: tituloRepetido || descRepetida ? `${base} Publicada em ${data}.` : resumo(n.body, 155),
  };
}

export function tempoDeLeitura(body: Bloco[]) {
  const palavras = body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(palavras / 200));
}
