import Link from "next/link";
import { jsonLdBreadcrumb } from "@/lib/seo";
import { Icone } from "@/components/ui/Icone";
import { JsonLd } from "@/components/ui/JsonLd";

export type Migalha = { nome: string; href: string };

/** Breadcrumb visível + BreadcrumbList (schema.org). O último item é a página atual. */
export function Breadcrumb({ itens, claro, rotulo = "Você está em" }: { itens: Migalha[]; claro?: boolean; rotulo?: string }) {
  const todos = [{ nome: "Início", href: "/" }, ...itens];
  return (
    <>
      <nav aria-label={rotulo} className="text-sm">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {todos.map((it, i) => {
            const atual = i === todos.length - 1;
            return (
              <li key={it.href + i} className="flex items-center gap-1.5">
                {i > 0 && <Icone nome="chevronDir" tamanho={14} className={claro ? "text-azul-200" : "text-tinta-400"} />}
                {atual ? (
                  <span aria-current="page" className={claro ? "text-white" : "text-tinta-700"}>{it.nome}</span>
                ) : (
                  <Link href={it.href} className={claro ? "text-azul-100 underline-offset-4 hover:text-white hover:underline" : "text-azul-600 underline-offset-4 hover:underline"}>
                    {it.nome}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd dados={jsonLdBreadcrumb(todos)} />
    </>
  );
}
