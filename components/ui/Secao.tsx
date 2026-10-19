import type { ReactNode } from "react";
import { cn } from "@/lib/site";

type Tom = "branco" | "cinza" | "azul" | "sol";

const TONS: Record<Tom, string> = {
  branco: "bg-white",
  cinza: "bg-tinta-50",
  azul: "bg-azul-900 text-white sobre-escuro",
  sol: "bg-sol-500 text-azul-900",
};

type Props = {
  id?: string;
  tom?: Tom;
  sobretitulo?: string;
  titulo?: ReactNode;
  subtitulo?: ReactNode;
  /** Ações à direita do título (desktop) / abaixo (mobile) */
  acoes?: ReactNode;
  nivel?: "h2" | "h3";
  centralizado?: boolean;
  className?: string;
  children?: ReactNode;
};

/** Seção padrão: título + subtítulo + CTA opcional, com espaçamento vertical do design system. */
export function Secao({ id, tom = "branco", sobretitulo, titulo, subtitulo, acoes, nivel = "h2", centralizado, className, children }: Props) {
  const Titulo = nivel;
  const tituloId = id ? `${id}-titulo` : undefined;
  return (
    <section id={id} aria-labelledby={titulo ? tituloId : undefined} className={cn("secao", TONS[tom], className)}>
      <div className="container-site">
        {(titulo || sobretitulo) && (
          <div className={cn("mb-10 flex flex-col gap-5 md:mb-12", centralizado ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
            <div className={cn("max-w-3xl", centralizado && "mx-auto")}>
              {sobretitulo && (
                <p className={cn("mb-3 font-display text-sm font-bold uppercase tracking-[0.12em]", tom === "azul" ? "text-sol-400" : tom === "sol" ? "text-azul-800" : "text-azul-600")}>
                  {sobretitulo}
                </p>
              )}
              {titulo && (
                <Titulo id={tituloId} className={cn("text-3xl font-extrabold md:text-4xl", tom === "azul" && "!text-white")}>
                  {titulo}
                </Titulo>
              )}
              {subtitulo && <div className={cn("mt-4 text-lg", tom === "azul" ? "text-azul-100" : "text-tinta-600")}>{subtitulo}</div>}
            </div>
            {acoes && <div className="flex shrink-0 flex-wrap gap-3">{acoes}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
