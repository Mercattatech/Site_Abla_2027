"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { Icone } from "./Icone";

export type ItemFaq = { id: string | number; pergunta: string; resposta: ReactNode; categoria?: string };

/**
 * Accordion acessível com <details>/<summary> nativos: teclado (Enter/Espaço), leitores de tela
 * e busca do navegador (Ctrl+F abre o item) funcionam sem JavaScript.
 */
export function Faq({ itens, nivel = "h3" }: { itens: ItemFaq[]; nivel?: "h2" | "h3" | "h4" }) {
  const H = nivel;
  return (
    <div className="divide-y divide-tinta-200 rounded-lg border border-tinta-200 bg-white">
      {itens.map((it) => (
        <details
          key={it.id}
          id={`pergunta-${it.id}`}
          className="group"
          onToggle={(e) => {
            if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", { faq_id: String(it.id), faq_category: it.categoria });
          }}
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 hover:bg-tinta-50 [&::-webkit-details-marker]:hidden">
            <H className="font-sans text-base font-semibold leading-snug text-tinta-900">{it.pergunta}</H>
            <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-azul-50 text-azul-700 transition-transform group-open:rotate-45">
              <Icone nome="mais" tamanho={16} />
            </span>
          </summary>
          <div className="prosa px-5 pb-6 text-tinta-700">{it.resposta}</div>
        </details>
      ))}
    </div>
  );
}
