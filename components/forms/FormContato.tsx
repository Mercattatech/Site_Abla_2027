"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import contato from "@/content/contato.json";
import { track } from "@/lib/analytics";
import { validarContato } from "@/lib/validacao";
import { Botao } from "@/components/ui/Botao";
import { Alerta, CampoAreaTexto, CampoArmadilha, CampoConsentimento, CampoSelecao, CampoTexto } from "./Campos";
import { useEnvio } from "./useEnvio";

const ROTULOS: Record<string, string> = {
  nome: "Nome", email: "E-mail", telefone: "Telefone", assunto: "Assunto", mensagem: "Mensagem", consentimento: "Autorização de uso dos dados",
};

/** Formulário do "Fale com a ABLA". Mantém os campos do formulário atual (nome, e-mail, telefone, empresa, mensagem) + assunto e consentimento. */
/** Lê ?assunto= da URL para pré-selecionar o assunto (links do site como /contato?assunto=associacao). */
function ComAssuntoDaUrl() {
  const p = useSearchParams();
  const a = p.get("assunto") ?? "";
  return <Formulario assuntoInicial={contato.assuntos.some((x) => x.id === a) ? a : ""} />;
}

export function FormContato({ assuntoInicial }: { assuntoInicial?: string }) {
  if (assuntoInicial !== undefined) return <Formulario assuntoInicial={assuntoInicial} />;
  return (
    <Suspense fallback={<Formulario assuntoInicial="" />}>
      <ComAssuntoDaUrl />
    </Suspense>
  );
}

function Formulario({ assuntoInicial }: { assuntoInicial: string }) {
  const { estado, erros, mensagemServidor, resumoRef, onSubmit } = useEnvio("/api/contato", validarContato, (d) =>
    track("generate_lead", { form_id: "contato", subject: d.assunto }),
  );
  const listaErros = Object.entries(erros);

  if (estado === "sucesso") {
    return (
      <Alerta tipo="sucesso" titulo="Mensagem enviada. Obrigado!">
        Recebemos seu contato e vamos responder no e-mail informado. Se for urgente, ligue para o 0800 777 4200 (fora de São Paulo) ou (11) 5087-4100.
      </Alerta>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-describedby="contato-obrigatorios">
      <p id="contato-obrigatorios" className="text-sm text-tinta-600">Campos com <span className="text-erro-600" aria-hidden="true">*</span><span className="sr-only">asterisco</span> são obrigatórios.</p>

      {estado === "erro" && (
        <div ref={resumoRef} tabIndex={-1} className="focus-visible:outline-none">
          <Alerta tipo="erro" titulo={listaErros.length ? `Revise ${listaErros.length === 1 ? "1 campo" : `${listaErros.length} campos`} antes de enviar` : mensagemServidor}>
            {listaErros.length > 0 && (
              <ul className="list-disc pl-5">
                {listaErros.map(([campo, msg]) => (
                  <li key={campo}><a href={`#${campo}`} className="underline">{ROTULOS[campo] ?? campo}</a>: {msg}</li>
                ))}
              </ul>
            )}
            {listaErros.length > 0 && mensagemServidor && <p className="mt-2">{mensagemServidor}</p>}
          </Alerta>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <CampoTexto id="nome" rotulo="Nome" obrigatorio autoComplete="name" maxLength={100} erro={erros.nome} />
        <CampoTexto id="email" rotulo="E-mail" obrigatorio type="email" autoComplete="email" inputMode="email" maxLength={100} erro={erros.email} />
        <CampoTexto id="telefone" rotulo="Telefone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(11) 91234-5678" erro={erros.telefone} />
        <CampoTexto id="empresa" rotulo="Empresa" autoComplete="organization" maxLength={100} />
      </div>
      <CampoSelecao
        id="assunto"
        rotulo="Assunto"
        obrigatorio
        key={assuntoInicial}
        defaultValue={assuntoInicial}
        ajuda="Sua mensagem vai direto para a equipe responsável."
        opcoes={contato.assuntos.map((a) => ({ valor: a.id, rotulo: a.titulo }))}
        erro={erros.assunto}
      />
      <CampoAreaTexto id="mensagem" rotulo="Mensagem" obrigatorio maxLength={4000} erro={erros.mensagem} />
      <CampoConsentimento
        id="consentimento"
        finalidade="Autorizo a ABLA a usar meu nome, e-mail e telefone exclusivamente para responder a esta mensagem."
        erro={erros.consentimento}
      />
      <CampoArmadilha prefixo="contato" />
      <div>
        <Botao type="submit" tamanho="lg" disabled={estado === "enviando"} aria-disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Enviar mensagem"}
        </Botao>
      </div>
      <p aria-live="polite" className="sr-only">{estado === "enviando" ? "Enviando mensagem" : ""}</p>
    </form>
  );
}
