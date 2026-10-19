// Eventos de GTM definidos em docs/estrategia.md §4.
// Os eventos entram no dataLayer sempre; o GTM só é carregado (e só os processa)
// depois do consentimento de cookies analíticos.

export type EventoGtm =
  | "associe_cta_click"
  | "associe_outbound"
  | "member_area_click"
  | "generate_lead"
  | "newsletter_signup"
  | "search"
  | "search_result_click"
  | "faq_open"
  | "contact_click"
  | "outbound_click"
  | "video_play"
  | "file_download"
  | "cookie_consent";

type Parametros = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: EventoGtm, params: Parametros = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/** Atributos data-* lidos pelo rastreador global de cliques (components/analytics/RastreadorCliques). */
export function dataTrack(event: EventoGtm, params: Parametros = {}) {
  return {
    "data-track": event,
    "data-track-params": JSON.stringify(params),
  } as const;
}
