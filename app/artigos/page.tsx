import { meta } from "@/lib/seo";
import { artigos, resumo } from "@/lib/conteudo";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { ListaConteudo } from "@/components/conteudo/ListaConteudo";

export const metadata = meta({
  titulo: "Artigos assinados",
  descricao: "Artigos de opinião de dirigentes da ABLA e especialistas sobre tributação, mercado, gestão e o futuro da locação de veículos.",
  caminho: "/artigos",
});

export default function Artigos() {
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Notícias", href: "/noticias" }, { nome: "Artigos", href: "/artigos" }]}
        sobretitulo="Artigos"
        titulo="Artigos assinados"
        intro={<p>Opinião e análise de dirigentes da ABLA e especialistas que conhecem o setor de locação.</p>}
      />
      <NavSecao secao="Notícias" atual="/artigos" />
      <div className="secao">
        <div className="container-site">
          <ListaConteudo
            tipo="artigo"
            itens={artigos().map((a) => ({ slug: a.slug, href: `/artigo/${a.slug}`, titulo: a.title, data: a.date, resumo: resumo(a.body), imagem: a.image, autor: a.author.name, cargo: a.author.role }))}
          />
        </div>
      </div>
    </>
  );
}
