import Link from "next/link";
import { meta } from "@/lib/seo";
import setor from "@/content/setor.json";
import associacao from "@/content/associacao.json";
import { PERGUNTAS, perguntaPorSlug } from "@/lib/faq";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Blocos } from "@/components/ui/TextoRico";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";

export const metadata = meta({
  titulo: "Como abrir uma locadora de veículos",
  descricao: "Guia para empreendedores: o que é a atividade de locação, legislação, SEBRAE, cursos SEST/SENAT e Uniabla, e a filiação provisória da ABLA para locadoras recém-abertas.",
  caminho: "/como-abrir-uma-locadora",
});

const LEITURAS = [
  "modelo-de-contrato-de-locacao",
  "documentos-do-motorista-adicional",
  "exigir-cartao-de-credito-ou-caucao",
  "procedimento-para-multas-cometidas-por-locatarios",
  "locacao-e-isenta-de-pis-e-cofins",
  "desconto-de-ipva-para-locadoras",
  "tempo-minimo-para-vender-o-veiculo-da-locadora",
];

export default function ComoAbrir() {
  const legislacao = perguntaPorSlug("legislacao-para-abrir-uma-locadora")!;
  const leituras = LEITURAS.map((s) => PERGUNTAS.find((p) => p.slug === s)!).filter(Boolean);
  const passo = "flex gap-5 rounded-xl border border-tinta-200 bg-white p-6 md:p-8";
  const num = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-azul-700 font-display text-lg font-bold text-sol-400";
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Setor de Locação", href: "/setor-de-locacao" }, { nome: "Como abrir uma locadora", href: "/como-abrir-uma-locadora" }]}
        sobretitulo="Guia para empreendedores"
        titulo="Como abrir uma locadora de veículos"
        intro={<p>O caminho recomendado pela ABLA para quem quer entrar no setor: entender a atividade, buscar orientação de gestão, capacitar a equipe e contar com a associação desde o início.</p>}
      />
      <NavSecao secao="Setor de Locação" atual="/como-abrir-uma-locadora" />

      <div className="secao">
        <ol className="container-site grid max-w-4xl gap-6">
          <li className={passo}>
            <span className={num} aria-hidden="true">1</span>
            <div>
              <h2 className="text-2xl font-bold">Entenda a atividade</h2>
              <p className="mt-2 text-tinta-700">{setor.definicao}</p>
              <p className="mt-3"><Link href="/setor-de-locacao" className="link font-semibold">Veja os números do setor</Link></p>
            </div>
          </li>
          <li className={passo}>
            <span className={num} aria-hidden="true">2</span>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">Conheça a legislação</h2>
              <div className="prosa mt-2 text-tinta-700"><Blocos blocos={legislacao.resposta} nivelBase={3} /></div>
              <p className="mt-3 text-sm text-tinta-500">Resposta da pergunta frequente “{legislacao.pergunta}”</p>
            </div>
          </li>
          <li className={passo}>
            <span className={num} aria-hidden="true">3</span>
            <div>
              <h2 className="text-2xl font-bold">Busque orientação de gestão no SEBRAE</h2>
              <p className="mt-2 text-tinta-700">{setor.abrir.sebrae}</p>
              <p className="mt-2 text-tinta-700">{setor.abrir.sebrae2}</p>
              <p className="mt-4"><BotaoLink href={site.links.sebrae} variante="contorno">Acessar o portal do SEBRAE</BotaoLink></p>
            </div>
          </li>
          <li className={passo}>
            <span className={num} aria-hidden="true">4</span>
            <div>
              <h2 className="text-2xl font-bold">Capacite a equipe</h2>
              <p className="mt-2 text-tinta-700">{setor.abrir.sestSenat}</p>
              <p className="mt-2 text-tinta-700">A Uniabla, universidade corporativa da ABLA, oferece cursos com temas 100% voltados para locadoras.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <BotaoLink href={site.links.uniablaSestSenat} variante="contorno">Cursos SEST/SENAT</BotaoLink>
                <BotaoLink href={site.links.uniabla} variante="contorno">Portal da Uniabla</BotaoLink>
              </div>
            </div>
          </li>
          <li className={`${passo} border-sol-500 bg-sol-50`}>
            <span className={num} aria-hidden="true">5</span>
            <div>
              <h2 className="text-2xl font-bold">Associe-se desde o início: filiação provisória</h2>
              <p className="mt-2 text-tinta-800">{associacao.provisoria}</p>
              <p className="mt-4">
                <BotaoLink href="/associe-se#filiacao-provisoria" icone="seta" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: "como_abrir" })}>
                  Conheça a filiação provisória
                </BotaoLink>
              </p>
            </div>
          </li>
        </ol>

        <section aria-labelledby="leituras" className="container-site mt-16 max-w-4xl">
          <h2 id="leituras" className="text-2xl font-extrabold">Perguntas frequentes para quem está começando</h2>
          <ul className="mt-5 grid gap-2">
            {leituras.map((p) => (
              <li key={p.id}>
                <Link href={`/perguntas-frequentes/${p.slug}`} className="flex items-start gap-2 rounded-md p-3 hover:bg-azul-50">
                  <Icone nome="chevronDir" tamanho={18} className="mt-1 shrink-0 text-azul-600" />
                  <span className="link">{p.pergunta}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-xl bg-azul-50 p-6">
            <h2 className="text-xl font-bold">Receba as novidades do setor</h2>
            <p className="mt-1 text-tinta-700">Assine a newsletter da ABLA no rodapé desta página para acompanhar notícias, mudanças na legislação e eventos.</p>
          </div>
        </section>
      </div>
    </>
  );
}
