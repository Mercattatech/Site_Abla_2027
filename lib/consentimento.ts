// Preferências de cookies (LGPD). Guardadas no navegador; versão permite pedir de novo se a política mudar.
export const VERSAO_CONSENTIMENTO = 1;
const CHAVE = "abla-consentimento";
export const EVENTO_CONSENTIMENTO = "abla:consentimento";
export const EVENTO_ABRIR_PREFERENCIAS = "abla:abrir-preferencias";

export type Consentimento = { v: number; analiticos: boolean; marketing: boolean; em: string };

export function lerConsentimento(): Consentimento | null {
  try {
    const c = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Consentimento | null;
    return c && c.v === VERSAO_CONSENTIMENTO ? c : null;
  } catch {
    return null;
  }
}

export function salvarConsentimento(analiticos: boolean, marketing: boolean) {
  const c: Consentimento = { v: VERSAO_CONSENTIMENTO, analiticos, marketing, em: new Date().toISOString() };
  try {
    localStorage.setItem(CHAVE, JSON.stringify(c));
  } catch {
    /* navegação privada: vale só para esta visita */
  }
  window.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMENTO, { detail: c }));
  return c;
}
