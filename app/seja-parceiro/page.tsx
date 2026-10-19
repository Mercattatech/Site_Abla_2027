import { meta } from "@/lib/seo";
import setor from "@/content/setor.json";
import parceiros from "@/content/parceiros.json";
import { CabecalhoPagina } from "@/components/layout/CabecalhoPagina";
import { NavSecao } from "@/components/layout/NavSecao";
import { FormParceiro } from "@/components/forms/FormParceiro";
import { Icone, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

export const metadata = meta({
  titulo: "Seja parceiro da ABLA",
  descricao: "Montadoras, bancos, seguradoras e fornecedores: conecte sua marca às locadoras de veículos de todo o Brasil com a ABLA.",
  caminho: "/seja-parceiro",
});

const FORMATOS: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "aperto", titulo: "Condições para associados", texto: "Ofereça produtos e serviços com condições diferenciadas de prazos e preços às locadoras associadas, como já fazem montadoras, bancos e corretoras parceiras." },
  { icone: "pessoas", titulo: "EXPO ABLA e eventos", texto: "Esteja presente no principal encontro da locação de veículos da América Latina e nos encontros regionais, palestras e rodadas de negócios." },
  { icone: "megafone", titulo: "Visibilidade junto ao setor", texto: "Apresente suas soluções às locadoras pelos canais de comunicação da ABLA." },
];

export default function SejaParceiro() {
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  return (
    <>
      <CabecalhoPagina
        migalhas={[{ nome: "Contato", href: "/contato" }, { nome: "Seja parceiro", href: "/seja-parceiro" }]}
        sobretitulo="Para montadoras, bancos, seguradoras e fornecedores"
        titulo="Seja parceiro da ABLA"
        intro={<p>Conecte sua marca às locadoras de veículos de todo o Brasil, o maior comprador de veículos leves do país.</p>}
      />
      <NavSecao secao="Contato" atual="/seja-parceiro" />

      <Secao id="oportunidade" titulo="Um setor que movimenta o mercado">
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            [fmt(setor.locadoras.total), "locadoras de veículos no Brasil", setor.fonteNumeros],
            [fmt(setor.frota.total), "veículos na frota das locadoras", setor.fonteNumeros],
            ["~13%", "da produção nacional de automóveis é comprada pelo setor", "ABLA"],
          ].map(([v, r, f]) => (
            <div key={r} className="flex flex-col rounded-xl bg-azul-900 p-6 text-white sobre-escuro">
              <dt className="order-2 mt-2">{r}</dt>
              <dd className="order-1 font-display text-4xl font-extrabold text-sol-400">{v}</dd>
              <dd className="order-3 mt-1 text-xs text-azul-200">{f}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-tinta-700">
          O segmento de locação é considerado pelo mercado financeiro um dos que têm o melhor comportamento no pagamento de financiamentos, e é grande consumidor de financiamentos, adquirência de cartões, seguros e consórcios.
        </p>
      </Secao>

      <Secao id="formatos" tom="cinza" titulo="Formas de parceria">
        <ul className="grid gap-6 md:grid-cols-3">
          {FORMATOS.map((f) => (
            <li key={f.titulo} className="rounded-xl bg-white p-6">
              <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-md bg-sol-500 text-azul-900"><Icone nome={f.icone} tamanho={24} /></span>
              <h3 className="mt-4 text-xl font-bold">{f.titulo}</h3>
              <p className="mt-2 text-tinta-700">{f.texto}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-tinta-700"><strong>Quem já está com a ABLA:</strong> {parceiros.ofertas.map((o) => o.parceiro).join(", ")}, entre outros.</p>
      </Secao>

      <Secao id="proposta" titulo="Quero ser parceiro" subtitulo={<p>Conte sobre a sua empresa e a proposta. A equipe da ABLA responde no e-mail informado.</p>}>
        <div className="max-w-3xl rounded-xl border border-tinta-200 p-6 md:p-8"><FormParceiro /></div>
      </Secao>
    </>
  );
}
