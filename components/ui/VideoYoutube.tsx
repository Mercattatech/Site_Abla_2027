"use client";

import Image from "next/image";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { Icone } from "./Icone";

type Props = { id: string; titulo: string; secao?: string; className?: string };

/**
 * Fachada leve: mostra a miniatura e só carrega o player do YouTube (youtube-nocookie)
 * quando a pessoa clica. Economiza ~1 MB por vídeo e não envia dados ao Google antes do clique.
 */
export function VideoYoutube({ id, titulo, secao = "geral", className }: Props) {
  const [ativo, setAtivo] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden rounded-lg bg-azul-900 ${className ?? ""}`}>
      {ativo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setAtivo(true);
            track("video_play", { video_title: titulo, section: secao });
          }}
          className="group absolute inset-0 h-full w-full focus-visible:outline-offset-[-6px]"
        >
          <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover opacity-90 transition-opacity group-hover:opacity-100" />
          <span className="absolute inset-0 bg-gradient-to-t from-azul-950/70 via-transparent" aria-hidden="true" />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sol-500 text-azul-900 shadow-elevado transition-transform group-hover:scale-110">
            <Icone nome="play" tamanho={26} className="ml-1 fill-current" />
          </span>
          <span className="sr-only">Assistir ao vídeo: {titulo}</span>
        </button>
      )}
    </div>
  );
}
