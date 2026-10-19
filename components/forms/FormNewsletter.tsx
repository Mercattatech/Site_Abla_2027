"use client";

import { track } from "@/lib/analytics";
import { validarNewsletter } from "@/lib/validacao";
import { Botao } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";
import { CampoArmadilha, CampoConsentimento } from "./Campos";
import { useEnvio } from "./useEnvio";

/**
 * Newsletter com proposta de valor (diagnóstico 12) e consentimento explícito (LGPD).
 * `local` identifica onde o formulário está (rodapé, home) para o GTM e para ids únicos.
 */
export function FormNewsletter({ local, claro = true }: { local: string; claro?: boolean }) {
  const { estado, erros, mensagemServidor, resumoRef, onSubmit } = useEnvio("/api/newsletter", validarNewsletter, () =>
    track("newsletter_signup", { form_location: local }),
  );
  const id = (c: string) => `nl-${local}-${c}`;
  const campo = claro
    ? "w-full rounded-md border-2 border-azul-300 bg-azul-950 px-3.5 py-2.5 text-white placeholder:text-azul-200 focus:border-sol-400 focus:outline-none aria-[invalid=true]:border-sol-400"
    : "w-full rounded-md border-2 border-tinta-500 bg-white px-3.5 py-2.5 text-tinta-900 placeholder:text-tinta-500 focus:border-azul-600 focus:outline-none aria-[invalid=true]:border-erro-600";
  const erroCls = claro ? "text-sol-300" : "text-erro-600";

  if (estado === "sucesso") {
    return (
      <div role="status" className={`flex items-start gap-3 rounded-md p-4 ${claro ? "bg-azul-800 text-white" : "bg-sucesso-50 text-sucesso-700"}`}>
        <Icone nome="checkCirculo" tamanho={22} className="mt-0.5 shrink-0" />
        <p><strong>Inscrição feita!</strong> Você vai receber as próximas edições no e-mail informado. Para sair, use o link no fim de qualquer e-mail.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4">
      {estado === "erro" && Object.keys(erros).length === 0 && (
        <div ref={resumoRef} tabIndex={-1} role="alert" className={`text-sm font-semibold ${erroCls}`}>{mensagemServidor}</div>
      )}
      {estado === "erro" && Object.keys(erros).length > 0 && (
        <div ref={resumoRef} tabIndex={-1} role="alert" className={`text-sm font-semibold ${erroCls}`}>
          Revise os campos destacados.
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr_auto] sm:items-start">
        <div>
          <label htmlFor={id("nome")} className="sr-only">Nome</label>
          <input id={id("nome")} name="nome" autoComplete="name" placeholder="Seu nome" aria-invalid={erros.nome ? true : undefined} aria-describedby={erros.nome ? id("nome-erro") : undefined} className={campo} />
          {erros.nome && <p id={id("nome-erro")} className={`mt-1 text-sm ${erroCls}`}>{erros.nome}</p>}
        </div>
        <div>
          <label htmlFor={id("email")} className="sr-only">E-mail</label>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" placeholder="Seu melhor e-mail" aria-invalid={erros.email ? true : undefined} aria-describedby={erros.email ? id("email-erro") : undefined} className={campo} />
          {erros.email && <p id={id("email-erro")} className={`mt-1 text-sm ${erroCls}`}>{erros.email}</p>}
        </div>
        <Botao type="submit" disabled={estado === "enviando"} className="w-full sm:w-auto">
          {estado === "enviando" ? "Enviando…" : "Assinar"}
        </Botao>
      </div>
      <CampoConsentimento
        id={id("consentimento")}
        name="consentimento"
        claro={claro}
        finalidade="Quero receber a newsletter da ABLA por e-mail. Posso cancelar quando quiser."
        erro={erros.consentimento}
      />
      <CampoArmadilha prefixo={`nl-${local}`} />
    </form>
  );
}
