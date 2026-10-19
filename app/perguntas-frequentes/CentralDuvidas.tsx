"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { normalizar, cn } from "@/lib/site";
import { track } from "@/lib/analytics";
import { Icone } from "@/components/ui/Icone";

type Item = { id: number; slug: string; categoria: string; pergunta: string; resposta: ReactNode };
type Categoria = { id: string; titulo: string };

/** Busca + filtro por categoria + accordion. Sem JavaScript, a busca não funciona, mas todas as perguntas continuam listadas e expansíveis (details/summary nativos). */
export function CentralDuvidas({ categorias, itens }: { categorias: Categoria[]; itens: Item[] }) {
  const [termo, setTermo] = useState("");
  const [cat, setCat] = useState<string>("todas");
  const textos = useRef<Record<number, string>>({});
  const raiz = useRef<HTMLDivElement>(null);

  // Indexa o texto renderizado de cada resposta para a busca incluir o conteúdo, não só a pergunta.
  useEffect(() => {
    raiz.current?.querySelectorAll<HTMLElement>("[data-faq-id]").forEach((el) => {
      textos.current[Number(el.dataset.faqId)] = normalizar(el.textContent ?? "");
    });
  }, []);

  const visiveis = useMemo(() => {
    const t = normalizar(termo.trim());
    return itens.filter((i) => (cat === "todas" || i.categoria === cat) && (!t || normalizar(i.pergunta).includes(t) || textos.current[i.id]?.includes(t)));
  }, [termo, cat, itens]);

  useEffect(() => {
    if (termo.trim().length < 3) return;
    const h = setTimeout(() => track("search", { search_term: termo.trim(), results_count: visiveis.length, search_scope: "faq" }), 800);
    return () => clearTimeout(h);
  }, [termo, visiveis.length]);

  const contagem = (id: string) => itens.filter((i) => i.categoria === id).length;

  return (
    <div ref={raiz}>
      <div className="grid gap-4 rounded-xl border border-tinta-200 bg-tinta-50 p-5 md:p-6">
        <div>
          <label htmlFor="busca-faq" className="mb-1.5 block font-semibold">Buscar nas perguntas e respostas</label>
          <div className="relative">
            <Icone nome="busca" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-tinta-500" />
            <input
              id="busca-faq"
              type="search"
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="Ex.: multa, CNH estrangeira, IPVA, caução"
              className="min-h-12 w-full rounded-md border-2 border-tinta-500 bg-white pl-10 pr-3 text-base focus:border-azul-600 focus:outline-none"
            />
          </div>
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">Filtrar por tema</legend>
          <div className="flex flex-wrap gap-2">
            {[{ id: "todas", titulo: "Todos os temas" }, ...categorias].map((c) => (
              <label key={c.id} className={cn("inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-azul-500", cat === c.id ? "border-azul-700 bg-azul-700 text-white" : "border-tinta-300 bg-white text-azul-800 hover:border-azul-500")}>
                <input type="radio" name="categoria-faq" value={c.id} checked={cat === c.id} onChange={() => setCat(c.id)} className="sr-only" />
                {c.titulo}
                <span className={cn("rounded-full px-1.5 text-xs", cat === c.id ? "bg-white/20" : "bg-tinta-100")}>{c.id === "todas" ? itens.length : contagem(c.id)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="mt-6 font-semibold text-tinta-700">
        {visiveis.length === itens.length ? `${itens.length} perguntas` : `${visiveis.length} ${visiveis.length === 1 ? "pergunta encontrada" : "perguntas encontradas"}`}
      </p>

      {categorias.map((c) => {
        const daCat = itens.filter((i) => i.categoria === c.id);
        const vis = new Set(visiveis.map((v) => v.id));
        const algum = daCat.some((i) => vis.has(i.id));
        return (
          <section key={c.id} id={c.id} aria-labelledby={`cat-${c.id}`} hidden={!algum} className="mt-10">
            <h2 id={`cat-${c.id}`} className="text-2xl font-extrabold">{c.titulo}</h2>
            <div className="mt-4 divide-y divide-tinta-200 rounded-lg border border-tinta-200 bg-white">
              {daCat.map((i) => (
                <details
                  key={i.id}
                  id={`pergunta-${i.id}`}
                  hidden={!vis.has(i.id)}
                  className="group"
                  onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track("faq_open", { faq_id: String(i.id), faq_category: i.categoria })}
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 hover:bg-tinta-50 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-sans text-base font-semibold leading-snug text-tinta-900">{i.pergunta}</h3>
                    <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-azul-50 text-azul-700 transition-transform group-open:rotate-45">
                      <Icone nome="mais" tamanho={16} />
                    </span>
                  </summary>
                  <div data-faq-id={i.id} className="prosa px-5 pb-5 text-tinta-700">
                    {i.resposta}
                    <p>
                      <Link href={`/perguntas-frequentes/${i.slug}`} className="text-sm font-semibold">
                        Link direto para esta resposta
                      </Link>
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        );
      })}

      {visiveis.length === 0 && (
        <div role="status" className="mt-8 rounded-lg border border-tinta-200 p-6 text-tinta-700">
          <p className="font-semibold">Nenhuma pergunta encontrada para “{termo}”.</p>
          <p className="mt-1">Tente outra palavra, escolha “Todos os temas” ou <Link href="/contato?assunto=assessoria" className="link">envie sua pergunta à assessoria</Link>.</p>
        </div>
      )}
    </div>
  );
}
