import Image from "next/image";
import { meta } from "@/lib/seo";
import inst from "@/content/institucional.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Propósito, valores e qualidade",
  descricao: "Propósito, valores, visão e Política da Qualidade da ABLA, certificada ISO 9001.",
  caminho: "/grandes-principios",
});

export default function Principios() {
  const p = inst.principios;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Propósito, valores e qualidade", href: "/grandes-principios" }]}
        sobretitulo="Grandes princípios"
        titulo="Propósito, valores e qualidade"
        intro={<p>Os princípios que orientam o trabalho da ABLA em favor das locadoras associadas.</p>}
      />
      <NavSecao secao="Quem Somos" atual="/grandes-principios" />

      <Secao id="proposito-visao">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-azul-900 p-8 text-white sobre-escuro">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] !text-sol-400">Propósito transformador de mercado</h2>
            <p className="mt-4 font-display text-3xl font-extrabold leading-tight">{p.proposito}</p>
          </div>
          <div className="rounded-xl bg-sol-500 p-8 text-azul-900">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] !text-azul-900">Visão</h2>
            <p className="mt-4 font-display text-3xl font-extrabold leading-tight">{p.visao}</p>
          </div>
        </div>
      </Secao>

      <Secao id="valores" tom="cinza" titulo="Valores e princípios">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.valores.map((v) => (
            <article key={v.titulo} className="rounded-lg border border-tinta-200 bg-white p-6">
              <span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-sol-100 text-azul-800"><Icone nome={v.icone as NomeIcone} tamanho={24} /></span>
              <h3 className="text-xl font-bold">{v.titulo}</h3>
              <ul className="mt-3 grid gap-2 text-tinta-700">
                {v.itens.map((i) => <li key={i} className="flex gap-2"><Icone nome="check" tamanho={16} className="mt-1.5 shrink-0 text-azul-600" />{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Secao>

      <section id="politica-da-qualidade" aria-labelledby="pq-titulo" className="secao">
        <div className="container-site grid gap-8 md:grid-cols-[auto_1fr] md:items-start">
          <Image src="/marca/selo-iso-9001.png" alt="Certificação ISO 9001 – Sistema de Gestão da Qualidade" width={116} height={102} className="h-28 w-auto" />
          <div>
            <h2 id="pq-titulo" className="text-3xl font-extrabold">Política da Qualidade</h2>
            <p className="mt-4 max-w-[68ch] text-lg text-tinta-700">{p.politicaQualidade}</p>
          </div>
        </div>
      </section>

      <CtaAssociacao local="principios" />
    </>
  );
}
