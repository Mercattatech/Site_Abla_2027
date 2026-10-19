import { meta } from "@/lib/seo";
import diretoria from "@/content/diretoria.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Selo } from "@/components/ui/Cartoes";
import { ListaRegionais } from "./ListaRegionais";

export const metadata = meta({
  titulo: "Diretoria",
  descricao: "Conselho Gestor, Conselho Fiscal, Conselho de Ex-Presidentes e Diretores Regionais da ABLA – triênio 2024/2026.",
  caminho: "/diretoria",
});

type Pessoa = { nome: string; cidade: string; cargo?: string };

function iniciais(nome: string) {
  return nome.replace(/\(.*\)/, "").split(" ").filter((p) => p.length > 2).map((p) => p[0]).slice(0, 2).join("");
}

function CartaoPessoa({ p, suplente }: { p: Pessoa; suplente?: boolean }) {
  return (
    <li className="flex items-center gap-4 rounded-lg border border-tinta-200 bg-white p-4">
      {/* Fotos: [PENDENTE CLIENTE]. Enquanto isso, iniciais decorativas. */}
      <span aria-hidden="true" className={`grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-lg font-bold ${p.cargo ? "bg-azul-700 text-sol-400" : "bg-azul-50 text-azul-700"}`}>
        {iniciais(p.nome)}
      </span>
      <div className="min-w-0">
        <p className="font-bold text-tinta-900">{p.nome}</p>
        {p.cargo && <p className="text-sm font-semibold text-azul-700">{p.cargo}</p>}
        <p className="text-sm text-tinta-500">{p.cidade}</p>
        {suplente && <p className="mt-1"><Selo tom="cinza">Suplente</Selo></p>}
      </div>
    </li>
  );
}

export default function Diretoria() {
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Diretoria", href: "/diretoria" }]}
        sobretitulo={diretoria.mandato}
        titulo="Diretoria"
        intro={<p>A ABLA é administrada por um Conselho Nacional de empresários associados, eleito a cada três anos, com apoio do Conselho Fiscal, do Conselho de Ex-Presidentes e de diretores regionais em todo o país.</p>}
      />
      <NavSecao secao="Quem Somos" atual="/diretoria" />

      <div className="secao">
        <div className="container-site grid gap-16 [&>*]:min-w-0">
          {diretoria.colegiados.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-t`}>
              <h2 id={`${c.id}-t`} className="text-3xl font-extrabold">{c.titulo}</h2>
              {c.descricao && <p className="mt-2 text-tinta-600">{c.descricao}</p>}
              <h3 className="mt-6 text-lg font-bold">Titulares</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {c.titulares.map((p) => <CartaoPessoa key={p.nome} p={p} />)}
              </ul>
              {c.suplentes.length > 0 && (
                <>
                  <h3 className="mt-6 text-lg font-bold">Suplentes</h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {c.suplentes.map((p) => <CartaoPessoa key={p.nome} p={p} suplente />)}
                  </ul>
                </>
              )}
            </section>
          ))}

          <section id="regionais" aria-labelledby="regionais-t">
            <h2 id="regionais-t" className="text-3xl font-extrabold">Diretores Regionais</h2>
            <p className="mt-2 text-tinta-600">Representantes da ABLA nas regiões do país, apoiados pela equipe de Brasília.</p>
            <ListaRegionais regionais={diretoria.regionais} />
          </section>
        </div>
      </div>
    </>
  );
}
