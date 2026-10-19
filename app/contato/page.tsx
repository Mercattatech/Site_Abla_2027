import Link from "next/link";
import { meta } from "@/lib/seo";
import contato from "@/content/contato.json";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { FormContato } from "@/components/forms/FormContato";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { MapaFachada } from "@/components/ui/MapaFachada";
import { Secao } from "@/components/ui/Secao";

export const metadata = meta({
  titulo: "Contato: fale com a ABLA",
  descricao: "Encontre o canal certo para o seu assunto: associação, assessoria ao associado, serviços, Uniabla, imprensa, governo e parcerias. Telefones, WhatsApp, e-mails e formulário.",
  caminho: "/contato",
});

const ICONE_CANAL: Record<string, NomeIcone> = { email: "email", telefone: "telefone", whatsapp: "whatsapp", site: "globo" };
const CANAL_GTM: Record<string, string> = { email: "email", telefone: "phone", whatsapp: "whatsapp", site: "site" };

type Canal = { tipo: string; valor: string; rotulo: string; href?: string };

function hrefDe(c: Canal) {
  if (c.href) return c.href;
  if (c.tipo === "email") return `mailto:${c.valor}`;
  return "#";
}

export default function Contato() {
  const sedes = site.unidades.filter((u) => u.id !== "bh");
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Contato", href: "/contato" }]}
        sobretitulo="Central de atendimento"
        titulo="Fale com a ABLA"
        intro={<p>Escolha o assunto e veja o canal certo, com a finalidade de cada telefone, WhatsApp e e-mail. Se preferir, envie uma mensagem pelo formulário.</p>}
      />
      <NavSecao secao="Contato" atual="/contato" />

      <Secao id="assuntos" titulo="Sobre o que você quer falar?">
        <nav aria-label="Assuntos" className="mb-8">
          <ul className="flex flex-wrap gap-2">
            {contato.assuntos.map((a) => (
              <li key={a.id}><a href={`#assunto-${a.id}`} className="inline-flex min-h-10 items-center rounded-full border border-azul-200 px-4 text-sm font-semibold text-azul-700 hover:bg-azul-50">{a.titulo}</a></li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-6 md:grid-cols-2">
          {contato.assuntos.map((a) => (
            <section key={a.id} id={`assunto-${a.id}`} aria-labelledby={`assunto-${a.id}-t`} className="flex min-w-0 flex-col rounded-xl border border-tinta-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-sol-100 text-azul-800"><Icone nome={a.icone as NomeIcone} tamanho={24} /></span>
                <div>
                  <h3 id={`assunto-${a.id}-t`} className="text-xl font-bold">{a.titulo}</h3>
                  <p className="mt-1 text-tinta-600">{a.descricao}</p>
                </div>
              </div>
              {a.canais.length > 0 && (
                <ul className="mt-5 grid gap-2">
                  {(a.canais as Canal[]).map((c) => {
                    const externo = c.tipo === "whatsapp" || c.tipo === "site";
                    return (
                      <li key={c.valor}>
                        <a
                          href={hrefDe(c)}
                          {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          data-track="contact_click"
                          data-track-params={JSON.stringify({ channel: CANAL_GTM[c.tipo], purpose: a.id })}
                          className="flex items-center gap-3 rounded-md bg-tinta-50 px-4 py-3 hover:bg-azul-50"
                        >
                          <Icone nome={ICONE_CANAL[c.tipo]} className="shrink-0 text-azul-600" />
                          <span className="min-w-0">
                            <span className="block break-all font-semibold text-azul-800 underline underline-offset-4">{c.valor}</span>
                            <span className="block text-sm text-tinta-600">{c.rotulo}</span>
                          </span>
                          {externo && <span className="sr-only"> (abre em nova aba)</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
                {"link" in a && a.link && <Link href={a.link.href} className="link inline-flex items-center gap-1">{a.link.rotulo} <Icone nome="seta" tamanho={14} /></Link>}
                <Link href={`/contato?assunto=${a.id}#formulario`} scroll={false} className="link">Escrever sobre este assunto</Link>
              </div>
            </section>
          ))}
        </div>
      </Secao>

      <Secao id="formulario" tom="cinza" titulo="Envie uma mensagem" subtitulo={<p>Sua mensagem é encaminhada à equipe responsável pelo assunto escolhido.</p>}>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-xl bg-white p-6 md:p-8"><FormContato /></div>
          <aside className="grid content-start gap-5">
            <div className="rounded-xl bg-white p-6">
              <h3 className="text-lg font-bold">Dúvida sobre multas, contratos ou tributos?</h3>
              <p className="mt-1 text-tinta-600">Veja antes se a resposta já está nas perguntas frequentes.</p>
              <Link href="/perguntas-frequentes" className="link mt-3 inline-block font-semibold">Consultar as 49 perguntas frequentes</Link>
            </div>
            <div className="rounded-xl bg-white p-6">
              <h3 className="text-lg font-bold">Redes sociais</h3>
              <ul className="mt-3 grid gap-2">
                {site.redes.map((r) => <li key={r.rede}><a href={r.url} target="_blank" rel="noopener noreferrer" className="link">{r.rede}: {r.usuario}<span className="sr-only"> (abre em nova aba)</span></a></li>)}
                <li><a href={site.todosOsLinks} target="_blank" rel="noopener noreferrer" className="link">Todos os links da ABLA<span className="sr-only"> (abre em nova aba)</span></a></li>
              </ul>
            </div>
          </aside>
        </div>
      </Secao>

      <Secao id="sedes" titulo="Nossas sedes" acoes={<Link href="/onde-estamos" className="link font-semibold">Ver as 3 unidades e o papel de cada uma</Link>}>
        <div className="grid gap-8 lg:grid-cols-2">
          {sedes.map((u) => (
            <div key={u.id} className="grid gap-4">
              <div>
                <h3 className="text-2xl font-bold">{u.nome}</h3>
                <address className="mt-2 not-italic text-tinta-700">
                  {u.predio} – {u.endereco}{u.bairro ? `, ${u.bairro}` : ""}<br />CEP {u.cep} – {u.cidade}/{u.uf}<br />
                  {u.telefones.map((t) => <span key={t.tel} className="block"><a href={`tel:${t.tel}`} className="link font-semibold">{t.numero}</a>{t.rotulo !== "Telefone" && ` – ${t.rotulo.toLowerCase()}`}</span>)}
                  {u.email && <a href={`mailto:${u.email}`} className="link font-semibold">{u.email}</a>}
                </address>
              </div>
              <MapaFachada endereco={`${u.endereco}, ${u.cidade} - ${u.uf}, ${u.cep}`} titulo={u.nome} linkExterno={u.mapa} />
            </div>
          ))}
        </div>
      </Secao>
    </>
  );
}
