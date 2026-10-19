import { meta } from "@/lib/seo";
import videos from "@/content/videos.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Depoimento } from "@/components/ui/Depoimento";
import { Secao } from "@/components/ui/Secao";
import { VideoYoutube } from "@/components/ui/VideoYoutube";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Vídeos: Fala, Associado!, institucional e eventos",
  descricao: "Depoimentos de locadoras associadas na série Fala, Associado!, o vídeo institucional da ABLA e os destaques da EXPO ABLA.",
  caminho: "/videos",
});

export default function Videos() {
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Notícias", href: "/noticias" }, { nome: "Vídeos", href: "/videos" }]}
        sobretitulo="Vídeos"
        titulo="Vídeos"
        intro={<p>Depoimentos de associados, o vídeo institucional da ABLA e os destaques dos eventos do setor.</p>}
      />
      <NavSecao secao="Notícias" atual="/videos" />
      <Secao id="fala-associado" sobretitulo="Fala, Associado!" titulo="Depoimentos de locadoras associadas" subtitulo={<p>{videos.depoimentos.length} locadoras de diferentes portes e regiões contam como é ser associada à ABLA.</p>}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.depoimentos.map((d) => <Depoimento key={d.youtubeId} d={d} />)}
        </div>
      </Secao>
      <Secao id="institucional" tom="cinza" titulo="Institucional">
        <div className="max-w-3xl">
          <VideoYoutube id={videos.institucional.youtubeId} titulo={videos.institucional.titulo} secao="videos_institucional" />
          <p className="mt-3 font-semibold">{videos.institucional.titulo}</p>
        </div>
      </Secao>
      <Secao id="eventos" titulo="Eventos">
        <div className="grid gap-6 md:grid-cols-2">
          {videos.eventos.map((v) => (
            <div key={v.youtubeId}>
              <VideoYoutube id={v.youtubeId} titulo={v.titulo} secao="videos_eventos" />
              <p className="mt-3 font-semibold">{v.titulo}</p>
            </div>
          ))}
        </div>
      </Secao>
      <CtaAssociacao local="videos" />
    </>
  );
}
