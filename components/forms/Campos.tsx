import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/site";
import { Icone } from "@/components/ui/Icone";

const CAMPO =
  "block w-full rounded-md border-2 border-tinta-500 bg-white px-3.5 py-2.5 text-base text-tinta-900 " +
  "placeholder:text-tinta-500 focus:border-azul-600 focus:outline-none focus-visible:outline-3 focus-visible:outline-azul-500 focus-visible:outline-offset-1 " +
  "aria-[invalid=true]:border-erro-600 disabled:bg-tinta-100";

type Base = { id: string; rotulo: string; ajuda?: ReactNode; erro?: string; obrigatorio?: boolean };

function Rotulo({ id, rotulo, obrigatorio }: { id: string; rotulo: string; obrigatorio?: boolean }) {
  return (
    <label htmlFor={id} className="mb-1.5 block font-semibold text-tinta-900">
      {rotulo}
      {obrigatorio ? <span className="ml-1 text-erro-600" aria-hidden="true">*</span> : <span className="ml-1 text-sm font-normal text-tinta-500">(opcional)</span>}
    </label>
  );
}

function Mensagens({ id, ajuda, erro }: { id: string; ajuda?: ReactNode; erro?: string }) {
  return (
    <>
      {ajuda && <p id={`${id}-ajuda`} className="mt-1.5 text-sm text-tinta-500">{ajuda}</p>}
      {erro && (
        <p id={`${id}-erro`} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-erro-600">
          <Icone nome="alerta" tamanho={16} className="mt-0.5 shrink-0" />
          {erro}
        </p>
      )}
    </>
  );
}

function descritoPor(id: string, ajuda?: ReactNode, erro?: string) {
  return [ajuda ? `${id}-ajuda` : null, erro ? `${id}-erro` : null].filter(Boolean).join(" ") || undefined;
}

export function CampoTexto({ id, rotulo, ajuda, erro, obrigatorio, className, ...resto }: Base & Omit<ComponentProps<"input">, "id">) {
  return (
    <div className={className}>
      <Rotulo id={id} rotulo={rotulo} obrigatorio={obrigatorio} />
      <input id={id} name={id} required={obrigatorio} aria-invalid={erro ? true : undefined} aria-describedby={descritoPor(id, ajuda, erro)} className={CAMPO} {...resto} />
      <Mensagens id={id} ajuda={ajuda} erro={erro} />
    </div>
  );
}

export function CampoAreaTexto({ id, rotulo, ajuda, erro, obrigatorio, className, ...resto }: Base & Omit<ComponentProps<"textarea">, "id">) {
  return (
    <div className={className}>
      <Rotulo id={id} rotulo={rotulo} obrigatorio={obrigatorio} />
      <textarea id={id} name={id} required={obrigatorio} rows={5} aria-invalid={erro ? true : undefined} aria-describedby={descritoPor(id, ajuda, erro)} className={CAMPO} {...resto} />
      <Mensagens id={id} ajuda={ajuda} erro={erro} />
    </div>
  );
}

export function CampoSelecao({
  id, rotulo, ajuda, erro, obrigatorio, className, opcoes, vazio = "Selecione", ...resto
}: Base & Omit<ComponentProps<"select">, "id"> & { opcoes: { valor: string; rotulo: string }[]; vazio?: string }) {
  return (
    <div className={className}>
      <Rotulo id={id} rotulo={rotulo} obrigatorio={obrigatorio} />
      <div className="relative">
        <select id={id} name={id} required={obrigatorio} aria-invalid={erro ? true : undefined} aria-describedby={descritoPor(id, ajuda, erro)} className={cn(CAMPO, "appearance-none pr-10")} {...resto}>
          <option value="">{vazio}</option>
          {opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}
        </select>
        <Icone nome="chevronBaixo" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-tinta-600" />
      </div>
      <Mensagens id={id} ajuda={ajuda} erro={erro} />
    </div>
  );
}

/** Consentimento LGPD: caixa NÃO marcada por padrão, finalidade explícita e link para a política. */
export function CampoConsentimento({ id, erro, finalidade, claro, ...resto }: { id: string; erro?: string; finalidade: ReactNode; claro?: boolean } & Omit<ComponentProps<"input">, "id" | "type">) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={id}
          type="checkbox"
          required
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className="mt-1 h-5 w-5 shrink-0 rounded border-2 border-tinta-500 accent-azul-700"
          {...resto}
        />
        <label htmlFor={id} className={cn("text-sm", claro ? "text-azul-100" : "text-tinta-700")}>
          {finalidade} Li e concordo com a{" "}
          <Link href="/politica-de-privacidade" className={claro ? "font-semibold text-sol-300 underline underline-offset-2" : "link font-semibold"}>
            Política de Privacidade
          </Link>
          .<span className="ml-1 text-erro-600" aria-hidden="true">*</span>
        </label>
      </div>
      {erro && (
        <p id={`${id}-erro`} className={cn("mt-1.5 flex items-start gap-1.5 text-sm font-semibold", claro ? "text-sol-300" : "text-erro-600")}>
          <Icone nome="alerta" tamanho={16} className="mt-0.5 shrink-0" />
          {erro}
        </p>
      )}
    </div>
  );
}

/** Campo-armadilha anti-spam (invisível para pessoas, inclusive leitores de tela). */
export function CampoArmadilha({ prefixo = "f" }: { prefixo?: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={`${prefixo}-site_url`}>Não preencha este campo</label>
      <input id={`${prefixo}-site_url`} name="site_url" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function Alerta({ tipo, titulo, children, id, foco }: { tipo: "sucesso" | "erro" | "info"; titulo: string; children?: ReactNode; id?: string; foco?: boolean }) {
  const estilos = {
    sucesso: "border-sucesso-600 bg-sucesso-50 text-sucesso-700",
    erro: "border-erro-600 bg-erro-50 text-erro-700",
    info: "border-azul-600 bg-azul-50 text-azul-800",
  };
  const icone = { sucesso: "checkCirculo", erro: "xCirculo", info: "info" } as const;
  return (
    <div id={id} tabIndex={foco ? -1 : undefined} role={tipo === "erro" ? "alert" : "status"} className={cn("flex gap-3 rounded-md border-l-4 p-4", estilos[tipo])}>
      <Icone nome={icone[tipo]} tamanho={22} className="mt-0.5 shrink-0" />
      <div>
        <p className="font-bold">{titulo}</p>
        {children && <div className="mt-1 text-sm">{children}</div>}
      </div>
    </div>
  );
}
