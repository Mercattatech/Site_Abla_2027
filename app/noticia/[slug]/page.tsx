import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jsonLdArtigo, meta } from "@/lib/seo";
import { metaNoticia, noticia, noticias, resumo, tempoDeLeitura } from "@/lib/conteudo";
import { dataPorExtenso, site } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Compartilhar } from "@/components/conteudo/Compartilhar";
import { CardNoticia, Selo } from "@/components/ui/Cartoes";
import { JsonLd } from "@/components/ui/JsonLd";
import { Blocos } from "@/components/ui/TextoRico";
import { CtaAssociacao } from "@/components/blocos/Blocos";

// URLs atuais preservadas: /noticia/{slug} (inclusive slugs com hífen final, como no site atual).
export const dynamicParams = false;
export function generateStaticParams() {
  return noticias().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/noticia/[slug]">) {
  const n = noticia((await params).slug);
  if (!n) return {};
  const m = metaNoticia(n);
  return meta({ titulo: m.titulo, descricao: m.descricao, caminho: `/noticia/${n.slug}`, imagem: n.image?.src, tipo: "article" });
}

export default async function Noticia({ params }: PageProps<"/noticia/[slug]">) {
  const n = noticia((await params).slug);
  if (!n) notFound();
  const caminho = `/noticia/${n.slug}`;
  const todas = noticias().filter((x) => x.slug !== n.slug);
  const relacionadas = [...todas.filter((x) => x.tema === n.tema), ...todas.filter((x) => x.tema !== n.tema)].slice(0, 3);
  return (
    <>
      <JsonLd dados={jsonLdArtigo({ tipo: "NewsArticle", titulo: n.title, descricao: resumo(n.body, 200), caminho, data: n.date, imagem: n.image?.src })} />
      <article>
        <header className="border-b border-tinta-200 bg-tinta-50">
          <div className="container-site max-w-4xl py-10 md:py-14">
            <Breadcrumb itens={[{ nome: "Notícias", href: "/noticias" }, { nome: n.title, href: caminho }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-tinta-600">
              {n.tema && <Link href={`/noticias?tema=${encodeURIComponent(n.tema)}`}><Selo>{n.tema}</Selo></Link>}
              <time dateTime={n.date}>{dataPorExtenso(n.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{tempoDeLeitura(n.body)} min de leitura</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{n.title}</h1>
          </div>
        </header>
        <div className="container-site max-w-4xl py-10 md:py-14">
          {n.image && (
            <figure className="mb-10 overflow-hidden rounded-xl bg-tinta-50">
              <Image src={n.image.src} alt={n.image.alt} width={n.image.width} height={n.image.height} priority sizes="(min-width: 896px) 832px, 100vw" className="mx-auto h-auto max-h-[32rem] w-auto" />
            </figure>
          )}
          <div className="prosa text-lg text-tinta-800">
            <Blocos blocos={n.body} />
          </div>
          <div className="mt-12 border-t border-tinta-200 pt-6">
            <Compartilhar url={`${site.url}${caminho}`} titulo={n.title} />
          </div>
        </div>
      </article>

      <section aria-labelledby="relacionadas" className="secao bg-tinta-50">
        <div className="container-site">
          <h2 id="relacionadas" className="text-3xl font-extrabold">Notícias relacionadas</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relacionadas.map((r) => <CardNoticia key={r.slug} href={`/noticia/${r.slug}`} titulo={r.title} data={r.date} resumo={resumo(r.body)} imagem={r.image} />)}
          </div>
        </div>
      </section>
      <CtaAssociacao local="noticia" titulo="Ainda não é associado?" />
    </>
  );
}
