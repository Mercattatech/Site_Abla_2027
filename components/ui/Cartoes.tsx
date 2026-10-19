import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn, dataCurta, dataPorExtenso, ehExterno } from "@/lib/site";
import { Icone, type NomeIcone } from "./Icone";

// Padrão de card acessível: o link principal fica no título e um pseudo-elemento
// estende a área clicável ao card inteiro (um único ponto de tabulação por card).
const CARD = "group relative flex h-full flex-col overflow-hidden rounded-lg border border-tinta-200 bg-white shadow-cartao transition-shadow hover:shadow-elevado focus-within:shadow-elevado";
const ESTICA = "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-azul-500 focus-visible:after:rounded-lg";

export function Selo({ children, tom = "azul" }: { children: ReactNode; tom?: "azul" | "sol" | "cinza" | "verde" }) {
  const tons = {
    azul: "bg-azul-50 text-azul-700",
    sol: "bg-sol-50 text-sol-800 ring-1 ring-inset ring-sol-300",
    cinza: "bg-tinta-100 text-tinta-700",
    verde: "bg-sucesso-50 text-sucesso-700",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-semibold", tons[tom])}>{children}</span>;
}

type CardNoticiaProps = {
  href: string;
  titulo: string;
  data: string;
  resumo?: string;
  imagem?: { src: string; alt: string; width: number; height: number };
  destaque?: boolean;
  nivel?: "h2" | "h3";
};

export function CardNoticia({ href, titulo, data, resumo, imagem, destaque, nivel = "h3" }: CardNoticiaProps) {
  const H = nivel;
  return (
    <article className={cn(CARD, destaque && "md:flex-row")}>
      <div className={cn("relative aspect-[486/430] w-full overflow-hidden bg-azul-50", destaque && "md:aspect-auto md:w-1/2")}>
        {imagem ? (
          <Image src={imagem.src} alt={imagem.alt} fill sizes={destaque ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
        ) : (
          <MarcaPadrao />
        )}
      </div>
      <div className={cn("flex flex-1 flex-col gap-3 p-5", destaque && "md:justify-center md:p-8")}>
        <p className="text-sm text-tinta-500">
          <time dateTime={data}>{dataPorExtenso(data)}</time>
        </p>
        <H className={cn("font-bold leading-snug", destaque ? "text-2xl md:text-3xl" : "text-lg")}>
          <Link href={href} className={cn(ESTICA, "hover:underline decoration-2 underline-offset-4")}>{titulo}</Link>
        </H>
        {resumo && <p className={cn("text-tinta-600", destaque ? "text-base" : "text-sm line-clamp-3")}>{resumo}</p>}
      </div>
    </article>
  );
}

/** Placeholder visual quando a notícia não tem imagem (padrão gráfico da marca, decorativo). */
export function MarcaPadrao() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-azul-800">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <path d="M200 40 L320 250 L80 250 Z" fill="none" stroke="#ffc300" strokeOpacity="0.55" strokeWidth="14" strokeLinejoin="round" />
        <path d="M40 270 Q200 210 380 280" fill="none" stroke="#ffc300" strokeOpacity="0.35" strokeWidth="10" />
      </svg>
    </div>
  );
}

type CardArtigoProps = {
  href: string;
  titulo: string;
  data: string;
  autor: string;
  cargo?: string | null;
  foto?: { src: string; alt: string };
  nivel?: "h2" | "h3";
};

export function CardArtigo({ href, titulo, data, autor, cargo, foto, nivel = "h3" }: CardArtigoProps) {
  const H = nivel;
  return (
    <article className={cn(CARD, "p-6")}>
      <Icone nome="aspas" tamanho={32} className="mb-3 text-sol-500" />
      <H className="text-lg font-bold leading-snug">
        <Link href={href} className={cn(ESTICA, "hover:underline decoration-2 underline-offset-4")}>{titulo}</Link>
      </H>
      <div className="mt-auto flex items-center gap-3 pt-6">
        {foto ? (
          <Image src={foto.src} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full object-cover object-top" />
        ) : (
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-azul-100 font-display font-bold text-azul-700">
            {autor.split(" ").map((p) => p[0]).slice(0, 2).join("")}
          </span>
        )}
        <div className="min-w-0">
          <p className="font-semibold text-tinta-900"><span className="sr-only">Por </span>{autor}</p>
          {cargo && <p className="line-clamp-1 text-sm text-tinta-500">{cargo}</p>}
          <p className="text-sm text-tinta-500"><time dateTime={data}>{dataCurta(data)}</time></p>
        </div>
      </div>
    </article>
  );
}

