import { meta } from "@/lib/seo";
import { eventosRealizados, proximosEventos } from "@/lib/conteudo";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { CardEvento } from "@/components/ui/Cartoes";
import { Secao } from "@/components/ui/Secao";

export const revalidate = 86400;

export const metadata = meta({
  titulo: "Eventos do setor de locação",
  descricao: "EXPO ABLA, Talks, cursos e encontros da ABLA para locadoras de veículos: datas, locais, programação e inscrições.",
  caminho: "/eventos",
});

export default function Eventos() {
  const proximos = proximosEventos();
  const realizados = eventosRealizados();
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Notícias", href: "/noticias" }, { nome: "Eventos", href: "/eventos" }]}
        sobretitulo="Eventos"
        titulo="Eventos"
        intro={<p>A ABLA estimula negócios e a troca de experiências por meio de eventos digitais e presenciais com palestras, painéis, workshops e rodadas de negócios.</p>}
      />
      <NavSecao secao="Notícias" atual="/eventos" />
      <Secao id="proximos" titulo="Próximos eventos">
        {proximos.length ? (
          <ul className="grid gap-5 lg:grid-cols-2">
            {proximos.map((e) => <li key={e.slug}><CardEvento href={`/eventos/${e.slug}`} titulo={e.titulo} dataInicio={e.inicio} dataFim={e.fim} local={`${e.local}${e.local !== e.cidade ? `, ${e.cidade}` : ""}`} tipo={e.tipo} /></li>)}
          </ul>
        ) : (
          <p className="text-tinta-700">Novos eventos serão divulgados em breve. Assine a newsletter no rodapé para ser avisado.</p>
        )}
      </Secao>
      {realizados.length > 0 && (
        <Secao id="realizados" tom="cinza" titulo="Eventos realizados">
          <ul className="grid gap-5 lg:grid-cols-2">
            {realizados.map((e) => <li key={e.slug}><CardEvento href={`/eventos/${e.slug}`} titulo={e.titulo} dataInicio={e.inicio} dataFim={e.fim} local={`${e.local}, ${e.cidade}`} tipo={e.tipo} encerrado /></li>)}
          </ul>
        </Secao>
      )}
    </>
  );
}
