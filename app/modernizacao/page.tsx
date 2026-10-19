import Link from "next/link";
import { meta } from "@/lib/seo";
import inst from "@/content/institucional.json";
import { ehExterno } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Como atuamos",
  descricao: "Abrangência nacional, qualificação, crescimento, conduta, network, comunicação e governança: como a ABLA moderniza o setor de locação de veículos.",
  caminho: "/modernizacao",
});

export default function ComoAtuamos() {
  const c = inst.comoAtuamos;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Como atuamos", href: "/modernizacao" }]}
        sobretitulo="Modernização do setor"
        titulo="Como atuamos"
        intro={<p>{c.intro}</p>}
      />
      <NavSecao secao="Quem Somos" atual="/modernizacao" />

      <section aria-label="Frentes de atuação" className="secao">
        <div className="container-site">
          <nav aria-label="Frentes de atuação nesta página" className="mb-10">
            <ul className="flex flex-wrap gap-2">
              {c.blocos.map((b) => (
                <li key={b.id}><a href={`#${b.id}`} className="inline-flex min-h-10 items-center rounded-full border border-azul-200 px-4 text-sm font-semibold text-azul-700 hover:bg-azul-50">{b.titulo}</a></li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-6 md:grid-cols-2">
            {c.blocos.map((b) => (
              <article key={b.id} id={b.id} className="flex flex-col rounded-lg border border-tinta-200 bg-white p-7">
                <span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-azul-700 text-sol-400">
                  <Icone nome={b.icone as NomeIcone} tamanho={24} />
                </span>
                <h2 className="text-2xl font-bold">{b.titulo}</h2>
                <p className="mt-3 flex-1 text-tinta-700">{b.texto}</p>
                {"link" in b && b.link && (
                  ehExterno(b.link.href) ? (
                    <a href={b.link.href} target="_blank" rel="noopener noreferrer" className="link mt-5 font-semibold">
                      {b.link.rotulo} <Icone nome="externo" tamanho={14} className="inline-block align-[-2px]" /><span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    <Link href={b.link.href} className="link mt-5 inline-flex items-center gap-1 font-semibold">{b.link.rotulo} <Icone nome="seta" tamanho={16} /></Link>
                  )
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaAssociacao local="como_atuamos" />
    </>
  );
}
