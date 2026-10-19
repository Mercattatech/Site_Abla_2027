import Image from "next/image";
import Link from "next/link";
import { meta, jsonLdOrganizacao } from "@/lib/seo";
import { artigos, eventosRealizados, noticias, proximosEventos, resumo } from "@/lib/conteudo";
import { dataPorExtenso, intervaloDatas } from "@/lib/site";
import videos from "@/content/videos.json";
import { BotaoLink } from "@/components/ui/Botao";
import { CardArtigo, CardEvento, CardNoticia } from "@/components/ui/Cartoes";
import { Contador } from "@/components/ui/Contador";
import { Depoimento } from "@/components/ui/Depoimento";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { JsonLd } from "@/components/ui/JsonLd";
import { Secao } from "@/components/ui/Secao";
import { VideoYoutube } from "@/components/ui/VideoYoutube";
import { AcessoRapido, BlocoUniabla, FaixaSejaParceiro, OfertasParceiros, Triangulos } from "@/components/blocos/Blocos";

export const revalidate = 86400; // eventos "próximos" x "realizados" recalculados diariamente

export const metadata = {
  ...meta({
    titulo: "ABLA – Associação Brasileira das Locadoras de Automóveis",
    descricao:
      "Desde 1977, a ABLA representa as locadoras de veículos de todo o Brasil: defesa do setor, condições especiais com montadoras, bancos e seguradoras, e assessoria jurídica, fiscal e operacional.",
    caminho: "/",
  }),
  title: { absolute: "ABLA – Associação Brasileira das Locadoras de Automóveis" },
};

const PILARES: { icone: NomeIcone; titulo: string; texto: string; itens: string[]; href: string }[] = [
  {
    icone: "predio",
    titulo: "Representação",
    texto: "Sua locadora tem voz em Brasília e em todos os estados.",
    itens: ["Acompanhamento de leis e projetos que afetam o setor", "Diretorias regionais em todo o país", "Dados oficiais do setor e presença na imprensa"],
    href: "/modernizacao",
  },
  {
    icone: "cifrao",
    titulo: "Negócios e parcerias",
    texto: "Compre, financie e proteja sua frota pagando menos.",
    itens: ["Condições exclusivas com montadoras", "Taxas diferenciadas com bancos parceiros", "Corretoras de seguros e fornecedores do setor"],
    href: "/beneficios",
  },
  {
    icone: "balanca",
    titulo: "Assessoria e conhecimento",
    texto: "Respostas rápidas para o dia a dia da locadora.",
    itens: ["Apoio jurídico, fiscal e operacional", "Atendimento 0800 para associados", "Cursos Uniabla, eventos e conteúdo especializado"],
    href: "/beneficios#servicos",
  },
];

