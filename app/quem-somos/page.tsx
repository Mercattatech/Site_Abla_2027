import Link from "next/link";
import { meta } from "@/lib/seo";
import { NAV_PRINCIPAL } from "@/lib/site";
import videos from "@/content/videos.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { VideoYoutube } from "@/components/ui/VideoYoutube";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Quem Somos",
  descricao: "Conheça a ABLA: desde 1977 representando as locadoras de veículos de todo o Brasil. História, atuação, valores, diretoria e onde estamos.",
  caminho: "/quem-somos",
});

const ICONES: Record<string, NomeIcone> = {
  "/historias": "relogio",
  "/modernizacao": "grafico",
  "/grandes-principios": "escudoCheck",
  "/diretoria": "pessoas",
  "/onde-estamos": "local",
  "/codigo-de-conduta": "documento",
};

export default function QuemSomos() {
  const paginas = NAV_PRINCIPAL.find((i) => i.href === "/quem-somos")!.filhos!;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }]}
        sobretitulo="Quem Somos"
        titulo="A associação das locadoras de veículos do Brasil"
        intro={
          <p>
            Fundada em 30 de março de 1977, em São Paulo, a ABLA reúne grandes, médias e pequenas locadoras, sejam franqueadoras, franqueadas ou independentes, com os mesmos direitos e a mesma prioridade nos 26 estados e no Distrito Federal.
          </p>
        }
        lateral={<VideoYoutube id={videos.institucional.youtubeId} titulo={videos.institucional.titulo} secao="quem_somos" />}
      />
      <NavSecao secao="Quem Somos" atual="/quem-somos" />

      <Secao id="proposito" titulo="Nosso propósito" subtitulo={<p>Representar e entregar valor aos associados. Nossa visão: consolidar o segmento como fundamental para a mobilidade.</p>}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Defender os direitos das empresas do setor", "balanca"],
            ["Profissionalizar a atividade", "capelo"],
            ["Divulgar a locação junto à sociedade", "megafone"],
            ["Combater a concorrência predatória", "escudoCheck"],
          ].map(([t, i]) => (
            <li key={t} className="flex items-start gap-3 rounded-lg bg-tinta-50 p-5 font-semibold text-azul-900">
              <Icone nome={i as NomeIcone} className="mt-0.5 shrink-0 text-azul-600" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-tinta-500">Objetivos que motivaram a fundação da ABLA, em 1977.</p>
      </Secao>

      <Secao id="conheca" tom="cinza" titulo="Conheça a ABLA">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginas.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="group flex h-full flex-col rounded-lg border border-tinta-200 bg-white p-6 transition-shadow hover:shadow-elevado">
                <span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-sol-100 text-azul-800 transition-colors group-hover:bg-sol-500">
                  <Icone nome={ICONES[p.href] ?? "info"} tamanho={24} />
                </span>
                <span className="flex items-center gap-2 font-display text-xl font-bold text-azul-900 group-hover:underline">
                  {p.rotulo} <Icone nome="seta" tamanho={18} className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 text-tinta-600">{p.descricao}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Secao>

      <CtaAssociacao local="quem_somos" />
    </>
  );
}
