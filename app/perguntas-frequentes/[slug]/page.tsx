import Link from "next/link";
import { notFound } from "next/navigation";
import { meta } from "@/lib/seo";
import { PERGUNTAS, jsonLdFaq, perguntaPorSlug, respostaTexto, tituloCategoria } from "@/lib/faq";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { JsonLd } from "@/components/ui/JsonLd";
import { Blocos } from "@/components/ui/TextoRico";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const dynamicParams = false;

export function generateStaticParams() {
  return PERGUNTAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/perguntas-frequentes/[slug]">) {
  const { slug } = await params;
  const p = perguntaPorSlug(slug);
  if (!p) return {};
  const texto = `${p.pergunta} ${respostaTexto(p)}`;
  const titulo = p.pergunta.length > 70 ? `${p.pergunta.slice(0, 67).replace(/\s+\S*$/, "")}…` : p.pergunta;
  return meta({
    titulo,
    descricao: texto.length > 155 ? `${texto.slice(0, 152).replace(/\s+\S*$/, "")}…` : texto,
    caminho: `/perguntas-frequentes/${p.slug}`,
  });
}

export default async function Pergunta({ params }: PageProps<"/perguntas-frequentes/[slug]">) {
  const { slug } = await params;
  const p = perguntaPorSlug(slug);
  if (!p) notFound();
  const relacionadas = PERGUNTAS.filter((x) => x.categoria === p.categoria && x.id !== p.id).slice(0, 5);
  return (
    <>
      <JsonLd dados={jsonLdFaq([p])} />
      <CabecalhoPagina
        tom="claro"
        migalhas={[
          { nome: "Contato", href: "/contato" },
          { nome: "Perguntas frequentes", href: "/perguntas-frequentes" },
          { nome: tituloCategoria(p.categoria), href: `/perguntas-frequentes#${p.categoria}` },
        ]}
        sobretitulo={tituloCategoria(p.categoria)}
        titulo={<span className="text-3xl md:text-4xl">{p.pergunta}</span>}
      />
      <div className="secao">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_20rem]">
          <article aria-label="Resposta" className="prosa min-w-0 text-lg text-tinta-800">
            <Blocos blocos={p.resposta} nivelBase={2} />
            <p className="!mt-10 rounded-md bg-tinta-50 p-4 text-sm text-tinta-600">
              Resposta de caráter orientativo. Para analisar o seu caso específico, associados podem consultar a assessoria da ABLA.
            </p>
          </article>
          <aside className="grid content-start gap-6">
            <div className="rounded-lg border border-tinta-200 p-5">
              <h2 className="text-lg font-bold">Mais sobre {tituloCategoria(p.categoria).toLowerCase()}</h2>
              <ul className="mt-3 grid gap-3">
                {relacionadas.map((r) => (
                  <li key={r.id}><Link href={`/perguntas-frequentes/${r.slug}`} className="link text-sm">{r.pergunta}</Link></li>
                ))}
              </ul>
              <Link href="/perguntas-frequentes" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-azul-700 hover:underline">
                <Icone nome="setaEsq" tamanho={14} /> Todas as perguntas
              </Link>
            </div>
            <div className="rounded-lg bg-azul-50 p-5">
              <h2 className="text-lg font-bold">Ainda com dúvida?</h2>
              <p className="mt-1 text-sm text-tinta-700">Assessoria ao associado: <a href="tel:08007774200" className="link font-semibold">0800 777 4200</a> (fora de SP).</p>
              <BotaoLink href="/contato?assunto=assessoria" variante="secundario" tamanho="sm" className="mt-4">Enviar pergunta</BotaoLink>
            </div>
          </aside>
        </div>
      </div>
      <CtaAssociacao local="faq_detalhe" titulo="Tenha a assessoria da ABLA ao seu lado" texto="Associados contam com apoio jurídico, fiscal e operacional para resolver casos como este, além de condições especiais com montadoras, bancos e seguradoras." />
    </>
  );
}
