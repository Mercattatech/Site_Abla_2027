"use client";

import { useEffect } from "react";
import { track, type EventoGtm } from "@/lib/analytics";

/**
 * Um único ouvinte de cliques para o site todo: elementos com data-track="evento"
 * e data-track-params='{"chave":"valor"}' geram eventos no dataLayer.
 * Também rastreia automaticamente tel:, mailto:, WhatsApp e links externos sem marcação.
 */
export function RastreadorCliques() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const alvo = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button");
      if (!alvo) return;
      const evento = alvo.dataset.track as EventoGtm | undefined;
      if (evento) {
        let params = {};
        try {
          params = JSON.parse(alvo.dataset.trackParams ?? "{}");
        } catch {
          /* parâmetros inválidos: envia só o evento */
        }
        track(evento, params);
        return;
      }
      if (!(alvo instanceof HTMLAnchorElement)) return;
      const href = alvo.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("contact_click", { channel: "phone", purpose: "nao_rotulado" });
      else if (href.startsWith("mailto:")) track("contact_click", { channel: "email", purpose: "nao_rotulado" });
      else if (href.includes("wa.me/")) track("contact_click", { channel: "whatsapp", purpose: "nao_rotulado" });
      else if (/^https?:\/\//.test(href) && !href.includes("abla.com.br")) {
        track("outbound_click", { destination: new URL(href).hostname, link_text: alvo.textContent?.trim().slice(0, 80) });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
