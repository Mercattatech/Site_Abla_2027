import Link from "next/link";
import { Suspense } from "react";
import { meta } from "@/lib/seo";
import { indiceBusca } from "@/lib/busca";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { Buscador } from "./Buscador";

export const metadata = meta({
  titulo: "Busca",
  descricao: "Busque em todo o site da ABLA: páginas, notícias, artigos, perguntas frequentes e eventos.",
  caminho: "/busca",
  semIndexar: true,
});

const SUGESTOES = ["multas", "IPVA", "filiação provisória", "EXPO ABLA", "CNH estrangeira", "reforma tributária"];

export default function Busca() {
  const indice = indiceBusca();
  return (
    <>
      <CabecalhoPagina tom="claro" migalhas={[{ nome: "Busca", href: "/busca" }]} titulo="Buscar no site" />
      <div className="secao">
        <div className="container-site max-w-4xl">
          <Suspense fallback={<p>Carregando a busca…</p>}>
            <Buscador indice={indice} />
          </Suspense>
          <div className="mt-12">
            <h2 className="text-lg font-bold">Buscas comuns</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SUGESTOES.map((s) => (
                <li key={s}><Link href={`/busca?q=${encodeURIComponent(s)}`} className="inline-flex min-h-10 items-center rounded-full bg-azul-50 px-4 text-sm font-semibold text-azul-700 hover:bg-azul-100">{s}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
