"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/site";

type Props = {
  valor: number;
  /** Texto exibido com o número formatado, ex.: "{n} mil" ou "~{n}%" */
  formato?: string;
  casas?: number;
  rotulo: string;
  fonte?: string;
  claro?: boolean;
  /** Desliga o separador de milhar (ex.: anos) */
  semMilhar?: boolean;
};

const fmt = (n: number, casas: number, agrupar = true) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas, useGrouping: agrupar });

/**
 * Número do setor com animação de contagem.
 * O valor final já vem no HTML (SEO, sem JS, leitores de tela); a animação é só visual,
 * roda uma vez ao entrar na tela e é desligada com prefers-reduced-motion.
 */
export function Contador({ valor, formato = "{n}", casas = 0, rotulo, fonte, claro, semMilhar }: Props) {
  const final = formato.replace("{n}", fmt(valor, casas, !semMilhar));
  const [exibido, setExibido] = useState(final);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        const dur = 1200;
        const passo = (t: number) => {
          const p = Math.min(1, (t - inicio) / dur);
          const suave = 1 - Math.pow(1 - p, 3);
          setExibido(formato.replace("{n}", fmt(valor * suave, casas, !semMilhar)));
          if (p < 1) raf = requestAnimationFrame(passo);
        };
        raf = requestAnimationFrame(passo);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor, formato, casas, semMilhar]);

  return (
    <div ref={ref} className="flex flex-col">
      <dt className={cn("order-2 mt-3 text-base font-semibold", claro ? "text-white" : "text-tinta-900")}>{rotulo}</dt>
      <dd className="order-1 font-display text-4xl font-extrabold tabular-nums leading-none md:text-5xl">
        <span aria-hidden="true" className={claro ? "text-sol-400" : "text-azul-700"}>{exibido}</span>
        <span className="sr-only">{final}</span>
      </dd>
      {fonte && <dd className={cn("order-3 mt-1 text-xs", claro ? "text-azul-100" : "text-tinta-500")}>{fonte}</dd>}
    </div>
  );
}
