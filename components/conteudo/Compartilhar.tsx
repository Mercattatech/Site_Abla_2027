"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { Icone, type NomeIcone } from "@/components/ui/Icone";

/** Compartilhamento por links simples (sem scripts de redes sociais) + copiar link. */
export function Compartilhar({ url, titulo }: { url: string; titulo: string }) {
  const [copiado, setCopiado] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titulo);
  const redes: { nome: string; icone: NomeIcone; href: string }[] = [
    { nome: "WhatsApp", icone: "whatsapp", href: `https://wa.me/?text=${t}%20${u}` },
    { nome: "LinkedIn", icone: "linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { nome: "Facebook", icone: "facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { nome: "X", icone: "x", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="mr-1 text-sm font-semibold text-tinta-700">Compartilhar:</p>
      {redes.map((r) => (
        <a
          key={r.nome}
          href={r.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("outbound_click", { destination: `compartilhar_${r.nome.toLowerCase()}`, link_text: titulo.slice(0, 60) })}
          className="grid h-11 w-11 place-items-center rounded-full border border-tinta-300 text-azul-700 hover:bg-azul-50"
        >
          <Icone nome={r.icone} rotulo={`Compartilhar no ${r.nome} (abre em nova aba)`} tamanho={18} />
        </a>
      ))}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2500);
          } catch {
            /* navegador sem permissão de área de transferência */
          }
        }}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-tinta-300 px-4 text-sm font-semibold text-azul-700 hover:bg-azul-50"
      >
        <Icone nome={copiado ? "check" : "copiar"} tamanho={16} />
        {copiado ? "Link copiado" : "Copiar link"}
      </button>
      <span aria-live="polite" className="sr-only">{copiado ? "Link copiado para a área de transferência" : ""}</span>
    </div>
  );
}
