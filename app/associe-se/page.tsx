import { meta } from "@/lib/seo";
import associacao from "@/content/associacao.json";
import videos from "@/content/videos.json";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { BotaoLink } from "@/components/ui/Botao";
import { Depoimento } from "@/components/ui/Depoimento";
import { Faq } from "@/components/ui/Faq";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { JsonLd } from "@/components/ui/JsonLd";
import { Secao } from "@/components/ui/Secao";
import { Inline, textoPuro } from "@/components/ui/TextoRico";

export const metadata = meta({
  titulo: "Associe-se à ABLA",
  descricao: "Quem pode se associar, documentos, filiação provisória para locadoras recém-abertas, Projeto ISA e como fazer o cadastro. Faça parte da associação das locadoras.",
  caminho: "/associe-se",
});

/** Botão que leva ao cadastro no Associatec, com aviso de ambiente externo (diagnóstico 9). */
function CtaCadastro({ local, claro, centralizado }: { local: string; claro?: boolean; centralizado?: boolean }) {
  return (
    <div className={centralizado ? "flex flex-col items-center text-center" : "flex flex-col items-start"}>
      <BotaoLink
        href={site.links.cadastroAssociatec}
        tamanho="lg"
        data-track="associe_outbound"
        data-track-params={JSON.stringify({ cta_location: local })}
      >
        Quero ser associado
      </BotaoLink>
      <p className={`mt-2 flex items-center gap-1.5 text-sm ${claro ? "text-azul-100" : "text-tinta-600"}`}>
        <Icone nome="cadeado" tamanho={14} /> O cadastro abre em nova aba, na plataforma de associados da ABLA (Associatec).
      </p>
    </div>
  );
}

const MOTIVOS: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "cifrao", titulo: "Economia na frota", texto: "Condições exclusivas com montadoras, taxas diferenciadas com bancos e corretoras de seguros parceiras." },
  { icone: "balanca", titulo: "Assessoria especializada", texto: "Apoio jurídico, fiscal e operacional, prevenção a fraudes e atendimento 0800." },
  { icone: "predio", titulo: "Representação do setor", texto: "Uma voz nacional para as locadoras, com os mesmos direitos para empresas de todos os portes." },
];

