import Link from "next/link";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

export const metadata = meta({
  titulo: "Área do Associado",
  descricao: "Acesse a Área do Associado da ABLA: convênios, condições com montadoras, bancos e corretoras, atualização de cadastro e ferramentas exclusivas.",
  caminho: "/area-do-associado",
});

const DENTRO: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "carro", titulo: "Convênios com montadoras", texto: "Os descontos e a política comercial de cada montadora conveniada." },
  { icone: "banco", titulo: "Condições de financiamento", texto: "Condições de juros negociadas com os bancos parceiros." },
  { icone: "escudo", titulo: "Corretoras de seguros parceiras", texto: "Produtos e descontos voltados para o setor de locação." },
  { icone: "usuario", titulo: "Atualização de cadastro", texto: "Mantenha os dados da sua locadora em dia." },
];

const ATALHOS: { icone: NomeIcone; titulo: string; texto: string; href: string; externo?: boolean }[] = [
  { icone: "cifrao", titulo: "Benefícios", texto: "Tudo o que a associação oferece", href: "/beneficios" },
  { icone: "balanca", titulo: "Assessoria", texto: "Jurídico, fiscal e operacional", href: "/beneficios#servicos" },
  { icone: "telefone", titulo: "0800 777 4200", texto: "Atendimento ao associado (fora de SP)", href: "tel:08007774200" },
  { icone: "livro", titulo: "Perguntas & Respostas", texto: "49 respostas da assessoria", href: "/perguntas-frequentes" },
  { icone: "capelo", titulo: "Uniabla", texto: "Cursos para a sua equipe", href: site.links.uniabla, externo: true },
  { icone: "grafico", titulo: "PriceFleet – Preço Justo", texto: "Sistema de precificação", href: site.links.pricefleet, externo: true },
];

export default function AreaDoAssociado() {
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Área do Associado", href: "/area-do-associado" }]}
        sobretitulo="Exclusivo para associados"
        titulo="Área do Associado"
        intro={<p>Acesse com o seu login (CPF ou CNPJ) e senha para consultar convênios, condições exclusivas e atualizar o cadastro da sua locadora.</p>}
        acoes={
          <div className="flex flex-col items-start">
            <BotaoLink href={site.links.loginAssociatec} tamanho="lg" iconeAntes="cadeado" data-track="member_area_click" data-track-params={JSON.stringify({ cta_location: "area_associado_login" })}>
              Acessar a Área do Associado
            </BotaoLink>
            <p className="mt-2 text-sm text-azul-100">Abre em nova aba, no sistema de associados da ABLA (sistema.abla.com.br).</p>
          </div>
        }
      />

      <Secao id="o-que-tem" titulo="O que você encontra lá dentro">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DENTRO.map((d) => (
            <li key={d.titulo} className="rounded-lg border border-tinta-200 p-5">
              <Icone nome={d.icone} tamanho={26} className="text-azul-600" />
              <h3 className="mt-3 text-lg font-bold">{d.titulo}</h3>
              <p className="mt-1 text-sm text-tinta-600">{d.texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao id="atalhos" tom="cinza" titulo="Atalhos do associado">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ATALHOS.map((a) => (
            <li key={a.titulo}>
              <a href={a.href} {...(a.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 rounded-lg bg-white p-5 hover:shadow-elevado">
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-azul-700 text-white group-hover:bg-sol-500 group-hover:text-azul-900"><Icone nome={a.icone} /></span>
                <span>
                  <span className="flex items-center gap-1 font-display text-lg font-bold text-azul-900 group-hover:underline">{a.titulo}{a.externo && <Icone nome="externo" tamanho={14} />}</span>
                  <span className="text-sm text-tinta-600">{a.texto}</span>
                  {a.externo && <span className="sr-only"> (abre em nova aba)</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao id="esqueci-senha" titulo="Problemas para entrar?">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-tinta-200 p-6">
            <h3 className="text-lg font-bold">Esqueci minha senha</h3>
            <p className="mt-2 text-tinta-700">
              Na tela de acesso da Área do Associado, clique em <strong>“Esqueceu a senha? Clique aqui.”</strong> e siga as instruções para criar uma nova senha.
            </p>
            <a href={site.links.loginAssociatec} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block font-semibold">Ir para a tela de acesso<span className="sr-only"> (abre em nova aba)</span></a>
          </div>
          <div className="rounded-xl border border-tinta-200 p-6">
            <h3 className="text-lg font-bold">Ainda com dificuldade?</h3>
            <p className="mt-2 text-tinta-700">
              Fale com a ABLA: <a href="tel:08007774200" className="link font-semibold">0800 777 4200</a> (fora de SP), <a href="tel:+551150874100" className="link font-semibold">(11) 5087-4100</a> ou <a href="mailto:abla@abla.com.br?subject=Acesso%20%C3%A0%20%C3%81rea%20do%20Associado" className="link font-semibold">abla@abla.com.br</a>.
            </p>
          </div>
        </div>
      </Secao>

      <section aria-labelledby="nao-associado" className="bg-sol-500 text-azul-900">
        <div className="container-site flex flex-col gap-5 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="nao-associado" className="text-3xl font-extrabold">Ainda não é associado?</h2>
            <p className="mt-1 text-lg">Veja quem pode se associar, os documentos e como fazer o cadastro.</p>
          </div>
          <Link href="/associe-se" data-track="associe_cta_click" data-track-params={JSON.stringify({ cta_location: "area_associado" })} className="inline-flex min-h-14 shrink-0 items-center gap-2 rounded-md bg-azul-700 px-7 font-display text-lg font-bold text-white hover:bg-azul-600">
            Quero ser associado <Icone nome="seta" />
          </Link>
        </div>
      </section>
    </>
  );
}
