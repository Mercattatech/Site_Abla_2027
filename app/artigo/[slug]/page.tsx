import Image from "next/image";
import { notFound } from "next/navigation";
import { jsonLdArtigo, meta } from "@/lib/seo";
import { artigo, artigos, resumo, tempoDeLeitura } from "@/lib/conteudo";
import { dataPorExtenso, site } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Compartilhar } from "@/components/conteudo/Compartilhar";
import { CardArtigo } from "@/components/ui/Cartoes";
import { JsonLd } from "@/components/ui/JsonLd";
import { Blocos } from "@/components/ui/TextoRico";
import { CtaAssociacao } from "@/components/blocos/Blocos";

// URLs atuais preservadas: /artigo/{slug}.
export const dynamicParams = false;
export function generateStaticParams() {
  return artigos().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artigo/[slug]">) {
  const a = artigo((await params).slug);
  if (!a) return {};
  return meta({ titulo: `${a.title} – ${a.author.name}`, descricao: `Artigo de ${a.author.name}: ${resumo(a.body, 125)}`, caminho: `/artigo/${a.slug}`, imagem: a.image?.src, tipo: "article" });
}

export default async function Artigo({ params }: PageProps<"/artigo/[slug]">) {
  const a = artigo((await params).slug);
  if (!a) notFound();
  const caminho = `/artigo/${a.slug}`;
  const outros = artigos().filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd dados={jsonLdArtigo({ tipo: "Article", titulo: a.title, descricao: resumo(a.body, 200), caminho, data: a.date, imagem: a.image?.src, autor: { nome: a.author.name, cargo: a.author.role } })} />
      <article>
        <header className="border-b border-tinta-200 bg-tinta-50">
          <div className="container-site max-w-4xl py-10 md:py-14">
            <Breadcrumb itens={[{ nome: "Notícias", href: "/noticias" }, { nome: "Artigos", href: "/artigos" }, { nome: a.title, href: caminho }]} />
            <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">Artigo</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight md:text-5xl">{a.title}</h1>
            <div className="mt-6 flex items-center gap-4">
              {a.image && <Image src={a.image.src} alt={a.image.alt} width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top" />}
              <div>
                <p className="font-semibold text-tinta-900">Por {a.author.name}</p>
                <p className="text-sm text-tinta-600"><time dateTime={a.date}>{dataPorExtenso(a.date)}</time> · {tempoDeLeitura(a.body)} min de leitura</p>
              </div>
            </div>
          </div>
        </header>
        <div className="container-site max-w-4xl py-10 md:py-14">
          <div className="prosa text-lg text-tinta-800">
            <Blocos blocos={a.body} />
          </div>
          {a.authorBio && (
            <aside aria-label="Sobre o autor" className="mt-12 flex gap-5 rounded-xl bg-azul-50 p-6">
              {a.image && <Image src={a.image.src} alt="" width={96} height={96} className="hidden h-24 w-24 shrink-0 rounded-full object-cover object-top sm:block" />}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">Sobre o autor</p>
                <p className="mt-1 text-xl font-bold text-azul-900">{a.author.name}</p>
                <p className="mt-1 text-tinta-700">{a.authorBio}</p>
              </div>
            </aside>
          )}
          <div className="mt-10 border-t border-tinta-200 pt-6">
            <Compartilhar url={`${site.url}${caminho}`} titulo={a.title} />
          </div>
        </div>
      </article>

      <section aria-labelledby="mais-artigos" className="secao bg-tinta-50">
        <div className="container-site">
          <h2 id="mais-artigos" className="text-3xl font-extrabold">Outros artigos</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {outros.map((o) => <CardArtigo key={o.slug} href={`/artigo/${o.slug}`} titulo={o.title} data={o.date} autor={o.author.name} cargo={o.author.role} foto={o.image} />)}
          </div>
        </div>
      </section>
      <CtaAssociacao local="artigo" titulo="Ainda não é associado?" />
    </>
  );
}
