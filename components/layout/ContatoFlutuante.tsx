"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icone, type NomeIcone } from "@/components/ui/Icone";

type Canal = { icone: NomeIcone; rotulo: string; detalhe: string; href: string; canal: string; finalidade: string };

// Atalhos mais usados; a lista completa e rotulada fica em /contato.
const CANAIS: Canal[] = [
  { icone: "telefone", rotulo: "0800 777 4200", detalhe: "Assessoria ao associado – ligação gratuita fora de SP", href: "tel:08007774200", canal: "phone", finalidade: "assessoria" },
  { icone: "telefone", rotulo: "(11) 5087-4100", detalhe: "ABLA São Paulo", href: "tel:+551150874100", canal: "phone", finalidade: "geral" },
  { icone: "whatsapp", rotulo: "WhatsApp (11) 99201-1110", detalhe: "Serviços para locadoras e parcerias", href: "https://wa.me/5511992011110?text=Ol%C3%A1%2C%20quero%20saber%20sobre%20os%20servi%C3%A7os%20da%20ABLA%20para%20locadoras.", canal: "whatsapp", finalidade: "servicos" },
  { icone: "whatsapp", rotulo: "WhatsApp (11) 93429-7652", detalhe: "Cursos Uniabla", href: "https://wa.me/5511934297652?text=Ol%C3%A1%2C%20quero%20saber%20sobre%20os%20cursos%20da%20Uniabla.", canal: "whatsapp", finalidade: "uniabla" },
  { icone: "email", rotulo: "abla@abla.com.br", detalhe: "E-mail geral", href: "mailto:abla@abla.com.br", canal: "email", finalidade: "geral" },
];

/** Botão flutuante com rótulo visível. Abre um painel com os canais e a finalidade de cada um. */
export function ContatoFlutuante() {
  const [aberto, setAberto] = useState(false);
  const painelId = useId();
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    if (!aberto) return;
    painelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!painelRef.current?.contains(t) && !botaoRef.current?.contains(t)) setAberto(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [aberto]);

  if (pathname === "/contato") return null;

  return (
    <div className="nao-imprimir fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {aberto && (
        <div ref={painelRef} id={painelId} role="region" aria-label="Canais de contato" className="w-[min(22rem,calc(100vw-2rem))] animate-surgir overflow-hidden rounded-lg border border-tinta-200 bg-white shadow-elevado">
          <p className="bg-azul-900 px-4 py-3 font-display font-bold text-white">Fale com a ABLA</p>
          <ul className="divide-y divide-tinta-100">
            {CANAIS.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-track="contact_click"
                  data-track-params={JSON.stringify({ channel: c.canal, purpose: c.finalidade, cta_location: "flutuante" })}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-azul-50"
                >
                  <Icone nome={c.icone} className="mt-0.5 shrink-0 text-azul-600" />
                  <span>
                    <span className="block font-semibold text-tinta-900">{c.rotulo}</span>
                    <span className="block text-sm text-tinta-500">{c.detalhe}</span>
                    {c.href.startsWith("http") && <span className="sr-only"> (abre em nova aba)</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/contato" className="flex items-center justify-between bg-tinta-50 px-4 py-3 font-semibold text-azul-700 hover:bg-azul-50">
            Ver todos os canais por assunto <Icone nome="seta" tamanho={16} />
          </Link>
        </div>
      )}
      <button
        ref={botaoRef}
        type="button"
        aria-expanded={aberto}
        aria-controls={painelId}
        onClick={() => setAberto((a) => !a)}
        className="flex min-h-12 items-center gap-2 rounded-full bg-azul-700 px-5 font-display font-bold text-white shadow-elevado hover:bg-azul-600"
      >
        <Icone nome={aberto ? "fechar" : "chat"} />
        <span>{aberto ? "Fechar" : "Contato"}</span>
      </button>
    </div>
  );
}
