import Image from "next/image";
import Link from "next/link";
import { navegacao, site } from "@/lib/site";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { FormNewsletter } from "@/components/forms/FormNewsletter";
import { BotaoPreferenciasCookies } from "./CookieBanner";

const ICONE_REDE: Record<string, NomeIcone> = { Instagram: "instagram", LinkedIn: "linkedin", Facebook: "facebook", X: "x" };

type L = { rotulo: string; href: string; externo?: boolean };

function Coluna({ titulo, links }: { titulo: string; links: L[] }) {
  const id = `rodape-${titulo.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-display text-sm font-bold uppercase tracking-[0.12em] !text-sol-400">{titulo}</h2>
      <ul className="mt-4 grid gap-1">
        {links.map((l) => (
          <li key={l.href}>
            {l.externo ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-1 text-azul-100 hover:text-white hover:underline">
                {l.rotulo} <Icone nome="externo" tamanho={14} /><span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <Link href={l.href} className="inline-flex min-h-8 items-center text-azul-100 hover:text-white hover:underline">{l.rotulo}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const sedes = site.unidades.filter((u) => u.id !== "bh");
  return (
    <footer role="contentinfo" className="sobre-escuro bg-azul-900 text-white">
      {/* Newsletter com proposta de valor */}
      <div className="border-b border-azul-700">
        <div className="container-site grid gap-8 py-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold !text-white">Receba as novidades do setor de locação</h2>
            <p className="mt-2 text-azul-100">
              Notícias da ABLA, mudanças na legislação, dados do setor e convites para eventos, direto no seu e-mail.
            </p>
            <p className="mt-1 text-sm text-azul-200">Envio periódico. Cancelamento a qualquer momento.</p>
          </div>
          <FormNewsletter local="rodape" />
        </div>
      </div>

      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-md bg-white p-3">
            <Image src="/marca/logo-abla-horizontal.png" alt="ABLA – Associação Brasileira das Locadoras de Automóveis" width={968} height={363} className="h-10 w-auto" />
          </div>
          <p className="mt-4 max-w-xs text-sm text-azul-100">{site.descricao}</p>
          <div className="mt-5 flex items-center gap-3">
            <Image src="/marca/selo-iso-9001.png" alt="Certificação ISO 9001 – Sistema de Gestão da Qualidade" width={116} height={102} className="h-14 w-auto rounded bg-white p-1" />
            <Link href="/grandes-principios#politica-da-qualidade" className="text-sm text-azul-100 underline underline-offset-4 hover:text-white">
              Nossa política da qualidade
            </Link>
          </div>
          <h2 className="sr-only">Redes sociais</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.redes.map((r) => (
              <li key={r.rede}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-azul-800 text-white hover:bg-sol-500 hover:text-azul-900">
                  <Icone nome={ICONE_REDE[r.rede]} rotulo={`ABLA no ${r.rede} (abre em nova aba)`} />
                </a>
              </li>
            ))}
            <li>
              <a href={site.todosOsLinks} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-azul-800 text-white hover:bg-sol-500 hover:text-azul-900">
                <Icone nome="link" rotulo="Todos os links da ABLA (abre em nova aba)" />
              </a>
            </li>
          </ul>
        </div>

        <Coluna titulo="A ABLA" links={navegacao.rodape.navegacao} />
        <div className="grid content-start gap-10">
          <Coluna titulo="Conteúdo" links={navegacao.rodape.conteudo} />
          <Coluna titulo="Atendimento" links={navegacao.rodape.atendimento} />
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] !text-sol-400">Unidades</h2>
          {sedes.map((u) => (
            <address key={u.id} className="mt-4 not-italic text-sm text-azul-100">
              <p className="font-semibold text-white">{u.nome}</p>
              <p>{u.endereco}{u.bairro ? `, ${u.bairro}` : ""}</p>
              <p>CEP {u.cep}, {u.cidade}/{u.uf}</p>
              {u.telefones.map((t) => (
                <p key={t.tel}>
                  <a href={`tel:${t.tel}`} className="underline-offset-4 hover:text-white hover:underline" data-track="contact_click" data-track-params={JSON.stringify({ channel: "phone", purpose: "geral" })}>
                    {t.numero}
                  </a>
                  {t.rotulo !== "Telefone" && <span> – {t.rotulo.toLowerCase()}</span>}
                </p>
              ))}
              {u.email && (
                <p>
                  <a href={`mailto:${u.email}`} className="underline underline-offset-4 hover:text-white" data-track="contact_click" data-track-params={JSON.stringify({ channel: "email", purpose: "geral" })}>
                    {u.email}
                  </a>
                </p>
              )}
            </address>
          ))}
          <p className="mt-6 text-sm font-semibold text-white">Iniciativa ABLA</p>
          <a href={site.links.uniabla} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded-md bg-white p-2.5" data-track="outbound_click" data-track-params={JSON.stringify({ destination: "Uniabla", link_text: "logo rodapé" })}>
            <Image src="/marca/logo-uniabla.png" alt="Uniabla – Universidade corporativa do setor de locação (abre em nova aba)" width={843} height={185} className="h-7 w-auto" />
          </a>
        </div>
      </div>

      <div className="border-t border-azul-700">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-azul-200 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.nome} – {site.nomeCompleto}.{" "}
            {site.cnpj ? `CNPJ ${site.cnpj}.` : null}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navegacao.rodape.legal.map((l) => (
              <li key={l.href}><Link href={l.href} className="underline-offset-4 hover:text-white hover:underline">{l.rotulo}</Link></li>
            ))}
            <li><BotaoPreferenciasCookies /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