export default function AssocieSe() {
  const { perfil, documentos } = associacao;
  return (
    <>
      <JsonLd
        dados={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: associacao.faq.map((f) => ({ "@type": "Question", name: f.pergunta, acceptedAnswer: { "@type": "Answer", text: textoPuro(f.resposta) } })),
        }}
      />
      <CabecalhoPagina
        migalhas={[{ nome: "Associe-se", href: "/associe-se" }]}
        sobretitulo="Associe-se"
        titulo="Faça parte da associação das locadoras do Brasil"
        intro={<p>Desde 1977, a ABLA representa as locadoras de veículos. Veja se a sua empresa pode se associar, separe os documentos e faça o cadastro on-line.</p>}
        acoes={<CtaCadastro local="associe_topo" claro />}
        lateral={
          <ul className="grid gap-3">
            {MOTIVOS.map((m) => (
              <li key={m.titulo} className="flex gap-4 rounded-lg bg-azul-800 p-4">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-sol-500 text-azul-900"><Icone nome={m.icone} /></span>
                <span><strong className="block text-white">{m.titulo}</strong><span className="text-sm text-azul-100">{m.texto}</span></span>
              </li>
            ))}
          </ul>
        }
      />

      <nav aria-label="Etapas desta página" className="border-b border-tinta-200 bg-white">
        <ul className="container-site flex gap-1 overflow-x-auto py-2">
          {[["#quem-pode", "Quem pode"], ["#como-funciona", "Como funciona"], ["#documentos", "Documentos"], ["#filiacao-provisoria", "Filiação provisória"], ["#projeto-isa", "Projeto ISA"], ["#investimento", "Investimento"], ["#duvidas", "Dúvidas"]].map(([h, r]) => (
            <li key={h} className="shrink-0"><a href={h} className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold text-azul-800 hover:bg-azul-50">{r}</a></li>
          ))}
        </ul>
      </nav>

      {/* Quem pode se associar */}
      <Secao id="quem-pode" sobretitulo="Perfil da empresa" titulo="Quem pode se associar" subtitulo={<p>{perfil.intro}</p>}>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border-2 border-sucesso-600 bg-sucesso-50 p-6 lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xl font-bold !text-sucesso-700"><Icone nome="checkCirculo" /> Atividades aceitas (CNAE)</h3>
            <ul className="mt-4 grid gap-3">
              {perfil.cnaes.map((c) => (
                <li key={c.codigo} className="flex flex-col gap-1 rounded-md bg-white p-4 sm:flex-row sm:items-center sm:gap-4">
                  <span className="font-display text-lg font-extrabold tabular-nums text-azul-800">CNAE {c.codigo}</span>
                  <span className="text-tinta-800">{c.descricao}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex gap-2 text-tinta-800"><Icone nome="info" className="mt-1 shrink-0 text-azul-600" />{perfil.regras[0]}</p>
          </div>
          <div className="rounded-xl border-2 border-erro-600 bg-erro-50 p-6">
            <h3 className="flex items-center gap-2 text-xl font-bold !text-erro-700"><Icone nome="xCirculo" /> Não são aceitas</h3>
            <ul className="mt-4 grid gap-3">
              {perfil.exclusoes.map((e) => <li key={e} className="flex gap-2 text-tinta-800"><Icone nome="fechar" tamanho={18} className="mt-1 shrink-0 text-erro-600" />{e}</li>)}
            </ul>
          </div>
        </div>
      </Secao>

      {/* Como funciona */}
      <Secao id="como-funciona" tom="cinza" sobretitulo="Passo a passo" titulo="Como funciona a associação">
        <ol className="grid gap-4 md:grid-cols-5">
          {associacao.passos.map((p, i) => (
            <li key={p.titulo} className="relative flex flex-col rounded-lg bg-white p-5">
              <span aria-hidden="true" className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-azul-700 font-display text-lg font-bold text-sol-400">{i + 1}</span>
              <h3 className="text-lg font-bold">{p.titulo}</h3>
              <p className="mt-1 text-sm text-tinta-700">{p.texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8"><CtaCadastro local="associe_passos" /></div>
      </Secao>

      {/* Documentos: duas colunas */}
      <Secao id="documentos" sobretitulo="Processo associativo" titulo="Documentação" subtitulo={<p>Para dar início ao processo de filiação, preencha suas informações e insira os documentos indicados na plataforma de cadastro.</p>}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-tinta-200 p-6">
            <h3 className="text-xl font-bold">Filiação regular</h3>
            <p className="mt-1 text-sm text-tinta-600">Para locadoras em operação</p>
            <ul className="mt-4 grid gap-3">
              {documentos.regular.map((d) => <li key={d} className="flex gap-3"><Icone nome="documento" className="mt-0.5 shrink-0 text-azul-600" />{d}</li>)}
            </ul>
            <p className="mt-4 text-sm text-tinta-600">Obs.: {documentos.regularObs}</p>
          </div>
          <div id="filiacao-provisoria" className="rounded-xl border-2 border-sol-500 bg-sol-50 p-6">
            <h3 className="text-xl font-bold">Filiação provisória</h3>
            <p className="mt-1 text-sm text-tinta-700">Para locadoras recém-constituídas, ainda sem operação</p>
            <p className="mt-4 text-tinta-800">{associacao.provisoria}</p>
            <ul className="mt-4 grid gap-3">
              {documentos.provisoria.map((d) => <li key={d} className="flex gap-3"><Icone nome="documento" className="mt-0.5 shrink-0 text-azul-600" />{d}</li>)}
            </ul>
          </div>
        </div>
      </Secao>

      {/* Projeto ISA */}
      <section id="projeto-isa" aria-labelledby="isa-t" className="sobre-escuro bg-azul-900 text-white">
        <div className="container-site grid gap-8 py-14 md:grid-cols-[auto_1fr] md:py-20">
          <span aria-hidden="true" className="grid h-20 w-20 place-items-center rounded-xl bg-sol-500 font-display text-2xl font-extrabold text-azul-900">ISA</span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-sol-400">Integração Sindloc-ABLA</p>
            <h2 id="isa-t" className="mt-1 text-3xl font-extrabold !text-white">Uma só contribuição, os benefícios das duas entidades</h2>
            {associacao.isa.map((p, i) => <p key={i} className={`mt-4 max-w-3xl ${i === 2 ? "text-sm text-azul-200" : "text-lg text-azul-100"}`}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Investimento */}
      <Secao id="investimento" sobretitulo="Investimento" titulo="Taxa de adesão e contribuição associativa" subtitulo={<p>{associacao.investimento.texto}</p>}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {associacao.investimento.emails.map((e) => (
            <li key={e}>
              <a href={`mailto:${e}?subject=Associa%C3%A7%C3%A3o%20%C3%A0%20ABLA`} data-track="contact_click" data-track-params={JSON.stringify({ channel: "email", purpose: "associacao" })} className="flex items-center gap-4 rounded-lg border border-tinta-200 p-5 hover:bg-azul-50">
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-azul-700 text-white"><Icone nome="email" /></span>
                <span className="link break-all font-semibold">{e}</span>
              </a>
            </li>
          ))}
        </ul>
      </Secao>

      {/* Prova social */}
      <Secao id="depoimentos" tom="cinza" sobretitulo="Fala, Associado!" titulo="O que dizem as locadoras associadas" acoes={<BotaoLink href="/videos#fala-associado" variante="contorno">Ver os 8 depoimentos</BotaoLink>}>
        <div className="grid gap-6 md:grid-cols-3">
          {videos.depoimentos.slice(5, 8).map((d) => <Depoimento key={d.youtubeId} d={d} />)}
        </div>
      </Secao>

      {/* FAQ da associação */}
      <Secao id="duvidas" sobretitulo="Dúvidas" titulo="Perguntas sobre a associação">
        <div className="max-w-4xl">
          <Faq itens={associacao.faq.map((f, i) => ({ id: `assoc-${i}`, pergunta: f.pergunta, resposta: <p><Inline texto={f.resposta} /></p>, categoria: "associacao" }))} />
        </div>
      </Secao>

      {/* CTA final */}
      <section aria-labelledby="final-t" className="bg-sol-500 text-azul-900">
        <div className="container-site flex flex-col items-center py-14 text-center md:py-20">
          <h2 id="final-t" className="max-w-2xl text-3xl font-extrabold md:text-4xl">Pronto para fortalecer a sua locadora?</h2>
          <p className="mt-3 max-w-xl text-lg">Separe os documentos e faça o cadastro on-line, na plataforma de associados da ABLA.</p>
          <div className="mt-8 rounded-xl bg-white p-6"><CtaCadastro local="associe_fim" centralizado /></div>
          <p className="mt-6">Prefere conversar antes? <a href="mailto:relacionamento@abla.com.br" className="font-bold underline underline-offset-4">relacionamento@abla.com.br</a></p>
        </div>
      </section>
    </>
  );
}
