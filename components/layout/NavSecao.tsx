import Link from "next/link";
import { NAV_PRINCIPAL, cn } from "@/lib/site";

/** Navegação local entre as páginas de uma seção (ex.: Quem Somos). Mostra onde a pessoa está. */
export function NavSecao({ secao, atual }: { secao: string; atual: string }) {
  const item = NAV_PRINCIPAL.find((i) => i.rotulo === secao);
  if (!item?.filhos) return null;
  return (
    <nav aria-label={`Páginas de ${secao}`} className="border-b border-tinta-200 bg-white">
      <div className="container-site">
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 [scrollbar-width:thin]">
          <li className="shrink-0">
            <Link href={item.href} aria-current={atual === item.href ? "page" : undefined} className={cn("block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold", atual === item.href ? "bg-azul-700 text-white" : "text-azul-800 hover:bg-azul-50")}>
              Visão geral
            </Link>
          </li>
          {item.filhos.filter((f) => f.href !== item.href).map((f) => (
            <li key={f.href} className="shrink-0">
              <Link href={f.href} aria-current={atual === f.href ? "page" : undefined} className={cn("block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold", atual === f.href ? "bg-azul-700 text-white" : "text-azul-800 hover:bg-azul-50")}>
                {f.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
