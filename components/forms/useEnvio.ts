"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Erros } from "@/lib/validacao";

type Estado = "ocioso" | "enviando" | "sucesso" | "erro";

/**
 * Envio acessível: valida no navegador, mostra resumo de erros com foco,
 * e anuncia sucesso/erro do servidor em região viva.
 */
export function useEnvio(endpoint: string, validar: (d: Record<string, string>) => Erros, aoSucesso?: (d: Record<string, string>) => void) {
  const [estado, setEstado] = useState<Estado>("ocioso");
  const [erros, setErros] = useState<Erros>({});
  const [mensagemServidor, setMensagemServidor] = useState("");
  const resumoRef = useRef<HTMLDivElement>(null);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const dados = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const e = validar(dados);
    setErros(e);
    if (Object.keys(e).length) {
      setEstado("erro");
      setMensagemServidor("");
      requestAnimationFrame(() => resumoRef.current?.focus());
      return;
    }
    setEstado("enviando");
    try {
      const r = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(dados) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErros(j.erros ?? {});
        setMensagemServidor(j.mensagem ?? "Não foi possível enviar agora.");
        setEstado("erro");
        requestAnimationFrame(() => resumoRef.current?.focus());
        return;
      }
      setEstado("sucesso");
      aoSucesso?.(dados);
      form.reset();
    } catch {
      setMensagemServidor("Sem conexão com o servidor. Verifique sua internet e tente de novo.");
      setEstado("erro");
      requestAnimationFrame(() => resumoRef.current?.focus());
    }
  }

  return { estado, erros, mensagemServidor, resumoRef, onSubmit };
}
