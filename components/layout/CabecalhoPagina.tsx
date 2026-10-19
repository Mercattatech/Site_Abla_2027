import type { ReactNode } from "react";
import { cn } from "@/lib/site";
import { Breadcrumb, type Migalha } from "./Breadcrumb";
import { Triangulos } from "@/components/blocos/Blocos";

type Props = {
  migalhas: Migalha[];
  titulo: ReactNode;
  sobretitulo?: string;
  intro?: ReactNode;
  acoes?: ReactNode;
  /** Conteúdo à direita (desktop), ex.: vídeo, selo ou resumo */
  lateral?: ReactNode;
  tom?: "azul" | "claro";
};

/** Cabeçalho padrão das páginas internas: breadcrumb + H1 único + introdução. */
export function CabecalhoPagina({ migalhas, titulo, sobretitulo, intro, acoes, lateral, tom = "azul" }: Props) {
  const escuro = tom === "azul";
  return (
    <div className={cn("relative isolate overflow-hidden", escuro ? "sobre-escuro bg-azul-900 text-white" : "border-b border-tinta-200 bg-tinta-50")}>
      {escuro && <Triangulos className="absolute -right-40 top-0 -z-10 hidden h-[160%] opacity-25 lg:block" />}
      <div className="container-site py-10 md:py-14">
        <Breadcrumb itens={migalhas} claro={escuro} />
        <div className={cn("mt-6 grid gap-8", lateral && "lg:grid-cols-[1.4fr_1fr] lg:items-center")}>
          <div className="max-w-3xl">
            {sobretitulo && <p className={cn("mb-3 font-display text-sm font-bold uppercase tracking-[0.12em]", escuro ? "text-sol-400" : "text-azul-600")}>{sobretitulo}</p>}
            <h1 className={cn("text-4xl font-extrabold leading-tight md:text-5xl", escuro && "!text-white")}>{titulo}</h1>
            {intro && <div className={cn("mt-5 text-lg md:text-xl", escuro ? "text-azul-100" : "text-tinta-700")}>{intro}</div>}
            {acoes && <div className="mt-8 flex flex-wrap gap-3">{acoes}</div>}
          </div>
          {lateral && <div>{lateral}</div>}
        </div>
      </div>
    </div>
  );
}
