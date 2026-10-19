import { meta } from "@/lib/seo";
import inst from "@/content/institucional.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { cn } from "@/lib/site";
import { BotaoLink } from "@/components/ui/Botao";
import { CtaAssociacao } from "@/components/blocos/Blocos";

export const metadata = meta({
  titulo: "Nossa história",
  descricao: "Da primeira locadora do Brasil, em 1956, à fundação da ABLA em 30 de março de 1977: a história do aluguel de carros no país.",
  caminho: "/historias",
});

export default function Historias() {
  const h = inst.historia;
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Nossa história", href: "/historias" }]}
        sobretitulo="Quem Somos"
        titulo="Nossa história"
        intro={<p>{h.intro}</p>}
      />
      <NavSecao secao="Quem Somos" atual="/historias" />

      <section aria-labelledby="linha-do-tempo" className="secao">
        <div className="container-site">
          <h2 id="linha-do-tempo" className="text-3xl font-extrabold">Linha do tempo</h2>
          <ol className="relative mt-10 border-l-4 border-sol-500 pl-6 md:mx-auto md:max-w-4xl md:pl-10">
            {h.marcos.map((m, i) => (
              <li key={i} className={cn("relative pb-10 last:pb-0")}>
                <span aria-hidden="true" className={cn("absolute -left-[2.05rem] top-1 grid h-6 w-6 place-items-center rounded-full border-4 border-white md:-left-[3.05rem]", "destaque" in m && m.destaque ? "bg-azul-700 ring-4 ring-sol-500" : "bg-sol-500")} />
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">{m.periodo}</p>
                <h3 className="mt-1 text-2xl font-bold">{m.titulo}</h3>
                <p className={cn("mt-3 max-w-[68ch] text-tinta-700", "destaque" in m && m.destaque && "rounded-lg bg-azul-50 p-5 text-lg text-azul-900")}>{m.texto}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 rounded-xl bg-tinta-50 p-6 md:mx-auto md:max-w-4xl md:p-10">
            <h2 className="text-2xl font-extrabold">Os objetivos que deram origem à ABLA</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {h.objetivos.map((o) => (
                <li key={o} className="rounded-md bg-white p-4 font-semibold text-azul-900">{o}</li>
              ))}
            </ul>
            <div className="mt-6"><BotaoLink href="/modernizacao" variante="contorno" icone="seta">Como a ABLA atua hoje</BotaoLink></div>
          </div>
        </div>
      </section>

      <CtaAssociacao local="historias" />
    </>
  );
}
