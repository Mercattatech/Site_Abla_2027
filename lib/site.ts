import site from "@/content/site.json";
import navegacao from "@/content/navegacao.json";

export { site, navegacao };

/**
 * Homologação: em deploys de nuvem (Coolify/Vercel) ou com HOMOLOGACAO=1, o site fica fora dos buscadores
 * e sem GTM (visitas de teste não poluem o Analytics da ABLA).
 * No lançamento, definir SITE_LANCADO=1 nas variáveis de ambiente (marcando Buildtime no Coolify) e fazer redeploy.
 */
const emNuvem = Boolean(process.env.VERCEL === "1" || process.env.COOLIFY_URL || process.env.COOLIFY_RESOURCE_UUID);
export const homologacao = (process.env.HOMOLOGACAO === "1" || emNuvem) && process.env.SITE_LANCADO !== "1";

export type ItemNav = {
  rotulo: string;
  href: string;
  externo?: boolean;
  resumo?: string;
  descricao?: string;
  filhos?: ItemNav[];
};

export const NAV_PRINCIPAL = navegacao.principal as ItemNav[];

export function cn(...classes: (string | number | bigint | boolean | null | undefined)[]) {
  return classes.filter((c) => typeof c === "string" && c).join(" ");
}

export function ehExterno(href: string) {
  return /^https?:\/\//.test(href);
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "2026-10-08" → "8 de outubro de 2026" (sem depender de fuso horário). */
export function dataPorExtenso(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

/** Intervalo legível: "28 e 29 de outubro de 2026", "10 a 12 de março de 2026" ou datas completas se mudar o mês. */
export function intervaloDatas(inicio: string, fim?: string | null) {
  if (!fim || fim === inicio) return dataPorExtenso(inicio);
  const [a1, m1, d1] = inicio.split("-").map(Number);
  const [a2, m2, d2] = fim.split("-").map(Number);
  if (a1 === a2 && m1 === m2) return `${d1} ${d2 - d1 === 1 ? "e" : "a"} ${d2} de ${MESES[m1 - 1]} de ${a1}`;
  return `${dataPorExtenso(inicio)} a ${dataPorExtenso(fim)}`;
}

/** "2026-10-08" → "08/10/2026" */
export function dataCurta(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Normaliza texto para busca: sem acento, minúsculo. */
export function normalizar(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
