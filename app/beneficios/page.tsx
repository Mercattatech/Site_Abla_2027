import { meta } from "@/lib/seo";
import beneficios from "@/content/beneficios.json";
import parceiros from "@/content/parceiros.json";
import videos from "@/content/videos.json";
import { noticias, resumo } from "@/lib/conteudo";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { BotaoLink } from "@/components/ui/Botao";
import { CardNoticia, CardParceiro } from "@/components/ui/Cartoes";
import { Depoimento } from "@/components/ui/Depoimento";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Benefícios para locadoras associadas",
  descricao: "Condições exclusivas com montadoras, bancos e corretoras de seguros, assessoria jurídica, fiscal e operacional, 0800 e o sistema de precificação PriceFleet.",
  caminho: "/beneficios",
});

function CtaMeio({ local }: { local: string }) {
  return (
    <div className="mt-12 flex flex-col items-start gap-4 rounded-xl bg-sol-500 p-6 text-azul-900 md:flex-row md:items-center md:justify-between md:p-8">
      <p className="font-display text-2xl font-extrabold">Quer esses benefícios para a sua locadora?</p>
      <BotaoLink href="/associe-se" variante="secundario" tamanho="lg" icone="seta" className="shrink-0" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: local })}>
        Quero ser associado
      </BotaoLink>
    </div>
  );
}

