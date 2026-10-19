"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { cn, normalizar } from "@/lib/site";
import { track } from "@/lib/analytics";
import { CardArtigo, CardNoticia } from "@/components/ui/Cartoes";
import { Icone } from "@/components/ui/Icone";

export type ItemLista = {
  slug: string;
  href: string;
  titulo: string;
  data: string;
  resumo?: string;
  imagem?: { src: string; alt: string; width: number; height: number };
  tema?: string;
  autor?: string;
  cargo?: string | null;
};

type Props = { itens: ItemLista[]; tipo: "noticia" | "artigo"; temas?: string[]; porPagina?: number };

function Grade({ itens, tipo, destaque }: { itens: ItemLista[]; tipo: Props["tipo"]; destaque: boolean }) {
  if (tipo === "artigo") {
    return (
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {itens.map((a) => (
          <li key={a.slug}><CardArtigo href={a.href} titulo={a.titulo} data={a.data} autor={a.autor ?? "ABLA"} cargo={a.cargo} foto={a.imagem} nivel="h2" /></li>
        ))}
      </ul>
    );
  }
  const [primeiro, ...resto] = itens;
  return (
    <div className="grid gap-6">
      {destaque && primeiro && <CardNoticia href={primeiro.href} titulo={primeiro.titulo} data={primeiro.data} resumo={primeiro.resumo} imagem={primeiro.imagem} destaque nivel="h2" />}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(destaque ? resto : itens).map((n) => (
          <li key={n.slug}><CardNoticia href={n.href} titulo={n.titulo} data={n.data} resumo={n.resumo} imagem={n.imagem} nivel="h2" /></li>
        ))}
      </ul>
    </div>
  );
}

function Interativa({ itens, tipo, temas = [], porPagina = 9 }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("q") ?? "";
  const tema = params.get("tema") ?? "";
  const pagina = Math.max(1, Number(params.get("pagina")) || 1);
  const [termo, setTermo] = useState(q);
  useEffect(() => setTermo(q), [q]);

  const filtrados = useMemo(() => {
    const t = normalizar(q.trim());
    return itens.filter((i) => (!tema || i.tema === tema) && (!t || normalizar(`${i.titulo} ${i.resumo ?? ""} ${i.autor ?? ""}`).includes(t)));
  }, [itens, q, tema]);

  const total = Math.max(1, Math.ceil(filtrados.length / porPagina));
  const atual = Math.min(pagina, total);
  const pagItens = filtrados.slice((atual - 1) * porPagina, atual * porPagina);
  const destaque = tipo === "noticia" && atual === 1 && !q && !tema;

  const url = (mudancas: Record<string, string | number | null>) => {
    const p = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(mudancas)) {
      if (v === null || v === "" || (k === "pagina" && v === 1)) p.delete(k);
      else p.set(k, String(v));
    }
    const s = p.toString();
    return s ? `${pathname}?${s}` : pathname;
  };

  return (
    <>
      <form
        role="search"
        aria-label={tipo === "noticia" ? "Buscar notícias" : "Buscar artigos"}
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(url({ q: termo.trim() || null, pagina: null }), { scroll: false });
          if (termo.trim()) track("search", { search_term: termo.trim(), search_scope: tipo });
        }}
        className="mb-8 grid gap-4 rounded-xl border border-tinta-200 bg-tinta-50 p-5 md:grid-cols-[1fr_auto] md:items-end"
      >
        <div>
          <label htmlFor={`busca-${tipo}`} className="mb-1.5 block font-semibold">Buscar {tipo === "noticia" ? "notícias" : "artigos"}</label>
          <div className="flex gap-2">
            <input id={`busca-${tipo}`} type="search" value={termo} onChange={(e) => setTermo(e.target.value)} placeholder={tipo === "noticia" ? "Ex.: IPVA, EXPO ABLA, reforma tributária" : "Ex.: tributação, autor"} className="min-h-12 w-full rounded-md border-2 border-tinta-500 bg-white px-4 focus:border-azul-600 focus:outline-none" />
            <button type="submit" className="min-h-12 shrink-0 rounded-md bg-azul-700 px-5 font-display font-bold text-white hover:bg-azul-600">Buscar</button>
          </div>
        </div>
        {temas.length > 0 && (
          <div>
            <label htmlFor={`tema-${tipo}`} className="mb-1.5 block font-semibold">Tema</label>
            <select
              id={`tema-${tipo}`}
              value={tema}
              onChange={(e) => router.replace(url({ tema: e.target.value || null, pagina: null }), { scroll: false })}
              className="min-h-12 w-full rounded-md border-2 border-tinta-500 bg-white px-3 focus:border-azul-600 focus:outline-none md:w-56"
            >
              <option value="">Todos os temas</option>
              {temas.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        )}
      </form>

      <p aria-live="polite" className="mb-6 text-sm text-tinta-600">
        {q || tema ? (
          <>
            {filtrados.length} {filtrados.length === 1 ? "resultado" : "resultados"}{q && <> para “{q}”</>}{tema && <> em {tema}</>}.{" "}
            <Link href={pathname} className="link font-semibold">Limpar filtros</Link>
          </>
        ) : (
          <>Página {atual} de {total}</>
        )}
      </p>

      {pagItens.length ? <Grade itens={pagItens} tipo={tipo} destaque={destaque} /> : (
        <div className="rounded-lg border border-tinta-200 p-6">
          <p className="font-semibold">Nada encontrado.</p>
          <p className="mt-1 text-tinta-600">Tente outra palavra ou <Link href={pathname} className="link">veja todos os conteúdos</Link>. Você também pode usar a <Link href={`/busca?q=${encodeURIComponent(q)}`} className="link">busca geral do site</Link>.</p>
        </div>
      )}

      {total > 1 && (
        <nav aria-label="Paginação" className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {atual > 1 && <Link href={url({ pagina: atual - 1 })} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-tinta-300 px-4 font-semibold text-azul-700 hover:bg-azul-50"><Icone nome="setaEsq" tamanho={16} /> Anterior</Link>}
          {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={url({ pagina: n })} aria-current={n === atual ? "page" : undefined} className={cn("grid min-h-11 min-w-11 place-items-center rounded-md border font-semibold", n === atual ? "border-azul-700 bg-azul-700 text-white" : "border-tinta-300 text-azul-700 hover:bg-azul-50")}>
              <span className="sr-only">Página </span>{n}
            </Link>
          ))}
          {atual < total && <Link href={url({ pagina: atual + 1 })} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-tinta-300 px-4 font-semibold text-azul-700 hover:bg-azul-50">Próxima <Icone nome="seta" tamanho={16} /></Link>}
        </nav>
      )}
    </>
  );
}

/** Listagem com busca, filtro por tema e paginação na URL. O fallback estático (1ª página) garante HTML indexável. */
export function ListaConteudo(props: Props) {
  const porPagina = props.porPagina ?? 9;
  return (
    <Suspense fallback={<Grade itens={props.itens.slice(0, porPagina)} tipo={props.tipo} destaque={props.tipo === "noticia"} />}>
      <Interativa {...props} />
    </Suspense>
  );
}
