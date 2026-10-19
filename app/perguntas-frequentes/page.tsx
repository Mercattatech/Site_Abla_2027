import { meta } from "@/lib/seo";
import { CATEGORIAS, PERGUNTAS, jsonLdFaq } from "@/lib/faq";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { JsonLd } from "@/components/ui/JsonLd";
import { BotaoLink } from "@/components/ui/Botao";
import { Blocos } from "@/components/ui/TextoRico";
import { CentralDuvidas } from "./CentralDuvidas";

export const metadata = meta({
  titulo: "Perguntas frequentes",
  descricao: "Respostas da assessoria da ABLA sobre multas de trânsito, condutores, contratos, IPVA e tributos, compra e venda de veículos e associação.",
  caminho: "/perguntas-frequentes",
});

export default function PerguntasFrequentes() {
  // As respostas são renderizadas no servidor (SEO e funcionamento sem JavaScript);
  // o componente cliente só filtra o que é exibido.
  const itens = PERGUNTAS.map((p) => ({
    id: p.id,
    slug: p.slug,
    categoria: p.categoria,
    pergunta: p.pergunta,
    resposta: <Blocos blocos={p.resposta} nivelBase={3} />,
  }));
  return (
    <>
      <JsonLd dados={jsonLdFaq(PERGUNTAS)} />
      <CabecalhoPagina
        migalhas={[{ nome: "Contato", href: "/contato" }, { nome: "Perguntas frequentes", href: "/perguntas-frequentes" }]}
        sobretitulo="Central de dúvidas"
        titulo="Perguntas frequentes"
        intro={<p>{PERGUNTAS.length} respostas da assessoria da ABLA para as dúvidas mais comuns das locadoras. Busque por palavra-chave ou navegue por tema.</p>}
      />
      <NavSecao secao="Contato" atual="/perguntas-frequentes" />
      <div className="secao">
        <div className="container-site">
          <CentralDuvidas categorias={CATEGORIAS} itens={itens} />
          <aside aria-labelledby="nao-encontrou" className="mt-14 flex flex-col gap-5 rounded-xl bg-azul-50 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <h2 id="nao-encontrou" className="text-2xl font-extrabold">Não encontrou sua resposta?</h2>
              <p className="mt-1 text-tinta-700">Associados contam com assessoria jurídica, fiscal e operacional. Ligue 0800 777 4200 (fora de SP) ou envie sua pergunta.</p>
            </div>
            <BotaoLink href="/contato?assunto=assessoria" variante="secundario" icone="seta" className="shrink-0">Enviar minha pergunta</BotaoLink>
          </aside>
        </div>
      </div>
    </>
  );
}
