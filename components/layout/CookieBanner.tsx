"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { EVENTO_ABRIR_PREFERENCIAS, lerConsentimento, salvarConsentimento } from "@/lib/consentimento";
import { Botao } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";

/**
 * Banner de cookies LGPD.
 * - Não bloqueia a leitura (não é modal) e não usa caixas pré-marcadas.
 * - "Aceitar" e "Recusar" com o mesmo peso visual; personalização por categoria.
 * - Reabrível pelo rodapé ("Preferências de cookies").
 */
export function CookieBanner() {
  // Renderizado no servidor já visível: o banner entra na primeira pintura, em vez de surgir depois
  // da hidratação (o que atrasava o LCP). Quem já escolheu tem o banner oculto por CSS antes da pintura.
  const [visivel, setVisivel] = useState(true);
  const [detalhes, setDetalhes] = useState(false);
  const [analiticos, setAnaliticos] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const titulo = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = lerConsentimento();
    if (!c) setVisivel(true);
    else {
      setVisivel(false);
      setAnaliticos(c.analiticos);
      setMarketing(c.marketing);
    }
    const abrir = () => {
      const atual = lerConsentimento();
      setAnaliticos(atual?.analiticos ?? false);
      setMarketing(atual?.marketing ?? false);
      setDetalhes(true);
      setVisivel(true);
      delete document.documentElement.dataset.consentimento;
      requestAnimationFrame(() => ref.current?.focus());
    };
    window.addEventListener(EVENTO_ABRIR_PREFERENCIAS, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR_PREFERENCIAS, abrir);
  }, []);

  function decidir(a: boolean, m: boolean) {
    salvarConsentimento(a, m);
    document.documentElement.dataset.consentimento = "1";
    track("cookie_consent", { analytics: a ? "granted" : "denied", marketing: m ? "granted" : "denied" });
    setVisivel(false);
  }

  if (!visivel) return null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="region"
      aria-labelledby={titulo}
      data-banner-cookies
      className="fixed inset-x-0 bottom-0 z-[60] border-t-4 border-sol-500 bg-white shadow-elevado focus:outline-none"
    >
      <div className="container-site max-h-[80vh] overflow-y-auto py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex-1">
            <h2 id={titulo} className="flex items-center gap-2 text-lg font-bold">
              <Icone nome="cookie" /> Sua privacidade
            </h2>
            <p className="mt-1 text-sm text-tinta-700">
              Usamos cookies essenciais para o site funcionar. Com a sua permissão, também usamos cookies de
              medição (Google Analytics, via Google Tag Manager) para entender quais conteúdos ajudam mais as locadoras.
              Você pode mudar sua escolha a qualquer momento no rodapé. Saiba mais na{" "}
              <Link href="/politica-de-privacidade" className="link">Política de Privacidade e Cookies</Link>.
            </p>
            {detalhes && (
              <fieldset className="mt-4 grid gap-3 rounded-md border border-tinta-200 p-4">
                <legend className="px-1 text-sm font-semibold">Escolha por categoria</legend>
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" checked disabled className="mt-0.5 h-5 w-5 accent-azul-700" />
                  <span><strong>Essenciais</strong> – sempre ativos. Guardam suas escolhas (como esta) e garantem a segurança dos formulários.</span>
                </label>
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" checked={analiticos} onChange={(e) => setAnaliticos(e.target.checked)} className="mt-0.5 h-5 w-5 accent-azul-700" />
                  <span><strong>Medição</strong> – estatísticas anônimas de uso (Google Analytics).</span>
                </label>
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-5 w-5 accent-azul-700" />
                  <span><strong>Marketing</strong> – medição de campanhas da ABLA em outros sites.</span>
                </label>
              </fieldset>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row lg:w-auto lg:flex-col lg:pt-8">
            {detalhes ? (
              <Botao variante="secundario" onClick={() => decidir(analiticos, marketing)}>Salvar minhas escolhas</Botao>
            ) : (
              <Botao variante="contorno" onClick={() => setDetalhes(true)}>Personalizar</Botao>
            )}
            <Botao variante="secundario" onClick={() => decidir(false, false)}>Recusar opcionais</Botao>
            <Botao variante="secundario" onClick={() => decidir(true, true)}>Aceitar todos</Botao>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BotaoPreferenciasCookies() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR_PREFERENCIAS))} className="underline-offset-4 hover:text-white hover:underline">
      Preferências de cookies
    </button>
  );
}
