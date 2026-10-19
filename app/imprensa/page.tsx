import Link from "next/link";
import { meta } from "@/lib/seo";
import diretoria from "@/content/diretoria.json";
import setor from "@/content/setor.json";
import { noticias, resumo } from "@/lib/conteudo";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { CardNoticia } from "@/components/ui/Cartoes";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { BotaoLink } from "@/components/ui/Botao";

export const metadata = meta({
  titulo: "Imprensa: contatos, dados do setor e porta-vozes",
  descricao: "Sala de imprensa da ABLA: assessoria de imprensa, porta-vozes, números do setor de locação de veículos, Anuário e notícias recentes.",
  caminho: "/imprensa",
});

const CONTATOS = [
  { nome: "Olivo Pucci", org: "Imprensa – ABLA", email: "olivo@abla.com.br", tels: [{ n: "(11) 5087-4100", t: "+551150874100" }, { n: "(11) 97179-7674", t: "+5511971797674" }] },
  { nome: "Aurea de Andrade Figueira", org: "EMFOCO Comunicação", email: "aurea@agenciaemfoco.com.br", tels: [{ n: "(11) 3819-3031", t: "+551138193031" }, { n: "(11) 98579-2035", t: "+5511985792035" }] },
];

export default function Imprensa() {
  const gestor = diretoria.colegiados.find((c) => c.id === "conselho-gestor")!;
  const porta = gestor.titulares.filter((p) => "cargo" in p && p.cargo);
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Contato", href: "/contato" }, { nome: "Imprensa", href: "/imprensa" }]}
        sobretitulo="Sala de imprensa"
        titulo="Imprensa"
        intro={<p>Contatos da assessoria de imprensa, porta-vozes e os números do setor de locação de veículos no Brasil.</p>}
      />
      <NavSecao secao="Contato" atual="/imprensa" />

      <Secao id="assessoria" titulo="Assessoria de imprensa">
        <ul className="grid gap-6 md:grid-cols-2">
          {CONTATOS.map((c) => (
            <li key={c.email} className="min-w-0 rounded-xl border border-tinta-200 p-6">
              <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">{c.org}</p>
              <h3 className="mt-1 text-2xl font-bold">{c.nome}</h3>
              <ul className="mt-4 grid gap-2">
                <li className="flex items-center gap-2"><Icone nome="email" className="shrink-0 text-azul-600" /><a href={`mailto:${c.email}`} className="link break-all font-semibold" data-track="contact_click" data-track-params={JSON.stringify({ channel: "email", purpose: "imprensa" })}>{c.email}</a></li>
                {c.tels.map((t) => <li key={t.t} className="flex items-center gap-2"><Icone nome="telefone" className="text-azul-600" /><a href={`tel:${t.t}`} className="link font-semibold" data-track="contact_click" data-track-params={JSON.stringify({ channel: "phone", purpose: "imprensa" })}>{t.n}</a></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao id="dados" tom="cinza" titulo="Números do setor" subtitulo={<p>Fonte: {setor.fonteNumeros}. Detalhamento e gráficos no panorama do setor.</p>} acoes={<BotaoLink href="/setor-de-locacao" variante="contorno">Ver o panorama completo</BotaoLink>}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [fmt(setor.frota.total), "automóveis e comerciais leves na frota das locadoras"],
            [fmt(setor.locadoras.total), "locadoras de veículos no Brasil"],
            [`${setor.frota.partes[0].percentual}% / ${setor.frota.partes[1].percentual}%`, "da frota em GTF / RAC"],
            ["~13%", "da produção nacional de automóveis é comprada pelo setor"],
          ].map(([v, r]) => (
            <div key={r} className="flex flex-col rounded-lg bg-white p-5">
              <dt className="order-2 mt-1 text-sm text-tinta-600">{r}</dt>
              <dd className="order-1 font-display text-3xl font-extrabold text-azul-700">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-tinta-700">Os dados completos são publicados no <Link href="/anuario" className="link font-semibold">Anuário ABLA</Link>.</p>
      </Secao>

      <Secao id="porta-vozes" titulo="Porta-vozes" subtitulo={<p>Dirigentes da ABLA (triênio 2024/2026). Para entrevistas, fale com a assessoria de imprensa.</p>}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {porta.map((p) => (
            <li key={p.nome} className="rounded-lg border border-tinta-200 p-5">
              <p className="text-lg font-bold">{p.nome}</p>
              <p className="text-azul-700">{"cargo" in p ? String(p.cargo) : null}</p>
              <p className="text-sm text-tinta-500">{p.cidade}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4"><Link href="/diretoria" className="link font-semibold">Ver toda a diretoria e os diretores regionais</Link></p>
      </Secao>

      <Secao id="marca" tom="cinza" titulo="Marca ABLA">
        <div className="flex flex-col gap-4 rounded-xl bg-white p-6 md:flex-row md:items-center md:justify-between">
          <p className="text-tinta-700">Logotipo da ABLA para uso em matérias sobre a associação.</p>
          <a href="/marca/logo-abla-horizontal.png" download data-track="file_download" data-track-params={JSON.stringify({ file_name: "logo-abla-horizontal.png" })} className="inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-azul-700 px-5 font-display font-bold text-azul-700 hover:bg-azul-50">
            <Icone nome="download" /> Baixar logotipo (PNG)
          </a>
        </div>
      </Secao>

      <Secao id="noticias-recentes" titulo="Notícias recentes" acoes={<BotaoLink href="/noticias" variante="contorno" icone="seta">Todas as notícias</BotaoLink>}>
        <div className="grid gap-6 md:grid-cols-3">
          {noticias().slice(0, 3).map((n) => <CardNoticia key={n.slug} href={`/noticia/${n.slug}`} titulo={n.title} data={n.date} resumo={resumo(n.body)} imagem={n.image} />)}
        </div>
        <p className="mt-8 text-sm text-tinta-500">Redes oficiais: {site.redes.map((r) => r.usuario).join(" · ")}</p>
      </Secao>
    </>
  );
}
