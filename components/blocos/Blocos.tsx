import Image from "next/image";
import Link from "next/link";
import parceiros from "@/content/parceiros.json";
import { site } from "@/lib/site";
import { BotaoLink } from "@/components/ui/Botao";
import { CardParceiro } from "@/components/ui/Cartoes";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

/** Chamada de conversão reutilizada no fim de páginas e conteúdos ("Ainda não é associado?"). */
export function CtaAssociacao({ local, titulo = "Sua locadora mais forte, com a ABLA ao lado", texto }: { local: string; titulo?: string; texto?: string }) {
  return (
    <section aria-labelledby={`cta-${local}`} className="sobre-escuro relative overflow-hidden bg-azul-900 text-white">
      <Triangulos className="absolute -right-16 top-1/2 hidden h-[130%] -translate-y-1/2 opacity-60 md:block" />
      <div className="container-site relative py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 id={`cta-${local}`} className="text-3xl font-extrabold !text-white md:text-4xl">{titulo}</h2>
          <p className="mt-4 text-lg text-azul-100">
            {texto ?? "Assessoria jurídica, fiscal e operacional, condições especiais com montadoras, bancos e seguradoras e representação do setor em todo o Brasil."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotaoLink href="/associe-se" tamanho="lg" icone="seta" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: local })}>
              Quero ser associado
            </BotaoLink>
            <BotaoLink href="/contato?assunto=associacao" tamanho="lg" variante="contornoClaro">Falar com o relacionamento</BotaoLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Motivo gráfico decorativo derivado do triângulo da marca. */
export function Triangulos({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true" focusable="false" className={className}>
      <path d="M300 60 L540 480 L60 480 Z" fill="none" stroke="#ffc300" strokeWidth="28" strokeLinejoin="round" opacity="0.9" />
      <path d="M300 230 L400 405 L200 405 Z" fill="none" stroke="#ffc300" strokeWidth="18" strokeLinejoin="round" opacity="0.5" />
      <path d="M20 540 Q300 430 590 560" fill="none" stroke="#ffc300" strokeWidth="20" opacity="0.45" />
      <path d="M90 585 Q320 500 600 600" fill="none" stroke="#255d96" strokeWidth="14" opacity="0.8" />
    </svg>
  );
}

