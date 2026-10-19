"use client";

import { track } from "@/lib/analytics";
import { validarParceiro } from "@/lib/validacao";
import { Botao } from "@/components/ui/Botao";
import { Alerta, CampoAreaTexto, CampoArmadilha, CampoConsentimento, CampoSelecao, CampoTexto } from "./Campos";
import { useEnvio } from "./useEnvio";

const SEGMENTOS = ["Montadora", "Banco ou financeira", "Seguradora ou corretora", "Tecnologia e software", "Rastreamento e telemetria", "Pneus, peças e manutenção", "Outro"];

/** "Quero ser parceiro" (público 4). Envia para a mesma API do contato, com assunto "parceria". */
export function FormParceiro() {
  const { estado, erros, mensagemServidor, resumoRef, onSubmit } = useEnvio("/api/contato", validarParceiro, (d) =>
    track("generate_lead", { form_id: "parceiro", subject: d.segmento }),
  );
  if (estado === "sucesso") {
    return <Alerta tipo="sucesso" titulo="Recebemos o seu contato!">A equipe da ABLA vai analisar a proposta e responder no e-mail informado.</Alerta>;
  }
  const n = Object.keys(erros).length;
  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5">
      <input type="hidden" name="formulario" value="parceiro" />
      {estado === "erro" && (
        <div ref={resumoRef} tabIndex={-1} className="focus-visible:outline-none">
          <Alerta tipo="erro" titulo={n ? `Revise ${n === 1 ? "1 campo" : `${n} campos`} antes de enviar` : mensagemServidor} />
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <CampoTexto id="p-empresa" name="empresa" rotulo="Empresa" obrigatorio autoComplete="organization" erro={erros.empresa} />
        <CampoSelecao id="p-segmento" name="segmento" rotulo="Segmento" obrigatorio opcoes={SEGMENTOS.map((s) => ({ valor: s, rotulo: s }))} erro={erros.segmento} />
        <CampoTexto id="p-nome" name="nome" rotulo="Seu nome" obrigatorio autoComplete="name" erro={erros.nome} />
        <CampoTexto id="p-email" name="email" rotulo="E-mail corporativo" obrigatorio type="email" autoComplete="email" erro={erros.email} />
        <CampoTexto id="p-telefone" name="telefone" rotulo="Telefone" type="tel" autoComplete="tel" erro={erros.telefone} />
      </div>
      <CampoAreaTexto id="p-mensagem" name="mensagem" rotulo="Conte sobre a proposta de parceria" obrigatorio erro={erros.mensagem} />
      <CampoConsentimento id="p-consentimento" name="consentimento" finalidade="Autorizo a ABLA a usar meus dados exclusivamente para responder a esta proposta." erro={erros.consentimento} />
      <CampoArmadilha prefixo="parceiro" />
      <div><Botao type="submit" tamanho="lg" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Enviar proposta"}</Botao></div>
    </form>
  );
}