export default function Home() {
  const listaNoticias = noticias().slice(0, 4);
  const listaArtigos = artigos().slice(0, 3);
  const proximos = proximosEventos();
  const realizados = eventosRealizados();
  const [expo, ...outros] = proximos;

  return (
    <>
      <JsonLd dados={jsonLdOrganizacao()} />

      {/* 1. Hero — estático, sem carrossel */}
      <section aria-labelledby="hero-titulo" className="sobre-escuro relative isolate overflow-hidden bg-azul-900 text-white">
        <Triangulos className="absolute -right-48 top-1/2 -z-10 hidden h-[95%] -translate-y-1/2 opacity-40 xl:block 2xl:-right-24" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_left,#0f4a80_0%,transparent_60%)]" aria-hidden="true" />
        <div className="container-site py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-azul-800 px-4 py-1.5 text-sm font-semibold text-sol-300">
              <Icone nome="escudoCheck" tamanho={16} /> Desde 1977, ao lado das locadoras
            </p>
            <h1 id="hero-titulo" className="text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl lg:text-[3.5rem]">
              A ABLA representa as locadoras de veículos de <span className="text-sol-400">todo o Brasil</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-azul-100 md:text-xl">
              Defendemos o setor junto ao governo, negociamos condições melhores para a sua frota e damos o suporte de que a sua locadora precisa para crescer com segurança.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BotaoLink href="/associe-se" tamanho="lg" icone="seta" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: "hero" })}>
                Quero ser associado
              </BotaoLink>
              <BotaoLink href="/area-do-associado" tamanho="lg" variante="contornoClaro" iconeAntes="cadeado" data-track="member_area_click" data-track-params={JSON.stringify({ cta_location: "hero" })}>
                Área do Associado
              </BotaoLink>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-azul-100">
              <span className="flex items-center gap-3">
                <Image src="/marca/selo-iso-9001.png" alt="Certificação ISO 9001" width={116} height={102} className="h-12 w-auto rounded bg-white p-1" />
                Gestão da qualidade certificada
              </span>
              <span className="flex items-center gap-2"><Icone nome="globo" tamanho={18} className="text-sol-400" /> Atuação nos 26 estados e no DF</span>
              <span className="flex items-center gap-2"><Icone nome="pessoas" tamanho={18} className="text-sol-400" /> Locadoras de todos os portes, com os mesmos direitos</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Números do setor */}
      <section aria-labelledby="numeros-titulo" className="border-b border-tinta-200 bg-white">
        <div className="container-site py-12 md:py-16">
          <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h2 id="numeros-titulo" className="text-2xl font-extrabold md:text-3xl">O setor que a ABLA representa</h2>
            <Link href="/setor-de-locacao" className="link inline-flex items-center gap-1 font-semibold">Ver o panorama completo do setor <Icone nome="seta" tamanho={16} /></Link>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Contador valor={1.7} casas={1} formato="{n} mi" rotulo="automóveis e comerciais leves na frota das locadoras" fonte="1.717.848 veículos · ABLA, jan/2026" />
            <Contador valor={37047} rotulo="locadoras de veículos no Brasil" fonte="ABLA, jan/2026" />
            <Contador valor={13} formato="~{n}%" rotulo="da produção nacional de automóveis é comprada pelo setor" fonte="ABLA" />
            <Contador valor={1977} semMilhar rotulo="ano de fundação da ABLA, em São Paulo" fonte="Fundada em 30 de março de 1977" />
          </dl>
        </div>
      </section>

      {/* 3. Por que se associar */}
      <Secao
        id="por-que"
        sobretitulo="Por que se associar"
        titulo="Representação, economia e conhecimento em um só lugar"
        subtitulo="Grandes, médias e pequenas locadoras, franqueadoras, franqueadas ou independentes: todas têm os mesmos direitos e a mesma prioridade."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {PILARES.map((p) => (
            <article key={p.titulo} className="flex flex-col rounded-lg border border-tinta-200 bg-white p-7">
              <span aria-hidden="true" className="mb-5 grid h-14 w-14 place-items-center rounded-lg bg-sol-500 text-azul-900"><Icone nome={p.icone} tamanho={28} /></span>
              <h3 className="text-2xl font-bold">{p.titulo}</h3>
              <p className="mt-2 text-lg text-tinta-700">{p.texto}</p>
              <ul className="mt-5 grid gap-2.5 text-tinta-700">
                {p.itens.map((i) => (
                  <li key={i} className="flex gap-2.5"><Icone nome="check" tamanho={18} className="mt-1 shrink-0 text-azul-600" />{i}</li>
                ))}
              </ul>
              <Link href={p.href} className="link mt-6 inline-flex items-center gap-1 font-semibold">
                Saiba mais<span className="sr-only"> sobre {p.titulo}</span> <Icone nome="seta" tamanho={16} />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-8 rounded-xl bg-tinta-50 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-2xl font-bold">Conheça a ABLA em vídeo</h3>
            <p className="mt-3 text-tinta-700">
              Desde 1977, a ABLA reúne as locadoras em torno de objetivos comuns: defender os direitos do setor, profissionalizar a atividade, divulgá-la à sociedade e combater a concorrência predatória.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BotaoLink href="/associe-se" icone="seta" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: "home_por_que" })}>Quero ser associado</BotaoLink>
              <BotaoLink href="/quem-somos" variante="contorno">Quem somos</BotaoLink>
            </div>
          </div>
          <VideoYoutube id={videos.institucional.youtubeId} titulo={videos.institucional.titulo} secao="institucional" />
        </div>
      </Secao>

      {/* 4. Acesso rápido do associado */}
      <AcessoRapido />

      {/* 5. Fala, Associado! */}
      <Secao
        id="fala-associado"
        sobretitulo="Fala, Associado!"
        titulo="Quem é associado conta como é"
        subtitulo="Locadoras de diferentes portes e regiões falam sobre a experiência com a ABLA."
        acoes={<BotaoLink href="/videos#fala-associado" variante="contorno">Ver os 8 depoimentos</BotaoLink>}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {videos.depoimentos.slice(0, 3).map((d) => <Depoimento key={d.youtubeId} d={d} />)}
        </div>
      </Secao>

      {/* 6. Notícias e artigos */}
      <Secao
        id="noticias"
        tom="cinza"
        sobretitulo="Notícias"
        titulo="O que está acontecendo no setor"
        acoes={<BotaoLink href="/noticias" variante="contorno" icone="seta">Ver mais notícias</BotaoLink>}
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <CardNoticia href={`/noticia/${listaNoticias[0].slug}`} titulo={listaNoticias[0].title} data={listaNoticias[0].date} resumo={resumo(listaNoticias[0].body, 200)} imagem={listaNoticias[0].image} />
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {listaNoticias.slice(1).map((n) => (
              <article key={n.slug} className="group relative flex gap-4 rounded-lg border border-tinta-200 bg-white p-4 shadow-cartao hover:shadow-elevado sm:flex-col lg:flex-row">
                {n.image && (
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-md sm:w-full lg:w-28">
                    <Image src={n.image.src} alt={n.image.alt} fill sizes="(min-width: 1024px) 112px, (min-width: 640px) 33vw, 96px" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-col gap-1.5">
                  <p className="text-sm text-tinta-500"><time dateTime={n.date}>{dataPorExtenso(n.date)}</time></p>
                  <h3 className="text-base font-bold leading-snug md:text-lg">
                    <Link href={`/noticia/${n.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-azul-500">{n.title}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">Artigos</p>
            <h2 className="text-3xl font-extrabold">Opinião de quem faz o setor</h2>
          </div>
          <BotaoLink href="/artigos" variante="contorno" icone="seta">Ver mais artigos</BotaoLink>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {listaArtigos.map((a) => <CardArtigo key={a.slug} href={`/artigo/${a.slug}`} titulo={a.title} data={a.date} autor={a.author.name} cargo={a.author.role} foto={a.image} />)}
        </div>
      </Secao>

      {/* 7. Eventos */}
      <Secao
        id="eventos"
        sobretitulo="Eventos"
        titulo="Encontros que movem a locação"
        subtitulo="Feiras, congressos, talks e cursos para trocar experiências e gerar negócios."
        acoes={<BotaoLink href="/eventos" variante="contorno" icone="seta">Ver todos os eventos</BotaoLink>}
      >
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {expo ? (
            <article className="sobre-escuro grid overflow-hidden rounded-xl bg-azul-900 text-white md:grid-cols-[1.25fr_1fr] lg:grid-cols-1 xl:grid-cols-[1.25fr_1fr]">
              <div className="flex flex-col p-7 md:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-sol-400">{expo.tipo} · {expo.cidade}</p>
                <h3 className="mt-2 text-3xl font-extrabold !text-white">
                  <Link href={`/eventos/${expo.slug}`} className="hover:underline">{expo.titulo}</Link>
                </h3>
                <p className="mt-2 flex items-center gap-2 font-semibold"><Icone nome="calendario" tamanho={18} className="text-sol-400" />
                  <time dateTime={expo.inicio}>{intervaloDatas(expo.inicio, expo.fim)}</time>
                </p>
                <p className="mt-1 flex items-center gap-2"><Icone nome="local" tamanho={18} className="text-sol-400" />{expo.local}</p>
                <p className="mt-4 text-azul-100">{expo.resumo}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <BotaoLink href={expo.inscricao.href} data-track="outbound_click" data-track-params={JSON.stringify({ destination: "EXPO ABLA", link_text: "Inscreva-se" })}>Inscreva-se</BotaoLink>
                  <BotaoLink href={`/eventos/${expo.slug}`} variante="contornoClaro">Ver programação</BotaoLink>
                </div>
              </div>
              {expo.video && (
                <div className="flex flex-col justify-center gap-3 bg-azul-950 p-5">
                  <VideoYoutube id={expo.video.youtubeId} titulo={expo.video.titulo} secao="eventos" />
                  <p className="text-sm text-azul-100">{expo.video.titulo}</p>
                </div>
              )}
            </article>
          ) : null}
          <div className="grid content-start gap-4">
            {outros.map((e) => (
              <CardEvento key={e.slug} href={`/eventos/${e.slug}`} titulo={e.titulo} dataInicio={e.inicio} dataFim={e.fim} local={e.local} tipo={e.tipo} />
            ))}
            {realizados.length > 0 && (
              <div className="rounded-lg border border-tinta-200 p-5">
                <h3 className="text-base font-bold">Eventos realizados</h3>
                <ul className="mt-2 grid gap-1 text-sm">
                  {realizados.slice(0, 3).map((e) => (
                    <li key={e.slug}><Link href={`/eventos/${e.slug}`} className="link">{e.titulo}</Link> <span className="text-tinta-500">({e.inicio.slice(0, 4)})</span></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Secao>

      {/* 8. Ofertas e parceiros */}
      <OfertasParceiros />

      {/* 9. Uniabla */}
      <BlocoUniabla />

      {/* 10. Seja parceiro */}
      <FaixaSejaParceiro />
      {/* 11. Newsletter: bloco "Receba as novidades do setor" no rodapé, logo abaixo */}
    </>
  );
}
