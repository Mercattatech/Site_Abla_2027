"use client";

import { useEffect } from "react";
import { EVENTO_CONSENTIMENTO, lerConsentimento, type Consentimento } from "@/lib/consentimento";

declare global {
  interface Window {
    __ablaGtm?: boolean;
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(args.length ? arguments : []);
}

function aplicar(c: Consentimento, gtmId: string) {
  gtag("consent", "update", {
    analytics_storage: c.analiticos ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  // O GTM (e, por ele, o GA4 G-4V2ZLN2W6S) só é carregado após consentimento de cookies analíticos.
  if (c.analiticos && !window.__ablaGtm) {
    window.__ablaGtm = true;
    window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
    document.head.appendChild(s);
  }
}

/**
 * Google Tag Manager com Consent Mode v2.
 * Padrão: tudo negado. Nenhum script do Google é carregado antes da escolha da pessoa.
 * Os eventos de conversão entram no dataLayer desde o início e são processados quando o GTM carrega.
 */
export function Gtm({ gtmId }: { gtmId: string }) {
  useEffect(() => {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
    const c = lerConsentimento();
    if (c) aplicar(c, gtmId);
    const onMudanca = (e: Event) => aplicar((e as CustomEvent<Consentimento>).detail, gtmId);
    window.addEventListener(EVENTO_CONSENTIMENTO, onMudanca);
    return () => window.removeEventListener(EVENTO_CONSENTIMENTO, onMudanca);
  }, [gtmId]);
  return null;
}
