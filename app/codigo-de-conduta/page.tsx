import { meta } from "@/lib/seo";
import inst from "@/content/institucional.json";
import { slugify } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Blocos, type Bloco } from "@/components/ui/TextoRico";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";

export const metadata = meta({
  titulo: "Código de conduta",
  descricao: "O código de conduta do setor de locação de veículos, mantido e acompanhado pela ABLA: livre iniciativa, concorrência leal e relacionamento ético.",
  caminho: "/codigo-de-conduta",
});

type Secao = { titulo: string; blocos: Bloco[] };

export default function CodigoDeConduta() {
  const cc = inst.codigoDeConduta as { pdf: string | null; versao: string | null; secoes: Secao[] };
  const temTexto = cc.secoes.length > 0;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Código de conduta", href: "/codigo-de-conduta" }]}
        sobretitulo="Quem Somos"
        titulo="Código de conduta"
        intro={
          <p>
            Em benefício da livre iniciativa, da concorrência leal e da modernização das condições de trabalho, a ABLA mantém e acompanha o cumprimento do código de conduta do setor de locação de veículos. A partir de normas morais, comportamentais e técnicas, a associação orienta as locadoras para um relacionamento ético com seus públicos internos e externos.
          </p>
        }
        acoes={cc.pdf ? <BotaoLink href={cc.pdf} iconeAntes="download" data-track="file_download" data-track-params={JSON.stringify({ file_name: "codigo-de-conduta.pdf" })}>Baixar o código em PDF</BotaoLink> : undefined}
      />
      <NavSecao secao="Quem Somos" atual="/codigo-de-conduta" />

      <div className="secao">
        <div className="container-site">
          {temTexto ? (
            <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
              {/* Índice lateral */}
              <nav aria-label="Índice do código de conduta" className="lg:sticky lg:top-36 lg:self-start">
                <p className="font-display font-bold">Índice</p>
                <ol className="mt-3 grid gap-1 text-sm">
                  {cc.secoes.map((s) => (
                    <li key={s.titulo}><a href={`#${slugify(s.titulo)}`} className="link">{s.titulo}</a></li>
                  ))}
                </ol>
              </nav>
              <div className="prosa">
                {cc.versao && <p className="text-sm text-tinta-500">Versão: {cc.versao}</p>}
                {cc.secoes.map((s) => (
                  <section key={s.titulo} id={slugify(s.titulo)} aria-labelledby={`${slugify(s.titulo)}-t`}>
                    <h2 id={`${slugify(s.titulo)}-t`}>{s.titulo}</h2>
                    <Blocos blocos={s.blocos} nivelBase={3} />
                  </section>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto flex max-w-2xl gap-4 rounded-lg border-l-4 border-azul-600 bg-azul-50 p-6">
              <Icone nome="documento" tamanho={28} className="shrink-0 text-azul-700" />
              <div>
                <h2 className="text-xl font-bold">Texto integral do código</h2>
                <p className="mt-2 text-tinta-700">
                  O texto integral do código de conduta será disponibilizado nesta página. Enquanto isso, solicite uma cópia pelo e-mail{" "}
                  <a href="mailto:abla@abla.com.br?subject=C%C3%B3digo%20de%20conduta" className="link font-semibold">abla@abla.com.br</a>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
