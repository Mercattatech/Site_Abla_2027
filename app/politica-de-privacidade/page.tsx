import Link from "next/link";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { BotaoPreferenciasCookies } from "@/components/layout/CookieBanner";
import { Icone } from "@/components/ui/Icone";

export const metadata = meta({
  titulo: "Política de privacidade e cookies",
  descricao: "Como o site da ABLA trata dados pessoais e usa cookies, em conformidade com a LGPD.",
  caminho: "/politica-de-privacidade",
});

// [PENDENTE CLIENTE] Texto jurídico final (validação pelo jurídico da ABLA), CNPJ do controlador,
// nome e contato do Encarregado (DPO) e prazos de retenção. O conteúdo abaixo descreve com precisão
// o funcionamento técnico deste site e serve de base para a versão final.
const INDICE = [
  ["quem-somos", "Quem é o controlador"],
  ["dados", "Quais dados coletamos e para quê"],
  ["cookies", "Cookies e tecnologias semelhantes"],
  ["terceiros", "Conteúdos e serviços de terceiros"],
  ["compartilhamento", "Compartilhamento"],
  ["direitos", "Seus direitos"],
  ["contato", "Como falar com a ABLA sobre privacidade"],
];

export default function Privacidade() {
  return (
    <>
      <CabecalhoPagina tom="claro" migalhas={[{ nome: "Política de privacidade e cookies", href: "/politica-de-privacidade" }]} titulo="Política de privacidade e cookies" intro={<p>Transparência sobre como este site usa dados pessoais e cookies, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>} />
      <div className="secao">
        <div className="container-site grid gap-10 lg:grid-cols-[15rem_1fr]">
          <nav aria-label="Índice da política" className="lg:sticky lg:top-36 lg:self-start">
            <p className="font-display font-bold">Nesta página</p>
            <ol className="mt-3 grid gap-1 text-sm">{INDICE.map(([id, t]) => <li key={id}><a href={`#${id}`} className="link">{t}</a></li>)}</ol>
          </nav>
          <div className="prosa">
            <div className="flex gap-3 rounded-lg border-l-4 border-sol-600 bg-sol-50 p-4 text-sm">
              <Icone nome="info" className="mt-0.5 shrink-0 text-sol-800" />
              <p className="text-tinta-800">Versão preliminar em validação jurídica pela ABLA.</p>
            </div>

            <h2 id="quem-somos">Quem é o controlador</h2>
            <p>
              {site.nomeCompleto} ({site.nome}), {site.unidades[0].endereco}, {site.unidades[0].bairro}, {site.unidades[0].cidade}/{site.unidades[0].uf}, CEP {site.unidades[0].cep}.
              {site.cnpj ? ` CNPJ ${site.cnpj}.` : null}
            </p>

            <h2 id="dados">Quais dados coletamos e para quê</h2>
            <ul>
              <li><strong>Formulário de contato:</strong> nome, e-mail, telefone (opcional), empresa (opcional), assunto e mensagem, usados exclusivamente para responder à sua mensagem. Base legal: consentimento, registrado no envio.</li>
              <li><strong>Proposta de parceria:</strong> empresa, segmento, nome, e-mail, telefone (opcional) e mensagem, usados para avaliar e responder à proposta. Base legal: consentimento.</li>
              <li><strong>Newsletter:</strong> nome e e-mail, usados para enviar notícias e convites da ABLA. Base legal: consentimento, que pode ser revogado a qualquer momento pelo link de cancelamento presente em cada e-mail.</li>
              <li><strong>Cadastro de associado e Área do Associado:</strong> feitos na plataforma de associados da ABLA (Associatec), que tem política de privacidade própria.</li>
            </ul>

            <h2 id="cookies">Cookies e tecnologias semelhantes</h2>
            <ul>
              <li><strong>Essenciais (sempre ativos):</strong> guardam no seu navegador a sua escolha sobre cookies e se você dispensou avisos do site. Não identificam você.</li>
              <li><strong>Medição (opcionais):</strong> Google Analytics, carregado pelo Google Tag Manager, para estatísticas de uso. <strong>Só são ativados depois do seu consentimento.</strong></li>
              <li><strong>Marketing (opcionais):</strong> medição de campanhas da ABLA em outros sites. Só com o seu consentimento.</li>
            </ul>
            <p>Você pode mudar a sua escolha quando quiser: <BotaoPreferenciasCookies /></p>

            <h2 id="terceiros">Conteúdos e serviços de terceiros</h2>
            <p>
              Vídeos do YouTube (modo de privacidade aprimorada, youtube-nocookie.com) e mapas do Google Maps só são carregados quando você clica para assisti-los ou exibi-los. Links para WhatsApp, redes sociais, Uniabla, PriceFleet, Sympla e outros sites abrem serviços de terceiros, com políticas próprias.
            </p>

            <h2 id="compartilhamento">Compartilhamento</h2>
            <p>A ABLA não vende dados pessoais. Os dados podem ser processados por fornecedores que operam o site, a ferramenta de e-mail e o sistema de associados, apenas para as finalidades descritas acima.</p>

            <h2 id="direitos">Seus direitos</h2>
            <p>Você pode pedir confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação dos dados tratados com consentimento, informação sobre compartilhamento e revogação do consentimento (art. 18 da LGPD).</p>

            <h2 id="contato">Como falar com a ABLA sobre privacidade</h2>
            <p>
              Escreva para <a href="mailto:abla@abla.com.br?subject=Privacidade%20e%20dados%20pessoais">abla@abla.com.br</a> com o assunto “Privacidade e dados pessoais” ou use o <Link href="/contato">formulário de contato</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
