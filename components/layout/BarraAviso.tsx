"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import aviso from "@/content/aviso.json";
import { Icone } from "@/components/ui/Icone";

/** Aviso global dispensável (substitui o popup automático da home atual). Controlado por content/aviso.json. */
export function BarraAviso() {
  const [visivel, setVisivel] = useState(false);
  const chave = `abla-aviso-${aviso.id}`;

  useEffect(() => {
    if (!aviso.ativo || !aviso.texto) return;
    try {
      setVisivel(localStorage.getItem(chave) !== "dispensado");
    } catch {
      setVisivel(true);
    }
  }, [chave]);

  if (!visivel) return null;
  return (
    <div role="region" aria-label="Aviso" className="bg-sol-500 text-azul-900">
      <div className="container-site flex items-center gap-3 py-2.5 text-sm">
        <Icone nome="megafone" className="shrink-0" />
        <p className="flex-1">
          {aviso.texto}{" "}
          {aviso.link.href && <Link href={aviso.link.href} className="font-bold underline underline-offset-2">{aviso.link.rotulo}</Link>}
        </p>
        <button
          type="button"
          onClick={() => {
            setVisivel(false);
            try { localStorage.setItem(chave, "dispensado"); } catch { /* ignora */ }
          }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md hover:bg-sol-400"
        >
          <Icone nome="fechar" rotulo="Dispensar aviso" />
        </button>
      </div>
    </div>
  );
}
