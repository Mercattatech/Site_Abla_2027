import Link from "next/link";
import { notFound } from "next/navigation";
import { jsonLdEvento, meta } from "@/lib/seo";
import { encerrado, evento, eventos, noticia } from "@/lib/conteudo";
import { intervaloDatas } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { BotaoLink } from "@/components/ui/Botao";
import { Selo } from "@/components/ui/Cartoes";
import { Icone } from "@/components/ui/Icone";
import { JsonLd } from "@/components/ui/JsonLd";
import { Blocos, type Bloco } from "@/components/ui/TextoRico";
import { VideoYoutube } from "@/components/ui/VideoYoutube";

export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() {
  return eventos().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eventos/[slug]">) {
  const e = evento((await params).slug);
  if (!e) return {};
  return meta({ titulo: `${e.titulo} – ${intervaloDatas(e.inicio, e.fim)}`, descricao: e.resumo.length > 160 ? `${e.resumo.slice(0, 157).replace(/\s+\S*$/, "")}…` : e.resumo, caminho: `/eventos/${e.slug}` });
}

export default async function Evento({ params }: PageProps<"/eventos/[slug]">) {
  const e = evento((await params).slug);
  if (!e) notFound();
  const fim = encerrado(e);
  const caminho = `/eventos/${e.slug}`;
  const relacionada = e.noticiaRelacionada ? noticia(e.noticiaRelacionada) : undefined;
  return (
    <>
      <JsonLd dados={jsonLdEvento({ nome: e.titulo, descricao: e.resumo, inicio: e.inicio, fim: e.fim, local: e.local, cidade: e.cidade, endereco: e.endereco, caminho, inscricao: e.inscricao.href, organizador: e.organizador, encerrado: fim })} />
      <CabecalhoPagina
        migalhas={[{ nome: "Notícias", href: "/noticias" }, { nome: "Eventos", href: "/eventos" }, { nome: e.titulo, href: caminho }]}
        sobretitulo={e.tipo}
        titulo={e.titulo}
        intro={<p>{e.resumo}</p>}
        acoes={
          fim ? (
            <p className="flex items-center gap-2 rounded-md bg-azul-800 px-4 py-3 text-azul-100"><Icone nome="info" /> Evento realizado.</p>
          ) : (
            <BotaoLink href={e.inscricao.href} tamanho="lg" data-track="outbound_click" data-track-params={JSON.stringify({ destination: e.inscricao.plataforma, link_text: "Inscrição: " + e.titulo })}>
              {e.inscricao.rotulo}
            </BotaoLink>
          )
        }
      />
      <div className="secao">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="grid content-start gap-10">
            {e.descricao.length > 0 && <div className="prosa text-lg text-tinta-800"><Blocos blocos={e.descricao as Bloco[]} /></div>}
            {e.programacao.length > 0 && (
              <section aria-labelledby="programacao">
                <h2 id="programacao" className="text-2xl font-extrabold">Programação: temas em destaque</h2>
                <ul className="mt-4 grid gap-3">
                  {e.programacao.map((p) => <li key={p} className="flex gap-3 rounded-lg bg-tinta-50 p-4"><Icone nome="check" className="mt-0.5 shrink-0 text-azul-600" />{p}</li>)}
                </ul>
              </section>
            )}
            {e.numerosEdicaoAnterior && (
              <section aria-labelledby="edicao-anterior">
                <h2 id="edicao-anterior" className="text-2xl font-extrabold">A edição anterior em números</h2>
                <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {e.numerosEdicaoAnterior.map((n) => (
                    <div key={n.rotulo} className="flex flex-col rounded-lg border border-tinta-200 p-4">
                      <dt className="order-2 text-sm text-tinta-600">{n.rotulo}</dt>
                      <dd className="order-1 font-display text-3xl font-extrabold text-azul-700">{n.valor}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {e.video && (
              <section aria-labelledby="video-evento">
                <h2 id="video-evento" className="text-2xl font-extrabold">{e.video.titulo}</h2>
                <VideoYoutube id={e.video.youtubeId} titulo={e.video.titulo} secao="evento" className="mt-4" />
              </section>
            )}
            {e.descricao.length === 0 && e.programacao.length === 0 && (
              <p className="rounded-lg bg-azul-50 p-5 text-tinta-700">Programação, local exato, horários e valores estão na página de inscrição do evento.</p>
            )}
          </div>

          <aside className="grid content-start gap-5">
            <div className="rounded-xl border border-tinta-200 p-6">
              <h2 className="text-lg font-bold">Informações</h2>
              <dl className="mt-4 grid gap-4 text-sm">
                <div><dt className="flex items-center gap-2 font-semibold text-tinta-900"><Icone nome="calendario" tamanho={16} className="text-azul-600" />Data</dt><dd className="mt-1 text-tinta-700"><time dateTime={e.inicio}>{intervaloDatas(e.inicio, e.fim)}</time></dd></div>
                <div><dt className="flex items-center gap-2 font-semibold text-tinta-900"><Icone nome="local" tamanho={16} className="text-azul-600" />Local</dt><dd className="mt-1 text-tinta-700">{e.local}{e.local !== e.cidade && <>, {e.cidade}</>}{e.endereco && <span className="block">{e.endereco}</span>}</dd></div>
                <div><dt className="flex items-center gap-2 font-semibold text-tinta-900"><Icone nome="pessoas" tamanho={16} className="text-azul-600" />Organização</dt><dd className="mt-1 text-tinta-700">{e.organizador}</dd></div>
                <div><dt className="flex items-center gap-2 font-semibold text-tinta-900"><Icone nome="link" tamanho={16} className="text-azul-600" />Inscrição</dt><dd className="mt-1 text-tinta-700">{e.inscricao.plataforma}</dd></div>
              </dl>
              {fim ? (
                <a href={e.inscricao.href} target="_blank" rel="noopener noreferrer" className="link mt-5 inline-block text-sm font-semibold">{e.inscricao.rotulo}<span className="sr-only"> (abre em nova aba)</span></a>
              ) : (
                <BotaoLink href={e.inscricao.href} className="mt-5 w-full" data-track="outbound_click" data-track-params={JSON.stringify({ destination: e.inscricao.plataforma, link_text: "Inscrição lateral" })}>Fazer inscrição</BotaoLink>
              )}
            </div>
            {e.expositores && (
              <div className="rounded-xl bg-tinta-50 p-6">
                <h2 className="text-lg font-bold">Expositores confirmados</h2>
                <ul className="mt-3 grid gap-2 text-sm">{e.expositores.map((x) => <li key={x.nome}><strong>{x.nome}</strong>: {x.detalhe}</li>)}</ul>
              </div>
            )}
            {relacionada && (
              <div className="rounded-xl bg-tinta-50 p-6">
                <h2 className="text-lg font-bold">Leia também</h2>
                <Link href={`/noticia/${relacionada.slug}`} className="link mt-2 block">{relacionada.title}</Link>
              </div>
            )}
            <div className="flex flex-wrap gap-2"><Selo>{e.tipo}</Selo>{fim && <Selo tom="cinza">Realizado</Selo>}</div>
          </aside>
        </div>
      </div>
    </>
  );
}
