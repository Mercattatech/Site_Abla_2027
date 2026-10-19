"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { NAV_PRINCIPAL, cn, type ItemNav } from "@/lib/site";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { Icone } from "@/components/ui/Icone";
import { classesBotao } from "@/components/ui/Botao";

function ativo(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const base = href.split("#")[0];
  return pathname === base || pathname.startsWith(base + "/");
}

function secaoAtiva(pathname: string, item: ItemNav) {
  return ativo(pathname, item.href) || !!item.filhos?.some((f) => ativo(pathname, f.href));
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [aberto, setAberto] = useState<string | null>(null);
  const [gaveta, setGaveta] = useState(false);
  const [busca, setBusca] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fecha tudo ao trocar de página
  useEffect(() => {
    setAberto(null);
    setGaveta(false);
    setBusca(false);
  }, [pathname]);

  // Esc fecha o submenu e devolve o foco ao botão que o abriu; clique fora fecha
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const id = aberto;
        setAberto(null);
        document.getElementById(`btn-${id}`)?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setAberto(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [aberto]);

  const abrirComAtraso = (id: string | null) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAberto(id), id ? 80 : 180);
  };

  return (
    <header role="banner" className="sticky top-0 z-40 border-b border-tinta-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      {/* Barra utilitária — desktop (≥1280px) */}
      <div className="sobre-escuro hidden bg-azul-900 text-sm text-azul-100 xl:block">
        <div className="container-site flex h-10 items-center justify-between gap-6">
          <p>
            Atendimento ao associado:{" "}
            <a href="tel:08007774200" className="font-semibold text-white hover:underline" data-track="contact_click" data-track-params={JSON.stringify({ channel: "phone", purpose: "assessoria", cta_location: "barra_topo" })}>0800 777 4200</a>
            <span className="text-azul-200"> (fora de SP)</span>
            <span aria-hidden="true" className="mx-2 text-azul-400">·</span>
            <a href="tel:+551150874100" className="font-semibold text-white hover:underline">(11) 5087-4100</a>
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setBusca((b) => !b)}
              aria-expanded={busca}
              aria-controls="painel-busca"
              className="flex h-10 items-center gap-2 rounded-md px-3 text-white hover:bg-azul-800"
            >
              <Icone nome={busca ? "fechar" : "busca"} tamanho={16} />
              {busca ? "Fechar busca" : "Buscar"}
            </button>
            <Link
              href="/area-do-associado"
              data-track="member_area_click"
              data-track-params={JSON.stringify({ cta_location: "barra_topo" })}
              className="flex h-10 items-center gap-2 rounded-md px-3 font-semibold text-white hover:bg-azul-800"
            >
              <Icone nome="cadeado" tamanho={16} />
              Área do Associado
            </Link>
          </div>
        </div>
      </div>

      <div className="container-site flex h-[4.5rem] items-center gap-3 xl:h-20 xl:gap-4">
        <Link href="/" className="mr-auto shrink-0 rounded-sm xl:mr-6" aria-label="ABLA – Associação Brasileira das Locadoras de Automóveis, ir para a página inicial">
          <Image src="/marca/logo-abla-horizontal.png" alt="" width={968} height={363} priority className="h-9 w-auto xl:h-10" />
        </Link>

        {/* Navegação principal — desktop */}
        <nav ref={navRef} aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_PRINCIPAL.map((item) => {
              const id = item.rotulo.toLowerCase().replace(/\s+/g, "-");
              const atual = secaoAtiva(pathname, item);
              if (!item.filhos) {
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      {...(item.externo ? { target: "_blank", rel: "noopener noreferrer", "data-track": "outbound_click", "data-track-params": JSON.stringify({ destination: item.rotulo, link_text: item.rotulo }) } : {})}
                      className="flex min-h-11 items-center gap-1 whitespace-nowrap rounded-md px-3 font-display text-[0.9375rem] font-semibold text-azul-900 hover:bg-azul-50"
                    >
                      {item.rotulo}
                      {item.externo && <><Icone nome="externo" tamanho={14} /><span className="sr-only"> (abre em nova aba)</span></>}
                    </a>
                  </li>
                );
              }
              const exp = aberto === id;
              return (
                <li key={item.href} className="relative" onMouseEnter={() => abrirComAtraso(id)} onMouseLeave={() => abrirComAtraso(null)}>
                  <div className={cn("flex items-center rounded-md", atual && "bg-azul-50")}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn("flex min-h-11 items-center whitespace-nowrap rounded-l-md py-2 pl-3 pr-1 font-display text-[0.9375rem] font-semibold text-azul-900 hover:text-azul-600", atual && "underline decoration-sol-500 decoration-[3px] underline-offset-[10px]")}
                    >
                      {item.rotulo}
                    </Link>
                    <button
                      id={`btn-${id}`}
                      type="button"
                      aria-expanded={exp}
                      aria-controls={`menu-${id}`}
                      onClick={() => setAberto(exp ? null : id)}
                      className="grid min-h-11 w-8 shrink-0 place-items-center rounded-r-md text-azul-900 hover:text-azul-600"
                    >
                      <Icone nome="chevronBaixo" tamanho={16} className={cn("transition-transform", exp && "rotate-180")} />
                      <span className="sr-only">Submenu de {item.rotulo}</span>
                    </button>
                  </div>
                  <div
                    id={`menu-${id}`}
                    hidden={!exp}
                    className="absolute left-1/2 top-full z-50 w-[36rem] -translate-x-1/2 pt-3 animate-surgir"
                  >
                    <div className="grid grid-cols-[13rem_1fr] overflow-hidden rounded-lg border border-tinta-200 bg-white shadow-elevado">
                      <div className="bg-azul-900 p-6 text-white sobre-escuro">
                        <p className="font-display text-lg font-bold">{item.rotulo}</p>
                        <p className="mt-2 text-sm text-azul-100">{item.resumo}</p>
                        <Link href={item.href} className="link mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                          Visão geral <Icone nome="seta" tamanho={14} />
                        </Link>
                      </div>
                      <ul className="grid gap-1 p-3">
                        {item.filhos.map((f) => (
                          <li key={f.href}>
                            <Link
                              href={f.href}
                              aria-current={ativo(pathname, f.href) && !f.href.includes("#") ? "page" : undefined}
                              className="block rounded-md px-3 py-2.5 hover:bg-azul-50 aria-[current=page]:bg-azul-50"
                            >
                              <span className="block font-semibold text-azul-900">{f.rotulo}</span>
                              {f.descricao && <span className="block text-sm text-tinta-500">{f.descricao}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Utilitários */}
        <div className="flex shrink-0 items-center gap-2 xl:ml-auto">
          <div className="hidden md:block xl:hidden">
            <Link
              href="/area-do-associado"
              data-track="member_area_click"
              data-track-params={JSON.stringify({ cta_location: "header" })}
              className={classesBotao("contorno", "sm")}
            >
              <Icone nome="cadeado" tamanho={16} />
              <span>Área do Associado</span>
            </Link>
          </div>
          <Link
            href="/associe-se"
            onClick={() => track("associe_cta_click", { cta_location: "header" })}
            className={classesBotao("primario", "sm", "whitespace-nowrap")}
          >
            <span className="sm:hidden">Associe-se</span>
            <span className="hidden sm:inline">Quero ser associado</span>
          </Link>
          <button
            type="button"
            onClick={() => setGaveta(true)}
            aria-expanded={gaveta}
            aria-controls="menu-mobile"
            className="grid h-11 w-11 place-items-center rounded-md text-azul-900 hover:bg-azul-50 xl:hidden"
          >
            <Icone nome="menu" tamanho={24} rotulo="Abrir menu" />
          </button>
        </div>
      </div>

      {/* Painel de busca — desktop */}
      <div id="painel-busca" hidden={!busca} className="border-t border-tinta-200 bg-tinta-50">
        <div className="container-site py-5">
          <FormBusca id="busca-topo" autoFocus={busca} />
        </div>
      </div>

      <GavetaMobile aberta={gaveta} fechar={() => setGaveta(false)} pathname={pathname} />
    </header>
  );
}

export function FormBusca({ id, autoFocus, valor }: { id: string; autoFocus?: boolean; valor?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  return (
    <form action="/busca" method="get" role="search" className="flex gap-2">
      <label htmlFor={id} className="sr-only">Buscar no site da ABLA</label>
      <input
        ref={ref}
        id={id}
        name="q"
        type="search"
        defaultValue={valor}
        placeholder="Busque por multas, IPVA, associação, eventos…"
        className="min-h-12 w-full rounded-md border-2 border-tinta-500 bg-white px-4 text-base focus:border-azul-600 focus:outline-none"
      />
      <button type="submit" className={classesBotao("secundario", "md", "shrink-0")}>
        <Icone nome="busca" />
        <span className="sr-only sm:not-sr-only">Buscar</span>
      </button>
    </form>
  );
}

function GavetaMobile({ aberta, fechar, pathname }: { aberta: boolean; fechar: () => void; pathname: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const tituloId = useId();
  const [secao, setSecao] = useState<string | null>(null);

  const prenderFoco = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        fechar();
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      const focaveis = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      const visiveis = Array.from(focaveis).filter((el) => el.offsetParent !== null);
      const primeiro = visiveis[0];
      const ultimo = visiveis[visiveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo?.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro?.focus();
      }
    },
    [fechar],
  );

  useEffect(() => {
    if (!aberta) return;
    const anterior = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", prenderFoco);
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", prenderFoco);
      anterior?.focus();
    };
  }, [aberta, prenderFoco]);

  if (!aberta) return null;
  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      <div className="absolute inset-0 bg-azul-950/60" onClick={fechar} aria-hidden="true" />
      <div
        ref={ref}
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white shadow-elevado"
      >
        <div className="flex items-center justify-between border-b border-tinta-200 px-4 py-3">
          <p id={tituloId} className="font-display text-lg font-bold text-azul-900">Menu</p>
          <button type="button" onClick={fechar} className="grid h-11 w-11 place-items-center rounded-md text-azul-900 hover:bg-azul-50">
            <Icone nome="fechar" tamanho={24} rotulo="Fechar menu" />
          </button>
        </div>
        <div className="grid gap-3 border-b border-tinta-200 p-4">
          <FormBusca id="busca-mobile" />
          <Link href="/area-do-associado" data-track="member_area_click" data-track-params={JSON.stringify({ cta_location: "menu_mobile" })} className={classesBotao("contorno", "md", "w-full")}>
            <Icone nome="cadeado" tamanho={18} /> <span>Área do Associado</span>
          </Link>
        </div>
        <nav aria-label="Principal (celular)" className="flex-1 p-2">
          <ul>
            {NAV_PRINCIPAL.map((item) => {
              const id = `m-${item.rotulo.toLowerCase().replace(/\s+/g, "-")}`;
              if (!item.filhos) {
                return (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 rounded-md px-3 font-display font-semibold text-azul-900 hover:bg-azul-50">
                      {item.rotulo} <Icone nome="externo" tamanho={16} /><span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                );
              }
              const exp = secao === id;
              return (
                <li key={item.href} className="border-b border-tinta-100 last:border-0">
                  <button
                    type="button"
                    aria-expanded={exp}
                    aria-controls={id}
                    onClick={() => setSecao(exp ? null : id)}
                    className={cn("flex min-h-12 w-full items-center justify-between rounded-md px-3 text-left font-display font-semibold text-azul-900 hover:bg-azul-50", secaoAtiva(pathname, item) && "text-azul-600")}
                  >
                    {item.rotulo}
                    <Icone nome="chevronBaixo" className={cn("transition-transform", exp && "rotate-180")} />
                  </button>
                  <ul id={id} hidden={!exp} className="mb-2 ml-3 border-l-2 border-sol-500 pl-2">
                    <li>
                      <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="flex min-h-11 items-center rounded-md px-3 font-semibold text-azul-700 hover:bg-azul-50">
                        Visão geral de {item.rotulo}
                      </Link>
                    </li>
                    {item.filhos.filter((f) => f.href !== item.href).map((f) => (
                      <li key={f.href}>
                        <Link href={f.href} aria-current={pathname === f.href ? "page" : undefined} onClick={fechar} className="flex min-h-11 items-center rounded-md px-3 text-tinta-800 hover:bg-azul-50 aria-[current=page]:font-semibold">
                          {f.rotulo}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-tinta-200 p-4 text-sm text-tinta-600">
          <p>Atendimento: <a href="tel:+551150874100" className="link">(11) 5087-4100</a></p>
          <p>Fora de São Paulo: <a href="tel:08007774200" className="link">0800 777 4200</a></p>
          <p className="mt-1">{site.nomeCompleto}</p>
        </div>
      </div>
    </div>
  );
}
