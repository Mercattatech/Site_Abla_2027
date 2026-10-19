import Link from "next/link";
import { meta } from "@/lib/seo";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";

export const metadata = meta({
  titulo: "Acessibilidade",
  descricao: "Compromisso do site da ABLA com a acessibilidade digital (WCAG 2.2 nível AA), recursos disponíveis e canal para relatar barreiras.",
  caminho: "/acessibilidade",
});

export default function Acessibilidade() {
  return (
    <>
      <CabecalhoPagina tom="claro" migalhas={[{ nome: "Acessibilidade", href: "/acessibilidade" }]} titulo="Acessibilidade" intro={<p>Queremos que todas as pessoas consigam usar o site da ABLA, inclusive com leitores de tela, só com o teclado ou com zoom.</p>} />
      <div className="secao">
        <div className="container-site prosa">
          <h2>Nosso compromisso</h2>
          <p>O site foi desenvolvido para atender às Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, nível AA, e é verificado com ferramentas automáticas e testes de navegação por teclado.</p>
          <h2>Recursos do site</h2>
          <ul>
            <li>Link “Pular para o conteúdo” no início de cada página.</li>
            <li>Navegação completa por teclado, com indicador de foco bem visível.</li>
            <li>Zoom do navegador liberado, com o layout adaptado até 400%.</li>
            <li>Contraste de cores verificado em todos os textos e componentes.</li>
            <li>Textos alternativos em imagens e nenhum conteúdo importante só dentro de imagens.</li>
            <li>Gráficos com descrição em texto e tabela de dados.</li>
            <li>Formulários com rótulos, instruções e mensagens de erro que dizem como corrigir.</li>
            <li>Vídeos e mapas que só carregam quando você pede, sem reprodução automática.</li>
          </ul>
          <h2>Limitações conhecidas</h2>
          <ul>
            <li>Os vídeos usam as legendas disponíveis no YouTube. Legendas revisadas e transcrições em texto ainda não estão disponíveis.</li>
            <li>Sistemas externos, como a plataforma de associados (Associatec), Uniabla e Sympla, têm acessibilidade própria.</li>
          </ul>
          <h2>Encontrou uma barreira?</h2>
          <p>
            Conte para a gente pelo <Link href="/contato?assunto=outros">formulário de contato</Link> ou pelo e-mail <a href="mailto:abla@abla.com.br?subject=Acessibilidade%20do%20site">abla@abla.com.br</a>, informando a página e o que aconteceu.
          </p>
        </div>
      </div>
    </>
  );
}
