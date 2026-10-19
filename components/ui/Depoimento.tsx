import { VideoYoutube } from "./VideoYoutube";

export type DadosDepoimento = { youtubeId: string; nome: string; empresa: string; titulo: string; citacao?: string | null };

/** Depoimento em vídeo de associado (série "Fala, Associado!"). */
export function Depoimento({ d, nivel = "h3" }: { d: DadosDepoimento; nivel?: "h3" | "h4" }) {
  const H = nivel;
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-tinta-200 bg-white">
      <VideoYoutube id={d.youtubeId} titulo={`Fala, Associado!: ${d.titulo}`} secao="fala_associado" className="rounded-none" />
      <figcaption className="flex flex-1 flex-col gap-1 p-5">
        {d.citacao && <blockquote className="mb-2 text-tinta-700">“{d.citacao}”</blockquote>}
        <H className="text-base font-bold">{d.nome}</H>
        <p className="text-sm text-tinta-500">{d.empresa}</p>
      </figcaption>
    </figure>
  );
}
