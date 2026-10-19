import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ehExterno } from "@/lib/site";

// Conteúdo migrado é guardado como blocos simples (sem HTML) para não depender
// de dangerouslySetInnerHTML. Links usam a sintaxe [texto](url).
export type Bloco =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renderiza texto com links [texto](url). Externos abrem em nova aba com aviso. */
export function Inline({ texto }: { texto: string }) {
  const partes: ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(LINK)) {
    const [inteiro, rotulo, href] = m;
    const i = m.index ?? 0;
    if (i > ultimo) partes.push(texto.slice(ultimo, i));
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      partes.push(<a key={i} href={href}>{rotulo}</a>);
    } else if (ehExterno(href)) {
      partes.push(
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {rotulo}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>,
      );
    } else {
      partes.push(<Link key={i} href={href}>{rotulo}</Link>);
    }
    ultimo = i + inteiro.length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return <>{partes.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

/** Texto puro, sem a marcação de links (para meta description, busca e cards). */
export function textoPuro(texto: string) {
  return texto.replace(LINK, "$1");
}

export function Blocos({ blocos, nivelBase = 2 }: { blocos: Bloco[]; nivelBase?: 2 | 3 }) {
  return (
    <>
      {blocos.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}><Inline texto={b.text} /></p>;
          case "h2":
            return nivelBase === 2 ? <h2 key={i}><Inline texto={b.text} /></h2> : <h3 key={i}><Inline texto={b.text} /></h3>;
          case "h3":
            return <h3 key={i}><Inline texto={b.text} /></h3>;
          case "ul":
            return <ul key={i}>{b.items.map((it, j) => <li key={j}><Inline texto={it} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((it, j) => <li key={j}><Inline texto={it} /></li>)}</ol>;
        }
      })}
    </>
  );
}
