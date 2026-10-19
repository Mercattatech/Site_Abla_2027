import Link from "next/link";
import { meta } from "@/lib/seo";
import setor from "@/content/setor.json";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { GraficoBarras, GraficoFaixas, GraficoParticao } from "@/components/graficos/Graficos";
import { Contador } from "@/components/ui/Contador";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Setor de locação de veículos: números e panorama",
  descricao: "1.717.848 veículos e 37.047 locadoras no Brasil (jan/2026). Divisão entre GTF e RAC, tipos de locadora e o potencial de crescimento da locação.",
  caminho: "/setor-de-locacao",
});

const fmt = (n: number) => n.toLocaleString("pt-BR");

export default function SetorDeLocacao() {
  const { frota, locadoras, cultura } = setor;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Setor de Locação", href: "/setor-de-locacao" }]}
        sobretitulo="Setor de Locação"
        titulo="O setor de locação de veículos no Brasil"
        intro={<p>{setor.definicao}</p>}
      />
      <NavSecao secao="Setor de Locação" atual="/setor-de-locacao" />

      <section aria-labelledby="numeros-t" className="border-b border-tinta-200 bg-white">
        <div className="container-site py-12">
          <h2 id="numeros-t" className="sr-only">Números do setor</h2>
          <dl className="grid gap-8 md:grid-cols-3">
            <Contador valor={frota.total} rotulo={`${frota.descricao} na frota das locadoras`} fonte={setor.fonteNumeros} />
            <Contador valor={locadoras.total} rotulo="locadoras de veículos no Brasil" fonte={setor.fonteNumeros} />
            <Contador valor={13} formato="~{n}%" rotulo="da produção nacional de automóveis é comprada pelo setor" fonte="ABLA" />
          </dl>
        </div>
      </section>

      <Secao id="frota" titulo="O tamanho da frota do setor" subtitulo={<p>Total de {fmt(frota.total)} {frota.descricao} ({setor.fonteNumeros.replace("ABLA, ", "")}), divididos nas seguintes proporções:</p>}>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <GraficoParticao id="graf-frota" titulo="Frota por segmento de locação" fonte={setor.fonteNumeros} partes={frota.partes} />
          <div className="grid gap-4">
            {frota.partes.map((p) => (
              <div key={p.id} className="rounded-lg bg-tinta-50 p-5">
                <h3 className="text-lg font-bold">{p.percentual}% no {p.sigla} – {p.nome}</h3>
                <p className="mt-1 text-tinta-700">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </Secao>

      <Secao id="locadoras" tom="cinza" titulo="Quantas locadoras de veículos há no Brasil" subtitulo={<p>Total de {fmt(locadoras.total)} locadoras de veículos ({setor.fonteNumeros.replace("ABLA, ", "")}):</p>}>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <GraficoBarras id="graf-locadoras" titulo="Locadoras por tipo de locação" fonte={setor.fonteNumeros} unidade="locadoras" itens={locadoras.tipos} />
          <ul className="grid gap-3">
            {locadoras.tipos.map((t) => (
              <li key={t.rotulo} className="rounded-lg bg-white p-5">
                <strong className="font-display text-2xl text-azul-800">{fmt(t.valor)}</strong> <span className="text-tinta-700">{t.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </Secao>

      <Secao id="cultura" titulo="A cultura da locação de veículos" subtitulo={<p>{cultura.texto1}</p>}>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <GraficoFaixas id="graf-cultura" titulo="Empresas privadas com frota terceirizada" fonte="ABLA" itens={cultura.faixas} />
          <div className="rounded-xl bg-azul-900 p-7 text-white sobre-escuro">
            <Icone nome="grafico" tamanho={32} className="text-sol-400" />
            <p className="mt-4 text-xl font-semibold">Potencial para crescer</p>
            <p className="mt-2 text-azul-100">{cultura.texto2}</p>
          </div>
        </div>
      </Secao>

      <Secao id="abrir" tom="cinza" sobretitulo="Para quem quer empreender" titulo="Quer abrir uma locadora?" subtitulo={<p>{setor.abrir.sebrae}</p>}>
        <div className="grid gap-6 md:grid-cols-3">
          <a href={site.links.sebrae} target="_blank" rel="noopener noreferrer" className="group rounded-lg border border-tinta-200 bg-white p-6 hover:shadow-elevado">
            <Icone nome="predio" tamanho={28} className="text-azul-600" />
            <span className="mt-3 flex items-center gap-1 font-display text-xl font-bold text-azul-900 group-hover:underline">SEBRAE <Icone nome="externo" tamanho={16} /></span>
            <span className="mt-1 block text-tinta-600">{setor.abrir.sebrae2}</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={site.links.uniablaSestSenat} target="_blank" rel="noopener noreferrer" className="group rounded-lg border border-tinta-200 bg-white p-6 hover:shadow-elevado">
            <Icone nome="capelo" tamanho={28} className="text-azul-600" />
            <span className="mt-3 flex items-center gap-1 font-display text-xl font-bold text-azul-900 group-hover:underline">Cursos SEST/SENAT <Icone nome="externo" tamanho={16} /></span>
            <span className="mt-1 block text-tinta-600">{setor.abrir.sestSenat}</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link href="/como-abrir-uma-locadora" className="group rounded-lg bg-azul-700 p-6 text-white hover:bg-azul-600">
            <Icone nome="livro" tamanho={28} className="text-sol-400" />
            <span className="mt-3 flex items-center gap-1 font-display text-xl font-bold group-hover:underline">Guia: como abrir uma locadora <Icone nome="seta" tamanho={16} /></span>
            <span className="mt-1 block text-azul-100">Atividade, legislação, cursos, Uniabla e a filiação provisória da ABLA.</span>
          </Link>
        </div>
        <p className="mt-8 text-tinta-700">
          Os números do setor são reunidos no <Link href="/anuario" className="link font-semibold">Anuário ABLA</Link>, a principal fonte de dados sobre a locação de veículos no país.
        </p>
      </Secao>

      <CtaAssociacao local="setor" />
    </>
  );
}
