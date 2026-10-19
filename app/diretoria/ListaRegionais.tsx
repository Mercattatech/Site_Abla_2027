"use client";

import { useMemo, useState } from "react";
import { normalizar } from "@/lib/site";
import { Icone } from "@/components/ui/Icone";

type Regional = { regiao: string; nome: string; cidade: string; ufs: string[] };

/** Tabela de diretores regionais com filtro por nome, cidade, estado ou região. */
export function ListaRegionais({ regionais }: { regionais: Regional[] }) {
  const [termo, setTermo] = useState("");
  const filtrados = useMemo(() => {
    const t = normalizar(termo.trim());
    if (!t) return regionais;
    return regionais.filter((r) => normalizar(`${r.regiao} ${r.nome} ${r.cidade} ${r.ufs.join(" ")}`).includes(t));
  }, [termo, regionais]);

  return (
    <div className="mt-6">
      <label htmlFor="filtro-regionais" className="mb-1.5 block font-semibold">Filtrar por nome, cidade, estado ou região</label>
      <div className="relative max-w-md">
        <Icone nome="filtro" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-tinta-500" />
        <input
          id="filtro-regionais"
          type="search"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Ex.: MG, Curitiba, Região 9"
          className="min-h-12 w-full rounded-md border-2 border-tinta-500 bg-white pl-10 pr-3 focus:border-azul-600 focus:outline-none"
        />
      </div>
      <p aria-live="polite" className="mt-2 text-sm text-tinta-600">
        {filtrados.length === regionais.length ? `${regionais.length} diretores regionais` : `${filtrados.length} de ${regionais.length} diretores regionais`}
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-tinta-200" tabIndex={0} role="region" aria-label="Tabela de diretores regionais">
        <table className="w-full min-w-[36rem] text-left">
          <caption className="sr-only">Diretores regionais da ABLA, triênio 2024/2026</caption>
          <thead className="bg-tinta-50 text-sm">
            <tr>
              <th scope="col" className="p-4">Região</th>
              <th scope="col" className="p-4">Diretor(a)</th>
              <th scope="col" className="p-4">Cidade</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tinta-200">
            {filtrados.map((r) => (
              <tr key={r.regiao}>
                <td className="p-4 font-semibold text-azul-800">{r.regiao}</td>
                <th scope="row" className="p-4 font-semibold">{r.nome}</th>
                <td className="p-4 text-tinta-600">{r.cidade}</td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-tinta-600">Nenhum diretor regional encontrado para “{termo}”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
