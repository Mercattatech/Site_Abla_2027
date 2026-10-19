import { meta } from "@/lib/seo";
import { noticias, resumo } from "@/lib/conteudo";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { ListaConteudo } from "@/components/conteudo/ListaConteudo";

export const metadata = meta({
  titulo: "Notícias do setor de locação de veículos",
  descricao: "Notícias da ABLA e do setor de locação de veículos: tributação, eventos, mercado, capacitação e a atuação da associação.",
  caminho: "/noticias",
});

export default function Noticias() {
  const lista = noticias();
  const temas = [...new Set(lista.map((n) => n.tema).filter(Boolean))].sort() as string[];
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Notícias", href: "/noticias" }]}
        sobretitulo="Notícias"
        titulo="Notícias"
        intro={<p>O que está acontecendo no setor de locação de veículos e na ABLA.</p>}
      />
      <NavSecao secao="Notícias" atual="/noticias" />
      <div className="secao">
        <div className="container-site">
          <ListaConteudo
            tipo="noticia"
            temas={temas}
            itens={lista.map((n) => ({ slug: n.slug, href: `/noticia/${n.slug}`, titulo: n.title, data: n.date, resumo: resumo(n.body), imagem: n.image, tema: n.tema }))}
          />
        </div>
      </div>
    </>
  );
}
