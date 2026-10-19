"use client";

import { useState } from "react";
import { Icone } from "./Icone";

/**
 * Mapa sob demanda: o Google Maps (que usa cookies de terceiros) só é carregado quando a pessoa pede.
 * O endereço em texto e o link "Abrir no Google Maps" estão sempre disponíveis ao lado.
 */
export function MapaFachada({ endereco, titulo, linkExterno }: { endereco: string; titulo: string; linkExterno: string }) {
  const [ativo, setAtivo] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-tinta-200 bg-azul-50 sm:aspect-[16/9]">
      {ativo ? (
        <iframe
          title={`Mapa: ${titulo}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <Icone nome="local" tamanho={36} className="text-azul-600" />
          <p className="max-w-xs text-sm text-tinta-700">O mapa é carregado do Google Maps, que pode usar cookies.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setAtivo(true)} className="min-h-11 rounded-md bg-azul-700 px-4 font-semibold text-white hover:bg-azul-600">
              Mostrar mapa<span className="sr-only">: {titulo}</span>
            </button>
            <a href={linkExterno} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-md border-2 border-azul-700 px-4 font-semibold text-azul-700 hover:bg-white">
              Abrir no Google Maps <Icone nome="externo" tamanho={14} /><span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
