import Link from "next/link";
import type { Metadata } from "next";
import { FormBusca } from "@/components/layout/Header";
import { Icone, type NomeIcone } from "@/components/ui/Icone";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

const ATALHOS: { icone: NomeIcone; rotulo: string; href: string }[] = [
  { icone: "aperto", rotulo: "Associe-se", href: "/associe-se" },
  { icone: "cifrao", rotulo: "Benefícios", href: "/beneficios" },
  { icone: "cadeado", rotulo: "Área do Associado", href: "/area-do-associado" },
  { icone: "livro", rotulo: "Notícias", href: "/noticias" },
  { icone: "chat", rotulo: "Perguntas frequentes", href: "/perguntas-frequentes" },
  { icone: "telefone", rotulo: "Contato", href: "/contato" },
];

export default function NaoEncontrada() {
  return (
    <div className="secao">
      <div className="container-site max-w-3xl text-center">
        <p className="font-display text-7xl font-extrabold text-azul-700" aria-hidden="true">404</p>
        <h1 className="mt-4 text-4xl font-extrabold">Página não encontrada</h1>
        <p className="mt-4 text-lg text-tinta-700">
          O endereço pode ter mudado com o novo site da ABLA. Busque o que você procura ou use um dos atalhos abaixo.
        </p>
        <div className="mx-auto mt-8 max-w-xl text-left">
          <FormBusca id="busca-404" />
        </div>
        <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 md:grid-cols-3">
          {ATALHOS.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="flex items-center gap-3 rounded-lg border border-tinta-200 p-4 font-semibold text-azul-800 hover:bg-azul-50">
                <Icone nome={a.icone} className="text-azul-600" /> {a.rotulo}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10"><Link href="/" className="link font-semibold">Voltar para a página inicial</Link></p>
      </div>
    </div>
  );
}
