import { artigos, eventos, noticias, resumo } from "@/lib/conteudo";
import { PERGUNTAS, respostaTexto, tituloCategoria } from "@/lib/faq";

export type ResultadoBusca = { tipo: "Página" | "Notícia" | "Artigo" | "Pergunta frequente" | "Evento"; titulo: string; href: string; resumo: string; texto: string; data?: string };

// Páginas institucionais com palavras-chave (sinônimos que as pessoas usam ao buscar).
const PAGINAS: { titulo: string; href: string; resumo: string; chaves: string }[] = [
  { titulo: "Associe-se", href: "/associe-se", resumo: "Quem pode se associar, documentos, filiação provisória, Projeto ISA e cadastro.", chaves: "associar filiação filiar cadastro cnae documentos taxa contribuição mensalidade isa sindloc provisória" },
  { titulo: "Benefícios", href: "/beneficios", resumo: "Montadoras, bancos, seguros, assessoria, negócios e ferramentas para associados.", chaves: "desconto montadora banco financiamento seguro corretora assessoria jurídico fiscal 0800 pricefleet preço justo serasa biometria checklist blindagem rastreamento pneus" },
  { titulo: "Área do Associado", href: "/area-do-associado", resumo: "Acesso ao sistema de associados, convênios e atualização de cadastro.", chaves: "login senha acesso entrar convênio tabela cadastro esqueci" },
  { titulo: "Setor de Locação", href: "/setor-de-locacao", resumo: "Frota, número de locadoras, GTF e RAC, cultura da locação.", chaves: "dados números frota locadoras gtf rac estatística mercado terceirização" },
  { titulo: "Como abrir uma locadora", href: "/como-abrir-uma-locadora", resumo: "Guia para empreendedores: legislação, SEBRAE, cursos e filiação provisória.", chaves: "abrir empreender começar sebrae sest senat negócio nova locadora" },
  { titulo: "Anuário ABLA", href: "/anuario", resumo: "A principal fonte de dados do setor de locação de veículos.", chaves: "anuário dados pesquisa estatística números" },
  { titulo: "Contato", href: "/contato", resumo: "Central de atendimento por assunto, telefones, WhatsApp, e-mails e formulário.", chaves: "telefone whatsapp email fale conosco atendimento endereço" },
  { titulo: "Imprensa", href: "/imprensa", resumo: "Assessoria de imprensa, porta-vozes e números do setor.", chaves: "jornalista entrevista assessoria imprensa release porta-voz logo" },
  { titulo: "Seja parceiro", href: "/seja-parceiro", resumo: "Para montadoras, bancos, seguradoras e fornecedores.", chaves: "parceria fornecedor patrocínio expositor" },
  { titulo: "Quem Somos", href: "/quem-somos", resumo: "A associação das locadoras de veículos do Brasil desde 1977.", chaves: "sobre institucional história missão" },
  { titulo: "Nossa história", href: "/historias", resumo: "Da primeira locadora, em 1956, à fundação da ABLA em 1977.", chaves: "história fundação 1977 auto drive fusca" },
  { titulo: "Como atuamos", href: "/modernizacao", resumo: "Abrangência, qualificação, crescimento, conduta, network, comunicação e governança.", chaves: "modernização governança atuação" },
  { titulo: "Propósito, valores e qualidade", href: "/grandes-principios", resumo: "Propósito, visão, valores e Política da Qualidade ISO 9001.", chaves: "princípios valores missão visão iso 9001 qualidade" },
  { titulo: "Diretoria", href: "/diretoria", resumo: "Conselhos e diretores regionais, triênio 2024/2026.", chaves: "presidente conselho diretor regional diretoria" },
  { titulo: "Onde estamos", href: "/onde-estamos", resumo: "São Paulo, Brasília e Belo Horizonte.", chaves: "endereço sede mapa são paulo brasília belo horizonte" },
  { titulo: "Código de conduta", href: "/codigo-de-conduta", resumo: "Ética e concorrência leal no setor de locação.", chaves: "ética conduta código" },
  { titulo: "Perguntas frequentes", href: "/perguntas-frequentes", resumo: "Respostas sobre multas, contratos, tributos e associação.", chaves: "faq dúvidas perguntas respostas" },
  { titulo: "Vídeos", href: "/videos", resumo: "Fala, Associado!, institucional e eventos.", chaves: "vídeo depoimento youtube" },
  { titulo: "Política de privacidade e cookies", href: "/politica-de-privacidade", resumo: "Como a ABLA trata dados pessoais e usa cookies.", chaves: "lgpd privacidade cookies dados pessoais" },
];

/** Primeiros ~700 caracteres do corpo: suficientes para a busca, sem inflar o índice. */
function corpo(body: { type: string; text?: string; items?: string[] }[]) {
  return body.map((b) => b.text ?? b.items?.join(" ") ?? "").join(" ").slice(0, 700);
}

export function indiceBusca(): ResultadoBusca[] {
  return [
    ...PAGINAS.map((p) => ({ tipo: "Página" as const, titulo: p.titulo, href: p.href, resumo: p.resumo, texto: `${p.titulo} ${p.resumo} ${p.chaves}` })),
    ...noticias().map((n) => ({ tipo: "Notícia" as const, titulo: n.title, href: `/noticia/${n.slug}`, resumo: resumo(n.body, 160), data: n.date, texto: `${n.title} ${n.tema ?? ""} ${corpo(n.body)}` })),
    ...artigos().map((a) => ({ tipo: "Artigo" as const, titulo: a.title, href: `/artigo/${a.slug}`, resumo: `Por ${a.author.name}. ${resumo(a.body, 130)}`, data: a.date, texto: `${a.title} ${a.author.name} ${corpo(a.body)}` })),
    ...PERGUNTAS.map((p) => ({ tipo: "Pergunta frequente" as const, titulo: p.pergunta, href: `/perguntas-frequentes/${p.slug}`, resumo: `${tituloCategoria(p.categoria)}. ${respostaTexto(p).slice(0, 150)}…`, texto: `${p.pergunta} ${p.slug.replace(/-/g, " ")} ${respostaTexto(p)}` })),
    ...eventos().map((e) => ({ tipo: "Evento" as const, titulo: e.titulo, href: `/eventos/${e.slug}`, resumo: e.resumo, data: e.inicio, texto: `${e.titulo} ${e.tipo} ${e.cidade} ${e.resumo} ${e.programacao.join(" ")}` })),
  ].map((r) => ({ ...r, texto: r.texto.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") }));
}
