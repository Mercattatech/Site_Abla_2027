import Link from "next/link";
import { meta } from "@/lib/seo";
import setor from "@/content/setor.json";
import { perguntaPorSlug } from "@/lib/faq";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Blocos } from "@/components/ui/TextoRico";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";

export const metadata = meta({
  titulo: "Anuário ABLA – dados do setor de locação de veículos",
  descricao: "O Anuário Brasileiro do Setor de Locação de Veículos reúne os números do mercado geral de locação no Brasil: frota, locadoras, faturamento e investimentos.",
  caminho: "/anuario",
});

export default function Anuario() {
  const a = setor.anuario;
  const abrangencia = perguntaPorSlug("abrangencia-dos-dados-do-anuario-abla")!;
  const numero = perguntaPorSlug("numero-de-locadoras-no-brasil")!;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Setor de Locação", href: "/setor-de-locacao" }, { nome: "Anuário ABLA", href: "/anuario" }]}
        sobretitulo={a.edicaoAtual}
        titulo="Anuário ABLA"
        intro={<p>O Anuário Brasileiro do Setor de Locação de Veículos é a principal fonte de números sobre a locação no país, usada por locadoras, imprensa, governo e mercado.</p>}
        acoes={
          a.pdf ? (
            <BotaoLink href={a.pdf} iconeAntes="download" data-track="file_download" data-track-params={JSON.stringify({ file_name: "anuario-abla.pdf" })}>Baixar o {a.edicaoAtual}</BotaoLink>
          ) : (
            <BotaoLink href="/imprensa" variante="contornoClaro" icone="seta">Imprensa: solicite os dados</BotaoLink>
          )
        }
      />
      <NavSecao secao="Setor de Locação" atual="/anuario" />
      <div className="secao">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid content-start gap-8">
            <section aria-labelledby="abrangencia">
              <h2 id="abrangencia" className="text-2xl font-extrabold">O que o Anuário mede</h2>
              <div className="prosa mt-3 text-tinta-700"><Blocos blocos={abrangencia.resposta} nivelBase={3} /></div>
            </section>
            <section aria-labelledby="numero">
              <h2 id="numero" className="text-2xl font-extrabold">Quantas locadoras existem no Brasil?</h2>
              <div className="prosa mt-3 text-tinta-700"><Blocos blocos={numero.resposta} nivelBase={3} /></div>
              <p className="mt-3"><Link href="/setor-de-locacao" className="link font-semibold">Veja os números mais recentes no panorama do setor</Link></p>
            </section>
            {!a.pdf && (
              <div className="flex gap-4 rounded-lg border-l-4 border-azul-600 bg-azul-50 p-5">
                <Icone nome="documento" tamanho={26} className="shrink-0 text-azul-700" />
                <p className="text-tinta-700">
                  O arquivo do Anuário será disponibilizado para download nesta página. Jornalistas podem pedir dados à <Link href="/imprensa" className="link font-semibold">assessoria de imprensa</Link>; associados, pelo e-mail <a href="mailto:abla@abla.com.br?subject=Anu%C3%A1rio%20ABLA" className="link font-semibold">abla@abla.com.br</a>.
                </p>
              </div>
            )}
          </div>
          <aside aria-label="Destaques da edição atual" className="grid content-start gap-4">
            {a.destaques.map((d) => (
              <div key={d.rotulo} className="rounded-xl bg-azul-900 p-7 text-white sobre-escuro">
                <p className="font-display text-4xl font-extrabold text-sol-400">{d.valor}</p>
                <p className="mt-2 text-lg">{d.rotulo}</p>
                <p className="mt-3 text-xs text-azul-200">Fonte: {d.fonte}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </>
  );
}
