import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { BotaoLink } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";
import { MapaFachada } from "@/components/ui/MapaFachada";

export const metadata = meta({
  titulo: "Onde estamos",
  descricao: "Endereços, telefones e e-mails da ABLA em São Paulo, Brasília e Belo Horizonte, e o papel de cada unidade.",
  caminho: "/onde-estamos",
});

export default function OndeEstamos() {
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Onde estamos", href: "/onde-estamos" }]}
        sobretitulo="Quem Somos"
        titulo="Onde estamos"
        intro={<p>Três unidades com papéis complementares, atendendo locadoras dos 26 estados e do Distrito Federal.</p>}
        acoes={<BotaoLink href="/contato" variante="contornoClaro" icone="seta">Encontrar o canal certo para o seu assunto</BotaoLink>}
      />
      <NavSecao secao="Quem Somos" atual="/onde-estamos" />

      <div className="secao">
        <div className="container-site grid gap-12">
          {site.unidades.map((u) => {
            const endereco = `${u.endereco}${u.bairro ? `, ${u.bairro}` : ""}, ${u.cidade} - ${u.uf}, ${u.cep}`;
            return (
              <section key={u.id} id={u.id} aria-labelledby={`${u.id}-titulo`} className="grid gap-8 border-b border-tinta-200 pb-12 last:border-0 last:pb-0 lg:grid-cols-2">
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-azul-600">{u.cidade} – {u.uf}</p>
                  <h2 id={`${u.id}-titulo`} className="mt-1 text-3xl font-extrabold">{u.nome}</h2>
                  <p className="mt-4 text-tinta-700">{u.funcao}</p>
                  <address className="mt-6 grid gap-3 not-italic">
                    <p className="flex gap-3"><Icone nome="local" className="mt-1 shrink-0 text-azul-600" /><span>{u.predio}<br />{u.endereco}{u.bairro ? `, ${u.bairro}` : ""}<br />CEP {u.cep} – {u.cidade}/{u.uf}</span></p>
                    {u.telefones.map((t) => (
                      <p key={t.tel} className="flex gap-3">
                        <Icone nome="telefone" className="mt-1 shrink-0 text-azul-600" />
                        <span><a href={`tel:${t.tel}`} className="link font-semibold">{t.numero}</a>{t.rotulo !== "Telefone" && <span className="block text-sm text-tinta-500">{t.rotulo}</span>}</span>
                      </p>
                    ))}
                    {u.email && (
                      <p className="flex gap-3"><Icone nome="email" className="mt-1 shrink-0 text-azul-600" /><a href={`mailto:${u.email}`} className="link font-semibold">{u.email}</a></p>
                    )}
                    {"pendente" in u && u.pendente && <p className="text-sm text-tinta-500">Contato direto da unidade a confirmar. Fale com a ABLA pelos canais de São Paulo.</p>}
                  </address>
                </div>
                <MapaFachada endereco={endereco} titulo={u.nome} linkExterno={u.mapa} />
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
