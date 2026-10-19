import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, ehExterno } from "@/lib/site";
import { Icone, type NomeIcone } from "./Icone";

export type VarianteBotao = "primario" | "secundario" | "contorno" | "contornoClaro" | "link" | "linkClaro";
type Tamanho = "md" | "lg" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2 font-display font-bold rounded-md transition-colors duration-150 " +
  "disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:pointer-events-none " +
  "text-center leading-tight";

const VARIANTES: Record<VarianteBotao, string> = {
  primario: "bg-sol-500 text-azul-900 hover:bg-sol-400 active:bg-sol-600 shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]",
  secundario: "bg-azul-700 text-white hover:bg-azul-600 active:bg-azul-800",
  contorno: "border-2 border-azul-700 text-azul-700 hover:bg-azul-50 active:bg-azul-100",
  contornoClaro: "border-2 border-white/80 text-white hover:bg-white/10 active:bg-white/20",
  link: "text-azul-600 underline underline-offset-4 decoration-1 hover:decoration-2 hover:text-azul-800 !px-0 !min-h-0",
  linkClaro: "text-sol-300 underline underline-offset-4 decoration-1 hover:decoration-2 hover:text-sol-100 !px-0 !min-h-0",
};

// Alvos de toque ≥ 44px (WCAG 2.5.8 pede 24px; usamos 44px como boa prática mobile)
const TAMANHOS: Record<Tamanho, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-5 text-sm sm:text-base",
  lg: "min-h-14 px-7 text-base sm:text-lg",
};

type Comum = {
  variante?: VarianteBotao;
  tamanho?: Tamanho;
  icone?: NomeIcone;
  iconeAntes?: NomeIcone;
  children: ReactNode;
  className?: string;
};

export function classesBotao(variante: VarianteBotao = "primario", tamanho: Tamanho = "md", extra?: string) {
  return cn(BASE, VARIANTES[variante], TAMANHOS[tamanho], extra);
}

/** Link com aparência de botão. Links externos abrem em nova aba e avisam o leitor de tela. */
export function BotaoLink({
  href,
  variante = "primario",
  tamanho = "md",
  icone,
  iconeAntes,
  children,
  className,
  externo,
  ...resto
}: Comum & { href: string; externo?: boolean } & Omit<ComponentProps<"a">, "href" | "children">) {
  const fora = externo ?? ehExterno(href);
  const conteudo = (
    <>
      {iconeAntes && <Icone nome={iconeAntes} />}
      <span>{children}</span>
      {fora ? <Icone nome="externo" tamanho={16} /> : icone && <Icone nome={icone} />}
      {fora && <span className="sr-only"> (abre em nova aba)</span>}
    </>
  );
  const classes = classesBotao(variante, tamanho, className);
  if (fora) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...resto}>
        {conteudo}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...resto}>
      {conteudo}
    </Link>
  );
}

export function Botao({
  variante = "primario",
  tamanho = "md",
  icone,
  iconeAntes,
  children,
  className,
  type = "button",
  ...resto
}: Comum & Omit<ComponentProps<"button">, "children">) {
  return (
    <button type={type} className={classesBotao(variante, tamanho, className)} {...resto}>
      {iconeAntes && <Icone nome={iconeAntes} />}
      <span>{children}</span>
      {icone && <Icone nome={icone} />}
    </button>
  );
}
