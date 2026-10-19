"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { cn, dataPorExtenso, normalizar } from "@/lib/site";
import { track } from "@/lib/analytics";
import type { ResultadoBusca } from "@/lib/busca";
import { Icone } from "@/components/ui/Icone";

const TIPOS = ["Página", "Pergunta frequente", "Notícia", "Artigo", "Evento"] as const;
const PESO: Record<string, number> = { "Página": 3, "Pergunta frequente": 2, "Evento": 2, "Notícia": 1, "Artigo": 1 };

// Sinônimos do vocabulário do setor (termo buscado → alternativas aceitas, já normalizadas).
const SINONIMOS: Record<string, string[]> = {
  cnh: ["habilitac", "carteira de motorista"],
  habilitacao: ["cnh"],
  multa: ["infrac", "autuac"],
  associar: ["filiac", "associad"],
  filiacao: ["associar", "associad"],
  imposto: ["tribut", "ipva", "iss", "pis", "cofins"],
  locadora: ["locac"],
  carro: ["veicul", "automove"],
  aluguel: ["locac"],
  senha: ["login", "acesso"],
};

/** Radical simples: tira terminações comuns para casar singular/plural e masculino/feminino. */
function radical(p: string) {
  return p.length > 5 ? p.replace(/(oes|aes|ais|eis|ies|as|es|os|a|e|o|s)$/, "") : p;
}

function casa(texto: string, palavra: string) {
  const r = radical(palavra);
  return texto.includes(r) || (SINONIMOS[palavra] ?? []).some((s) => texto.includes(s));
}

export function Buscador() {
  const [indice, setIndice] = useState<ResultadoBusca[] | null>(null);
  useEffect(() => {
    fetch("/busca-indice.json").then((r) => r.json()).then(setIndice).catch(() => setIndice([]));
  }, []);
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const [termo, setTermo] = useState(q);
  const [tipo, setTipo] = useState<string>("todos");
  useEffect(() => setTermo(q), [q]);

  const normalizado = useMemo(() => (indice ?? []).map((r) => ({ r, t: normalizar(r.texto), ti: normalizar(r.titulo) })), [indice]);

  const resultados = useMemo(() => {
    const palavras = normalizar(q).split(/\s+/).filter((p) => p.length > 1);
    if (!palavras.length) return [];
    return normalizado
      .filter(({ t }) => palavras.every((p) => casa(t, p)))
      .map(({ r, ti }) => ({ r, pontos: palavras.reduce((s, p) => s + (casa(ti, p) ? 5 : 1), 0) * PESO[r.tipo] }))
      .sort((a, b) => b.pontos - a.pontos)
      .map((x) => x.r);
  }, [q, normalizado]);

  useEffect(() => {
    if (q && indice) track("search", { search_term: q, results_count: resultados.length, search_scope: "global" });
  }, [q, resultados.length, indice]);

  const visiveis = tipo === "todos" ? resultados : resultados.filter((r) => r.tipo === tipo);
  const contagem = (t: string) => resultados.filter((r) => r.tipo === t).length;

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(termo.trim() ? `/busca?q=${encodeURIComponent(termo.trim())}` : "/busca");
          setTipo("todos");
        }}
        className="flex gap-2"
      >
        <label htmlFor="busca-pagina" className="sr-only">Buscar no site da ABLA</label>
        <input
          id="busca-pagina"
          type="search"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Busque por multas, IPVA, associação, eventos…"
          autoFocus={!q}
          className="min-h-14 w-full rounded-md border-2 border-tinta-500 bg-white px-4 text-lg focus:border-azul-600 focus:outline-none"
        />
        <button type="submit" className="inline-flex min-h-14 shrink-0 items-center gap-2 rounded-md bg-azul-700 px-6 font-display font-bold text-white hover:bg-azul-600">
          <Icone nome="busca" /> <span className="sr-only sm:not-sr-only">Buscar</span>
        </button>
      </form>

      {q && !indice && <p role="status" className="mt-6 text-tinta-600">Buscando…</p>}
      {q && indice && (
        <>
          <p aria-live="polite" className="mt-6 text-lg">
            <strong>{resultados.length}</strong> {resultados.length === 1 ? "resultado" : "resultados"} para “{q}”
          </p>
          {resultados.length > 0 && (
            <fieldset className="mt-4">
              <legend className="sr-only">Filtrar por tipo de conteúdo</legend>
              <div className="flex flex-wrap gap-2">
                {["todos", ...TIPOS].filter((t) => t === "todos" || contagem(t) > 0).map((t) => (
                  <label key={t} className={cn("inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-azul-500", tipo === t ? "border-azul-700 bg-azul-700 text-white" : "border-tinta-300 text-azul-800 hover:border-azul-500")}>
                    <input type="radio" name="tipo-busca" value={t} checked={tipo === t} onChange={() => setTipo(t)} className="sr-only" />
                    {t === "todos" ? "Tudo" : t} ({t === "todos" ? resultados.length : contagem(t)})
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <ol className="mt-8 grid gap-4">
            {visiveis.map((r) => (
              <li key={r.href} className="rounded-lg border border-tinta-200 p-5 hover:bg-tinta-50">
                <p className="text-sm font-semibold text-azul-600">{r.tipo}{r.data && <> · <time dateTime={r.data}>{dataPorExtenso(r.data)}</time></>}</p>
                <h2 className="mt-1 text-lg font-bold">
                  <Link href={r.href} onClick={() => track("search_result_click", { search_term: q, result_type: r.tipo })} className="hover:underline">{r.titulo}</Link>
                </h2>
                <p className="mt-1 text-tinta-600">{r.resumo}</p>
              </li>
            ))}
          </ol>
          {resultados.length === 0 && (
            <div className="mt-6 rounded-lg bg-tinta-50 p-6">
              <p className="font-semibold">Nenhum resultado encontrado.</p>
              <ul className="mt-2 list-disc pl-5 text-tinta-700">
                <li>Confira a ortografia ou use menos palavras.</li>
                <li>Veja as <Link href="/perguntas-frequentes" className="link">perguntas frequentes</Link> por tema.</li>
                <li>Ou <Link href="/contato" className="link">fale com a ABLA</Link>.</li>
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