export default function Beneficios() {
  const pricefleet = parceiros.ofertas.find((o) => o.id === "pricefleet")!;
  const serasa = parceiros.ofertas.find((o) => o.id === "serasa")!;
  const outrasOfertas = parceiros.ofertas.filter((o) => !["pricefleet", "serasa"].includes(o.id));
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Benefícios", href: "/beneficios" }]}
        sobretitulo="Benefícios"
        titulo="Economia e suporte para a sua locadora"
        intro={<p>{beneficios.intro}</p>}
        acoes={
          <>
            <BotaoLink href="/associe-se" tamanho="lg" icone="seta" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: "beneficios_topo" })}>Quero ser associado</BotaoLink>
            <BotaoLink href="#servicos" tamanho="lg" variante="contornoClaro">Ver a assessoria</BotaoLink>
          </>
        }
      />

      {/* Índice de âncoras (preserva #seguros #descontos #bancos #servicos #negocios do site atual) */}
      <nav aria-label="Benefícios nesta página" className="border-b border-tinta-200 bg-white">
        <ul className="container-site flex gap-1 overflow-x-auto py-2">
          {[["#descontos", "Montadoras"], ["#bancos", "Bancos"], ["#seguros", "Seguros"], ["#ferramentas", "Ferramentas e serviços"], ["#servicos", "Assessoria"], ["#negocios", "Negócios"]].map(([h, r]) => (
            <li key={h} className="shrink-0"><a href={h} className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold text-azul-800 hover:bg-azul-50">{r}</a></li>
          ))}
        </ul>
      </nav>

      {/* Três pilares */}
      <section aria-labelledby="pilares-t" className="secao">
        <div className="container-site">
          <h2 id="pilares-t" className="text-3xl font-extrabold md:text-4xl">Condições que só a força do setor consegue</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[beneficios.pilares[1], beneficios.pilares[2], beneficios.pilares[0]].map((p) => (
              <article key={p.id} id={p.id} className="flex flex-col rounded-xl border border-tinta-200 bg-white p-7">
                <span aria-hidden="true" className="mb-5 grid h-14 w-14 place-items-center rounded-lg bg-azul-700 text-sol-400"><Icone nome={p.icone as NomeIcone} tamanho={28} /></span>
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">{p.curto}</p>
                <h3 className="mt-1 text-2xl font-bold">{p.titulo}</h3>
                <p className="mt-3 rounded-md bg-sol-50 p-3 font-semibold text-azul-900">{p.argumento}</p>
                <p className="mt-4 text-tinta-700">{p.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ferramentas e serviços */}
      <Secao id="ferramentas" tom="cinza" sobretitulo="Ferramentas e serviços" titulo="Tecnologia para o dia a dia da locadora">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="sobre-escuro flex flex-col rounded-xl bg-azul-900 p-7 text-white md:p-9">
            <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-sol-400">Exclusivo para associados · Acesso gratuito</p>
            <h3 className="mt-2 text-3xl font-extrabold !text-white">{pricefleet.titulo}: PriceFleet / Preço Justo</h3>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {["Automação inteligente", "Reforma tributária atualizada", "Visão da rentabilidade", "Inteligência de dados"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Icone nome="checkCirculo" className="shrink-0 text-sol-400" />{t}</li>
              ))}
            </ul>
            <p className="mt-5 text-azul-100">A assessoria da ABLA orienta os associados sobre o uso do software Preço Justo.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BotaoLink href={site.links.pricefleet} data-track="outbound_click" data-track-params={JSON.stringify({ destination: "PriceFleet", link_text: "Acessar" })}>Acessar o PriceFleet</BotaoLink>
            </div>
          </div>
          <div className="grid gap-6">
            <CardParceiro {...serasa} />
            <div className="rounded-lg border border-tinta-200 bg-white p-6">
              <h3 className="text-xl font-bold">Mais segurança na operação</h3>
              <ul className="mt-4 grid gap-3">
                {parceiros.servicos.filter((s) => s.id !== "serasa").map((s) => (
                  <li key={s.id} className="flex gap-3">
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-azul-50 text-azul-700"><Icone nome={s.icone as NomeIcone} /></span>
                    <span><strong className="block text-tinta-900">{s.titulo}</strong><span className="text-sm text-tinta-600">{s.descricao}</span></span>
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/5511992011110?text=Ol%C3%A1%2C%20quero%20saber%20sobre%20os%20servi%C3%A7os%20da%20ABLA%20para%20locadoras." target="_blank" rel="noopener noreferrer" data-track="contact_click" data-track-params={JSON.stringify({ channel: "whatsapp", purpose: "servicos" })} className="link mt-5 inline-block font-semibold">
                <Icone nome="whatsapp" tamanho={18} className="mr-1 inline-block align-[-3px]" />WhatsApp de serviços: (11) 99201-1110<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </div>
        <CtaMeio local="beneficios_meio" />
      </Secao>

      {/* Assessoria direta */}
      <Secao id="servicos" sobretitulo="Serviços" titulo={beneficios.assessoria.titulo} subtitulo={<p>{beneficios.assessoria.subtitulo}.</p>}>
        <div className="mb-8 flex flex-col gap-4 rounded-xl border-2 border-azul-700 p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-azul-700 text-sol-400"><Icone nome="telefone" tamanho={26} /></span>
            <div>
              <p className="font-display text-3xl font-extrabold text-azul-800"><a href="tel:08007774200" className="hover:underline">0800 777 4200</a></p>
              <p className="text-tinta-700">Canal de atendimento ao associado, ligação gratuita para quem está fora de São Paulo.</p>
            </div>
          </div>
          <p className="text-tinta-700">Em São Paulo: <a href="tel:+551150874100" className="link font-semibold">(11) 5087-4100</a></p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {beneficios.assessoria.grupos.map((g) => (
            <div key={g.titulo} className="rounded-lg border border-tinta-200 bg-white p-6">
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-md bg-sol-100 text-azul-800"><Icone nome={g.icone as NomeIcone} /></span>
                {g.titulo}
              </h3>
              <ul className="mt-4 grid gap-2.5 text-tinta-700">
                {g.itens.map((i) => <li key={i} className="flex gap-2.5"><Icone nome="check" tamanho={18} className="mt-1 shrink-0 text-azul-600" />{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Secao>

      {/* Negócios */}
      <Secao id="negocios" tom="cinza" sobretitulo="Negócios" titulo="Fornecedores com condições diferenciadas" subtitulo={<p>Parcerias comerciais com fornecedores do setor, com prazos e preços diferenciados para associados.</p>}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.negocios.itens.map((n) => (
            <li key={n.titulo} className="flex items-center gap-3 rounded-lg bg-white p-4 font-semibold text-azul-900">
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-azul-50 text-azul-700"><Icone nome={n.icone as NomeIcone} /></span>
              {n.titulo}
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-2xl font-extrabold">Ofertas de parceiros</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {outrasOfertas.map((o) => <CardParceiro key={o.id} {...o} />)}
        </div>
      </Secao>

      {/* Prova social */}
      <Secao id="depoimentos" sobretitulo="Fala, Associado!" titulo="Quem usa, recomenda" acoes={<BotaoLink href="/videos#fala-associado" variante="contorno">Ver todos os depoimentos</BotaoLink>}>
        <div className="grid gap-6 md:grid-cols-3">
          {videos.depoimentos.slice(3, 6).map((d) => <Depoimento key={d.youtubeId} d={d} />)}
        </div>
      </Secao>

      {/* Veja também */}
      <Secao id="veja-tambem" tom="cinza" titulo="Veja também" acoes={<BotaoLink href="/noticias" variante="contorno" icone="seta">Todas as notícias</BotaoLink>}>
        <div className="grid gap-6 md:grid-cols-3">
          {noticias().slice(0, 3).map((n) => <CardNoticia key={n.slug} href={`/noticia/${n.slug}`} titulo={n.title} data={n.date} resumo={resumo(n.body)} imagem={n.image} />)}
        </div>
      </Secao>

      <CtaAssociacao local="beneficios_fim" />
    </>
  );
}