type CardBeneficioProps = {
  icone: NomeIcone;
  titulo: string;
  children: ReactNode;
  href?: string;
  rotuloLink?: string;
  nivel?: "h3" | "h4";
};

export function CardBeneficio({ icone, titulo, children, href, rotuloLink = "Saiba mais", nivel = "h3" }: CardBeneficioProps) {
  const H = nivel;
  return (
    <div className="flex h-full flex-col rounded-lg border border-tinta-200 bg-white p-6">
      <span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-sol-100 text-azul-800">
        <Icone nome={icone} tamanho={24} />
      </span>
      <H className="text-xl font-bold">{titulo}</H>
      <div className="mt-2 flex-1 text-tinta-600">{children}</div>
      {href && (
        <Link href={href} className="link mt-4 inline-flex items-center gap-1 font-semibold">
          {rotuloLink}<span className="sr-only">: {titulo}</span>
          <Icone nome="seta" tamanho={16} />
        </Link>
      )}
    </div>
  );
}

type CardEventoProps = {
  href: string;
  titulo: string;
  dataInicio: string;
  dataFim?: string;
  local: string;
  tipo?: string;
  encerrado?: boolean;
  nivel?: "h2" | "h3";
};

export function CardEvento({ href, titulo, dataInicio, dataFim, local, tipo, encerrado, nivel = "h3" }: CardEventoProps) {
  const H = nivel;
  const [, mes, dia] = dataInicio.split("-");
  const MES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"][Number(mes) - 1];
  const diaFim = dataFim && dataFim !== dataInicio ? dataFim.split("-")[2] : null;
  return (
    <article className={cn(CARD, "flex-row gap-5 p-5")}>
      <div aria-hidden="true" className={cn("flex w-20 shrink-0 flex-col items-center justify-center rounded-md py-3 font-display", encerrado ? "bg-tinta-100 text-tinta-600" : "bg-azul-700 text-white")}>
        <span className="text-2xl font-extrabold leading-none">{dia}{diaFim && <span className="text-base">–{diaFim}</span>}</span>
        <span className="mt-1 text-xs font-bold tracking-widest">{MES}</span>
        <span className="text-xs">{dataInicio.slice(0, 4)}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {tipo && <Selo>{tipo}</Selo>}
          {encerrado && <Selo tom="cinza">Realizado</Selo>}
        </div>
        <H className="text-lg font-bold leading-snug">
          <Link href={href} className={cn(ESTICA, "hover:underline decoration-2 underline-offset-4")}>{titulo}</Link>
        </H>
        <p className="text-sm text-tinta-600">
          <span className="sr-only">Data: </span>
          <time dateTime={dataInicio}>{dataPorExtenso(dataInicio)}</time>
          {diaFim && <> a <time dateTime={dataFim}>{dataPorExtenso(dataFim!)}</time></>}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-tinta-600">
          <Icone nome="local" tamanho={16} className="shrink-0" />
          <span className="sr-only">Local: </span>{local}
        </p>
      </div>
    </article>
  );
}

type CardParceiroProps = {
  parceiro: string;
  titulo: string;
  descricao: string;
  href: string;
  cta: string;
  categoria: string;
  exclusivo?: boolean;
  onClickTrack?: never;
};

/** Oferta de parceiro: substitui os banners-imagem por texto real (diagnóstico 2). */
export function CardParceiro({ parceiro, titulo, descricao, href, cta, categoria, exclusivo }: CardParceiroProps) {
  const fora = ehExterno(href);
  return (
    <article className={cn(CARD, "p-6")}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Selo tom="sol">{categoria}</Selo>
        {exclusivo && <Selo>Exclusivo para associados</Selo>}
      </div>
      <p className="font-display text-sm font-bold uppercase tracking-wider text-tinta-500">{parceiro}</p>
      <h3 className="mt-1 text-xl font-bold leading-snug">{titulo}</h3>
      <p className="mt-2 flex-1 text-tinta-600">{descricao}</p>
      <a
        href={href}
        {...(fora ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        data-track={href.includes("wa.me") ? "contact_click" : "outbound_click"}
        data-track-params={JSON.stringify(href.includes("wa.me") ? { channel: "whatsapp", purpose: categoria } : { destination: parceiro, link_text: cta })}
        className="link mt-5 inline-flex items-center gap-1.5 font-semibold"
      >
        {cta}
        {fora && <><Icone nome="externo" tamanho={16} /><span className="sr-only"> (abre em nova aba)</span></>}
      </a>
    </article>
  );
}
