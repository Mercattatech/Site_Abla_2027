import type { ReactNode } from "react";

// Paleta de gráficos validada (scripts/validate_palette.js da skill de dataviz, modo claro):
// slot 1 azul-500 #255d96 · slot 2 sol-600 #e0a800 → faixa de luminosidade, croma, CVD (ΔE 34) e
// visão normal (ΔE 39) aprovados. O amarelo tem contraste < 3:1 com o fundo, por isso TODO valor
// tem rótulo visível e cada gráfico tem tabela de dados (exigência do validador).
export const COR_1 = "#255d96";
export const COR_2 = "#e0a800";

const fmt = (n: number) => n.toLocaleString("pt-BR");

function Figura({ id, titulo, fonte, descricao, tabela, children }: { id: string; titulo: string; fonte: string; descricao: string; tabela: ReactNode; children: ReactNode }) {
  return (
    <figure aria-labelledby={`${id}-titulo`} aria-describedby={`${id}-desc`} className="rounded-xl border border-tinta-200 bg-white p-5 md:p-7">
      <figcaption>
        <h3 id={`${id}-titulo`} className="text-xl font-bold">{titulo}</h3>
        <p id={`${id}-desc`} className="sr-only">{descricao}</p>
      </figcaption>
      <div className="mt-6" aria-hidden="true">{children}</div>
      <p className="mt-5 text-xs text-tinta-500">Fonte: {fonte}</p>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-azul-700 underline underline-offset-4">Ver dados em tabela</summary>
        <div className="mt-3 overflow-x-auto">{tabela}</div>
      </details>
    </figure>
  );
}

const TABELA = "w-full min-w-[18rem] text-left text-sm [&_td]:border-t [&_td]:border-tinta-200 [&_td]:p-2 [&_th]:p-2 [&_thead]:bg-tinta-50 [&_tbody_th]:border-t [&_tbody_th]:border-tinta-200 [&_tbody_th]:font-normal";

/** Parte de um todo com 2 componentes: barra 100% com 2px de respiro entre segmentos e rótulo direto. */
export function GraficoParticao({ id, titulo, fonte, partes }: { id: string; titulo: string; fonte: string; partes: { sigla: string; nome: string; percentual: number }[] }) {
  const cores = [COR_1, COR_2];
  return (
    <Figura
      id={id}
      titulo={titulo}
      fonte={fonte}
      descricao={partes.map((p) => `${p.nome} (${p.sigla}): ${p.percentual}%`).join("; ")}
      tabela={
        <table className={TABELA}>
          <thead><tr><th scope="col">Segmento</th><th scope="col">Participação na frota</th></tr></thead>
          <tbody>{partes.map((p) => <tr key={p.sigla}><th scope="row">{p.nome} ({p.sigla})</th><td>{p.percentual}%</td></tr>)}</tbody>
        </table>
      }
    >
      <div className="flex h-12 gap-[2px]">
        {partes.map((p, i) => (
          <div key={p.sigla} style={{ width: `${p.percentual}%`, background: cores[i] }} className={i === 0 ? "rounded-l-[4px]" : "rounded-r-[4px]"} />
        ))}
      </div>
      <div className="mt-3 flex gap-[2px]">
        {partes.map((p, i) => (
          <div key={p.sigla} style={{ width: `${p.percentual}%` }} className={i === partes.length - 1 ? "text-right" : ""}>
            <p className="flex items-center gap-2 font-display text-3xl font-extrabold text-tinta-900 md:text-4xl" style={i === partes.length - 1 ? { justifyContent: "flex-end" } : undefined}>
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: cores[i] }} />{p.percentual}%
            </p>
            <p className="font-semibold text-tinta-900">{p.sigla}</p>
            <p className="text-sm text-tinta-600">{p.nome}</p>
          </div>
        ))}
      </div>
    </Figura>
  );
}

/** Barras horizontais de série única (magnitude): uma cor, valor rotulado na ponta, base reta e ponta arredondada. */
export function GraficoBarras({ id, titulo, fonte, itens, unidade }: { id: string; titulo: string; fonte: string; itens: { rotulo: string; valor: number }[]; unidade: string }) {
  const max = Math.max(...itens.map((i) => i.valor));
  return (
    <Figura
      id={id}
      titulo={titulo}
      fonte={fonte}
      descricao={itens.map((i) => `${i.rotulo}: ${fmt(i.valor)} ${unidade}`).join("; ")}
      tabela={
        <table className={TABELA}>
          <thead><tr><th scope="col">Tipo</th><th scope="col">Quantidade de {unidade}</th></tr></thead>
          <tbody>{itens.map((i) => <tr key={i.rotulo}><th scope="row">{i.rotulo}</th><td className="tabular-nums">{fmt(i.valor)}</td></tr>)}</tbody>
        </table>
      }
    >
      <ul className="grid gap-5">
        {itens.map((i) => (
          <li key={i.rotulo}>
            <p className="mb-1.5 text-sm font-semibold text-tinta-800">{i.rotulo}</p>
            <div className="flex items-center gap-3">
              <div className="h-6 rounded-r-[4px]" style={{ width: `${(i.valor / max) * 78}%`, background: COR_1 }} />
              <span className="shrink-0 font-display text-lg font-bold tabular-nums text-tinta-900">{fmt(i.valor)}</span>
            </div>
          </li>
        ))}
      </ul>
    </Figura>
  );
}

/** Faixas (mínimo–máximo) em escala 0–100%: grade recessiva e rótulo da faixa ao lado da marca. */
export function GraficoFaixas({ id, titulo, fonte, itens }: { id: string; titulo: string; fonte: string; itens: { rotulo: string; min: number; max: number }[] }) {
  const cores = [COR_2, COR_1];
  return (
    <Figura
      id={id}
      titulo={titulo}
      fonte={fonte}
      descricao={itens.map((i) => `${i.rotulo}: entre ${i.min}% e ${i.max}%`).join("; ")}
      tabela={
        <table className={TABELA}>
          <thead><tr><th scope="col">Região</th><th scope="col">Empresas privadas com frota terceirizada</th></tr></thead>
          <tbody>{itens.map((i) => <tr key={i.rotulo}><th scope="row">{i.rotulo}</th><td>{i.min}% a {i.max}%</td></tr>)}</tbody>
        </table>
      }
    >
      <div className="relative">
        {/* grade recessiva */}
        <div className="pointer-events-none absolute inset-0 flex justify-between">
          {[0, 25, 50, 75, 100].map((t) => <span key={t} className="h-full w-px bg-tinta-100" />)}
        </div>
        <ul className="relative grid gap-6 py-2">
          {itens.map((i, k) => (
            <li key={i.rotulo}>
              <p className="mb-1.5 text-sm font-semibold text-tinta-800">{i.rotulo}</p>
              <div className="relative h-7">
                <div className="absolute inset-y-0 rounded-[4px]" style={{ left: `${i.min}%`, width: `${i.max - i.min}%`, background: cores[k % 2] }} />
                <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 font-display text-base font-bold text-tinta-900" style={{ left: `${i.max}%`, ...(i.max > 75 ? { left: "auto", right: `${100 - i.min}%`, paddingLeft: 0, paddingRight: "0.5rem" } : {}) }}>
                  {i.min}–{i.max}%
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex justify-between text-xs text-tinta-500">
          {[0, 25, 50, 75, 100].map((t) => <span key={t}>{t}%</span>)}
        </div>
      </div>
    </Figura>
  );
}