/** Ofertas de parceiros + serviços para locadoras (antes eram banners-imagem). */
export function OfertasParceiros({ titulo = "Ofertas e soluções para locadoras", nivel = "h2", id = "ofertas", tom = "cinza" }: { titulo?: string; nivel?: "h2" | "h3"; id?: string; tom?: "cinza" | "branco" }) {
  return (
    <Secao
      id={id}
      tom={tom}
      nivel={nivel}
      sobretitulo="Parceiros e serviços"
      titulo={titulo}
      subtitulo="Condições negociadas pela ABLA com empresas que conhecem o setor de locação."
      acoes={<BotaoLink href="/beneficios" variante="contorno">Ver todos os benefícios</BotaoLink>}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {parceiros.ofertas.map((o) => <CardParceiro key={o.id} {...o} />)}
        <div className="flex flex-col rounded-lg border-2 border-dashed border-azul-300 bg-azul-50 p-6">
          <h3 className="text-xl font-bold">Serviços para o dia a dia da locadora</h3>
          <p className="mt-2 text-tinta-700">Soluções que tornam a operação mais segura, ágil e eficiente:</p>
          <ul className="mt-4 grid gap-3">
            {parceiros.servicos.map((s) => (
              <li key={s.id} className="flex items-center gap-3 font-semibold text-azul-900">
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white text-azul-700"><Icone nome={s.icone as NomeIcone} tamanho={18} /></span>
                {s.titulo}
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/5511992011110?text=Ol%C3%A1%2C%20quero%20saber%20sobre%20os%20servi%C3%A7os%20da%20ABLA%20para%20locadoras."
            target="_blank"
            rel="noopener noreferrer"
            data-track="contact_click"
            data-track-params={JSON.stringify({ channel: "whatsapp", purpose: "servicos" })}
            className="link mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold"
          >
            <Icone nome="whatsapp" tamanho={18} /> WhatsApp de serviços: (11) 99201-1110<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </Secao>
  );
}

/** Chamada da Uniabla (capacitação). */
export function BlocoUniabla({ nivel = "h2" }: { nivel?: "h2" | "h3" }) {
  const H = nivel;
  return (
    <section aria-labelledby="uniabla-titulo" className="bg-sol-500 text-azul-900">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:items-center md:py-20">
        <div>
          <Image src="/marca/logo-uniabla.png" alt="Uniabla" width={843} height={185} className="h-10 w-auto" />
          <H id="uniabla-titulo" className="mt-6 text-3xl font-extrabold md:text-4xl">Capacitar é investir no crescimento da sua locadora</H>
          <p className="mt-4 text-lg">
            A Uniabla é a universidade corporativa da ABLA, com cursos 100% voltados para locadoras de veículos, incluindo a parceria com o SEST/SENAT.
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-cartao md:p-8">
          <ul className="grid gap-3 text-lg font-semibold">
            {["Explore cursos de qualidade", "Escolha o melhor ensino", "Profissionalize sua equipe"].map((t) => (
              <li key={t} className="flex items-center gap-3"><Icone nome="checkCirculo" className="shrink-0 text-azul-600" />{t}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <BotaoLink href={site.links.uniabla} variante="secundario" data-track="outbound_click" data-track-params={JSON.stringify({ destination: "Uniabla", link_text: "Conhecer os cursos" })}>Conhecer os cursos da Uniabla</BotaoLink>
            <a
              href="https://wa.me/5511934297652?text=Ol%C3%A1%2C%20quero%20saber%20sobre%20os%20cursos%20da%20Uniabla."
              target="_blank"
              rel="noopener noreferrer"
              data-track="contact_click"
              data-track-params={JSON.stringify({ channel: "whatsapp", purpose: "uniabla" })}
              className="inline-flex items-center justify-center gap-2 font-semibold text-azul-700 underline underline-offset-4"
            >
              <Icone nome="whatsapp" tamanho={18} /> Tirar dúvidas no WhatsApp da Uniabla: (11) 93429-7652<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Faixa para parceiros e fornecedores (público 4). */
export function FaixaSejaParceiro() {
  return (
    <section aria-labelledby="parceiro-titulo" className="border-y border-tinta-200 bg-white">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-azul-700 text-sol-400"><Icone nome="aperto" tamanho={28} /></span>
          <div>
            <h2 id="parceiro-titulo" className="text-2xl font-extrabold">Seja parceiro da ABLA</h2>
            <p className="mt-1 max-w-2xl text-tinta-600">
              Montadoras, bancos, seguradoras e fornecedores: conecte sua marca às locadoras de veículos de todo o Brasil.
            </p>
          </div>
        </div>
        <BotaoLink href="/seja-parceiro" variante="secundario" icone="seta" className="shrink-0">Quero ser parceiro</BotaoLink>
      </div>
    </section>
  );
}

type Atalho = { icone: NomeIcone; titulo: string; texto: string; href: string; externo?: boolean };

const ATALHOS: Atalho[] = [
  { icone: "cadeado", titulo: "Área do Associado", texto: "Convênios, tabelas de desconto e atualização de cadastro.", href: "/area-do-associado" },
  { icone: "cifrao", titulo: "PriceFleet – Preço Justo", texto: "Sistema de precificação gratuito para associados.", href: site.links.pricefleet, externo: true },
  { icone: "capelo", titulo: "Uniabla", texto: "Cursos para gestores e equipes de locadoras.", href: site.links.uniabla, externo: true },
  { icone: "livro", titulo: "Perguntas frequentes", texto: "Multas, IPVA, contratos e tributos: 50 respostas.", href: "/perguntas-frequentes" },
  { icone: "telefone", titulo: "0800 777 4200", texto: "Assessoria ao associado, ligação gratuita fora de SP.", href: "tel:08007774200" },
];

/** Atalhos do associado (público 2). */
export function AcessoRapido({ nivel = "h2" }: { nivel?: "h2" | "h3" }) {
  return (
    <Secao id="acesso-rapido" tom="cinza" nivel={nivel} sobretitulo="Para associados" titulo="Acesso rápido" subtitulo="O que o associado mais procura, a um clique.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ATALHOS.map((a) => (
          <li key={a.titulo}>
            <Link
              href={a.href}
              {...(a.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...(a.href === "/area-do-associado" ? { "data-track": "member_area_click", "data-track-params": JSON.stringify({ cta_location: "acesso_rapido" }) } : {})}
              {...(a.href.startsWith("tel:") ? { "data-track": "contact_click", "data-track-params": JSON.stringify({ channel: "phone", purpose: "assessoria" }) } : {})}
              className="group flex h-full flex-col rounded-lg border border-tinta-200 bg-white p-5 transition-shadow hover:shadow-elevado"
            >
              <span aria-hidden="true" className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-azul-700 text-white transition-colors group-hover:bg-sol-500 group-hover:text-azul-900">
                <Icone nome={a.icone} />
              </span>
              <span className="flex items-center gap-1 font-display text-lg font-bold text-azul-900 group-hover:underline">
                {a.titulo}
                {a.externo && <><Icone nome="externo" tamanho={14} /><span className="sr-only"> (abre em nova aba)</span></>}
              </span>
              <span className="mt-1 text-sm text-tinta-600">{a.texto}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
