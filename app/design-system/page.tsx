import type { ReactNode } from "react";
import { meta } from "@/lib/seo";
import { contraste, PARES_EM_USO } from "@/lib/contraste";
import { artigos, noticias, resumo } from "@/lib/conteudo";
import videos from "@/content/videos.json";
import parceiros from "@/content/parceiros.json";
import { Botao, BotaoLink } from "@/components/ui/Botao";
import { CardArtigo, CardBeneficio, CardEvento, CardNoticia, CardParceiro, Selo } from "@/components/ui/Cartoes";
import { Contador } from "@/components/ui/Contador";
import { Depoimento } from "@/components/ui/Depoimento";
import { Faq } from "@/components/ui/Faq";
import { Secao } from "@/components/ui/Secao";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Alerta, CampoAreaTexto, CampoConsentimento, CampoSelecao, CampoTexto } from "@/components/forms/Campos";
import { FormContato } from "@/components/forms/FormContato";
import { FormNewsletter } from "@/components/forms/FormNewsletter";
import { BotaoPreferenciasCookies } from "@/components/layout/CookieBanner";
import { Icone } from "@/components/ui/Icone";

export const metadata = meta({
  titulo: "Design system",
  descricao: "Tokens e componentes do site da ABLA (página interna).",
  caminho: "/design-system",
  semIndexar: true,
});

const PALETAS: { nome: string; prefixo: string; tons: (string | number)[]; hex: Record<string, string> }[] = [
  { nome: "Azul ABLA (primária)", prefixo: "azul", tons: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], hex: { 50: "#eef4fa", 100: "#d7e4f1", 200: "#aec7e2", 300: "#7aa2cb", 400: "#4a7cb0", 500: "#255d96", 600: "#0f4a80", 700: "#003566", 800: "#00284d", 900: "#001b35", 950: "#000f1f" } },
  { nome: "Amarelo ABLA (destaque)", prefixo: "sol", tons: [50, 100, 200, 300, 400, 500, 600, 700, 800], hex: { 50: "#fffaeb", 100: "#fff1c2", 200: "#ffe58a", 300: "#ffd84d", 400: "#ffcd1f", 500: "#ffc300", 600: "#e0a800", 700: "#8a6400", 800: "#6b4d00" } },
  { nome: "Neutros", prefixo: "tinta", tons: [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900], hex: { 0: "#ffffff", 50: "#f4f6f8", 100: "#e8ecf0", 200: "#d3d9e0", 300: "#b3bcc6", 400: "#8793a1", 500: "#5f6b79", 600: "#4a5563", 700: "#353e4a", 800: "#222a33", 900: "#12171d" } },
];

const FEEDBACK = [
  { nome: "Sucesso", fundo: "#ecf7ef", texto: "#17612a" },
  { nome: "Erro", fundo: "#fdf0ef", texto: "#b42318" },
  { nome: "Alerta", fundo: "#fff8e6", texto: "#8a5a00" },
  { nome: "Informação", fundo: "#eef4fa", texto: "#0f4a80" },
];

function Bloco({ id, titulo, children, descricao }: { id: string; titulo: string; children: ReactNode; descricao?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="border-t border-tinta-200 py-12">
      <h2 id={`${id}-t`} className="text-2xl font-extrabold">{titulo}</h2>
      {descricao && <p className="mt-2 max-w-3xl text-tinta-600">{descricao}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function DesignSystem() {
  const n = noticias();
  const a = artigos();
  return (
    <>
      <div className="bg-azul-900 py-12 text-white sobre-escuro">
        <div className="container-site">
          <Breadcrumb itens={[{ nome: "Design system", href: "/design-system" }]} claro />
          <h1 className="mt-6 text-4xl font-extrabold !text-white md:text-5xl">Design system ABLA</h1>
          <p className="mt-3 max-w-2xl text-lg text-azul-100">
            Tokens e componentes reutilizados em todas as páginas. Página interna, fora dos buscadores.
            Cores medidas nos materiais de 2024 da marca: <strong className="text-sol-400">[PENDENTE CLIENTE]</strong> confirmar códigos oficiais.
          </p>
          <nav aria-label="Seções do design system" className="mt-6">
            <ul className="flex flex-wrap gap-2 text-sm">
              {[["cores", "Cores"], ["contraste", "Contraste"], ["tipografia", "Tipografia"], ["espacos", "Espaço, raio e sombra"], ["botoes", "Botões"], ["cards", "Cards"], ["dados", "Contador"], ["secao", "Seção"], ["depoimento", "Depoimento"], ["faq", "FAQ"], ["formulario", "Formulário"], ["navegacao", "Navegação"], ["globais", "Componentes globais"]].map(([id, r]) => (
                <li key={id}><a href={`#${id}`} className="inline-block rounded-full border border-azul-400 px-3 py-1 text-azul-100 hover:bg-azul-800">{r}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="container-site">
        <Bloco id="cores" titulo="Cores" descricao="Paleta derivada do Azul ABLA (#003566) e do Amarelo ABLA (#FFC300). O amarelo nunca é usado como cor de texto sobre fundo claro.">
          <div className="grid gap-8">
            {PALETAS.map((p) => (
              <div key={p.prefixo}>
                <h3 className="text-lg font-bold">{p.nome}</h3>
                <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-11">
                  {p.tons.map((t) => {
                    const hex = p.hex[String(t)];
                    const claro = contraste("#ffffff", hex) < contraste("#12171d", hex);
                    return (
                      <li key={t} className="overflow-hidden rounded-md border border-tinta-200">
                        <div className="flex h-16 items-end p-2 text-xl font-bold" style={{ background: hex, color: claro ? "#12171d" : "#ffffff" }}>{t}</div>
                        <div className="p-2 text-xs">
                          <code className="block">{p.prefixo}-{t}</code>
                          <code className="block text-tinta-500">{hex}</code>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-lg font-bold">Feedback</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
                {FEEDBACK.map((f) => (
                  <li key={f.nome} className="rounded-md p-4 font-semibold" style={{ background: f.fundo, color: f.texto }}>
                    {f.nome} <span className="block text-xs font-normal">{f.texto} sobre {f.fundo} · {contraste(f.texto, f.fundo).toFixed(1)}:1</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Bloco>

        <Bloco id="contraste" titulo="Contraste (WCAG 2.2 AA)" descricao="Calculado no build a partir de lib/contraste.ts. Mínimo de 4,5:1 para texto e 3:1 para componentes de interface e foco.">
          <div className="overflow-x-auto rounded-lg border border-tinta-200" tabIndex={0} role="region" aria-label="Tabela de contraste (rolável)">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <caption className="sr-only">Pares de cor usados e sua razão de contraste</caption>
              <thead className="bg-tinta-50">
                <tr><th scope="col" className="p-3">Exemplo</th><th scope="col" className="p-3">Par</th><th scope="col" className="p-3">Uso</th><th scope="col" className="p-3">Razão</th><th scope="col" className="p-3">Resultado</th></tr>
              </thead>
              <tbody className="divide-y divide-tinta-200">
                {PARES_EM_USO.map((p) => {
                  const r = contraste(p.texto, p.fundo);
                  const ok = r >= p.minimo;
                  return (
                    <tr key={p.nome}>
                      <td className="p-3"><span className="inline-block rounded px-3 py-1 font-semibold" style={{ background: p.fundo, color: p.texto, boxShadow: "inset 0 0 0 1px #d3d9e0" }}>Aa</span></td>
                      <th scope="row" className="p-3 font-semibold">{p.nome}<span className="block font-normal text-tinta-500"><code>{p.texto}</code> / <code>{p.fundo}</code></span></th>
                      <td className="p-3 text-tinta-600">{p.uso}</td>
                      <td className="p-3 tabular-nums">{r.toFixed(2)}:1 <span className="text-tinta-500">(mín. {p.minimo})</span></td>
                      <td className="p-3">{ok ? <Selo tom="verde"><Icone nome="check" tamanho={14} /> Passa AA</Selo> : <Selo tom="sol">Não passa</Selo>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Bloco>

        <Bloco id="tipografia" titulo="Tipografia" descricao="Montserrat (títulos, 700/800) e Open Sans (texto, 400/600/700), as mesmas famílias dos materiais atuais da marca. Corpo de 17px com entrelinha 1,65 para leitura confortável.">
          <div className="grid gap-4">
            {[["text-5xl", "5xl · 52/60", "Desde 1977, a voz das locadoras"], ["text-4xl", "4xl · 40/48", "Benefícios para a sua locadora"], ["text-3xl", "3xl · 32/40", "Números do setor"], ["text-2xl", "2xl · 26/34", "Quem pode se associar"], ["text-xl", "xl · 22/30", "Filiação provisória"]].map(([c, r, t]) => (
              <div key={c} className="grid gap-1 md:grid-cols-[10rem_1fr] md:items-baseline">
                <code className="text-sm text-tinta-500">{r}</code>
                <p className={`${c} font-display font-extrabold text-azul-900`}>{t}</p>
              </div>
            ))}
            {[["text-lg", "lg · 19/30"], ["text-base", "base · 17/28"], ["text-sm", "sm · 15/24"], ["text-xs", "xs · 13/20"]].map(([c, r]) => (
              <div key={c} className="grid gap-1 md:grid-cols-[10rem_1fr] md:items-baseline">
                <code className="text-sm text-tinta-500">{r}</code>
                <p className={c}>A ABLA oferece orientação administrativa, jurídica e operacional às locadoras associadas.</p>
              </div>
            ))}
          </div>
        </Bloco>

        <Bloco id="espacos" titulo="Espaço, raio, sombra e grid" descricao="Escala de espaçamento base 4px (Tailwind). Seções usam --spacing-secao (56–104px, fluido). Container máximo de 76rem com respiro lateral de 16px no celular. Breakpoints: 640, 768, 1024, 1280, 1440.">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-bold">Espaçamento</h3>
              <ul className="mt-3 grid gap-2">
                {[1, 2, 3, 4, 6, 8, 12, 16].map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm"><span className="bg-azul-300" style={{ width: s * 4, height: 12 }} /> <code>{s} · {s * 4}px</code></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold">Raios</h3>
              <ul className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {[["rounded-sm", "sm · 6px"], ["rounded-md", "md · 10px"], ["rounded-lg", "lg · 16px"], ["rounded-xl", "xl · 24px"]].map(([c, r]) => (
                  <li key={c} className={`grid h-16 place-items-center border-2 border-azul-300 bg-azul-50 ${c}`}><code>{r}</code></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold">Sombras</h3>
              <ul className="mt-3 grid gap-4 text-sm">
                <li className="rounded-lg bg-white p-4 shadow-cartao"><code>shadow-cartao</code></li>
                <li className="rounded-lg bg-white p-4 shadow-elevado"><code>shadow-elevado</code></li>
              </ul>
            </div>
          </div>
        </Bloco>

        <Bloco id="botoes" titulo="Botões" descricao="Alvo mínimo de 44px. Use Tab para ver o anel de foco. O primário (amarelo) é reservado à conversão: Quero ser associado.">
          <div className="grid gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <BotaoLink href="/associe-se" icone="seta">Quero ser associado</BotaoLink>
              <BotaoLink href="/area-do-associado" variante="secundario" iconeAntes="cadeado">Área do Associado</BotaoLink>
              <BotaoLink href="/beneficios" variante="contorno">Conheça os benefícios</BotaoLink>
              <BotaoLink href="/noticias" variante="link" icone="seta">Ver todas as notícias</BotaoLink>
              <BotaoLink href="https://www.uniabla.com.br/" variante="contorno">Uniabla</BotaoLink>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Botao tamanho="sm">Pequeno</Botao>
              <Botao>Médio</Botao>
              <Botao tamanho="lg">Grande</Botao>
              <Botao disabled>Desabilitado</Botao>
              <Botao variante="secundario" disabled>Desabilitado</Botao>
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-lg bg-azul-900 p-6 sobre-escuro">
              <BotaoLink href="/associe-se">Primário no escuro</BotaoLink>
              <BotaoLink href="/beneficios" variante="contornoClaro">Contorno claro</BotaoLink>
              <BotaoLink href="/quem-somos" variante="linkClaro">Link claro</BotaoLink>
            </div>
            <div className="flex flex-wrap gap-2">
              <Selo>Azul</Selo><Selo tom="sol">Ferramenta</Selo><Selo tom="cinza">Realizado</Selo><Selo tom="verde">Passa AA</Selo>
            </div>
          </div>
        </Bloco>

        <Bloco id="cards" titulo="Cards" descricao="Toda a área do card é clicável, com um único ponto de tabulação (o link do título).">
          <div className="grid gap-6">
            <CardNoticia href={`/noticia/${n[0].slug}`} titulo={n[0].title} data={n[0].date} resumo={resumo(n[0].body)} imagem={n[0].image} destaque />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {n.slice(1, 3).map((x) => <CardNoticia key={x.slug} href={`/noticia/${x.slug}`} titulo={x.title} data={x.date} resumo={resumo(x.body)} imagem={x.image} />)}
              <CardNoticia href={`/noticia/${n[5].slug}`} titulo={`${n[5].title} (sem imagem)`} data={n[5].date} resumo={resumo(n[5].body)} />
              <CardArtigo href={`/artigo/${a[0].slug}`} titulo={a[0].title} data={a[0].date} autor={a[0].author.name} cargo={a[0].author.role} foto={a[0].image} />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <CardBeneficio icone="carro" titulo="Montadoras" href="/beneficios#descontos">O setor compra cerca de 13% da produção nacional de automóveis.</CardBeneficio>
              <CardEvento href="/eventos/expo-abla-2026" titulo="EXPO ABLA 2026" dataInicio="2026-10-28" dataFim="2026-10-29" local="São Paulo Expo, São Paulo/SP" tipo="Feira e congresso" />
              <CardEvento href="/eventos/c-move-minas-gerais-2024" titulo="C-MOVE Minas Gerais" dataInicio="2024-08-22" dataFim="2024-08-23" local="Casa Fiat de Cultura, Belo Horizonte/MG" tipo="Congresso" encerrado />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {parceiros.ofertas.slice(0, 2).map((o) => <CardParceiro key={o.id} {...o} />)}
            </div>
          </div>
        </Bloco>

        <Bloco id="dados" titulo="Contador de dados" descricao="O número final já vem no HTML; a contagem é só visual e respeita a preferência de movimento reduzido.">
          <dl className="grid gap-8 sm:grid-cols-3">
            <Contador valor={1.7} casas={1} formato="{n} mi" rotulo="veículos na frota das locadoras" fonte="Fonte: ABLA, jan/2026" />
            <Contador valor={37047} rotulo="locadoras de veículos no Brasil" fonte="Fonte: ABLA, jan/2026" />
            <Contador valor={13} formato="~{n}%" rotulo="da produção nacional de automóveis é comprada pelo setor" fonte="Fonte: ABLA" />
          </dl>
        </Bloco>
      </div>

      <div id="secao" className="border-t border-tinta-200">
        <div className="container-site pt-12"><h2 className="text-2xl font-extrabold">Seção (título, subtítulo e CTA)</h2></div>
        <Secao tom="cinza" sobretitulo="Sobretítulo" titulo="Título da seção em tom cinza" subtitulo="Subtítulo com até duas linhas explicando o valor do conteúdo abaixo." acoes={<BotaoLink href="/beneficios" variante="contorno">Ação da seção</BotaoLink>} nivel="h3" />
        <Secao tom="azul" sobretitulo="Sobretítulo" titulo="Título em tom azul" subtitulo="Use para chamadas de conversão e números." acoes={<BotaoLink href="/associe-se">Quero ser associado</BotaoLink>} nivel="h3" />
      </div>

      <div className="container-site">
        <Bloco id="depoimento" titulo="Depoimento" descricao="Série Fala, Associado! O vídeo só carrega após o clique (desempenho e privacidade).">
          <div className="grid gap-6 md:grid-cols-3">
            {videos.depoimentos.slice(0, 3).map((d) => <Depoimento key={d.youtubeId} d={d} />)}
          </div>
        </Bloco>

        <Bloco id="faq" titulo="FAQ (accordion)" descricao="details/summary nativos: funcionam com teclado, leitor de tela e sem JavaScript.">
          <Faq
            itens={[
              { id: "ds1", pergunta: "Quem pode se associar à ABLA?", resposta: <p>Empresas com CNAE 77.11-0-00 (locação de automóveis sem condutor) ou 49.23-0-02 (locação de automóveis com motorista).</p> },
              { id: "ds2", pergunta: "Existe filiação para empresas recém-abertas?", resposta: <p>Sim. A filiação provisória vale para empresas recém-constituídas com a locação como atividade principal, com até seis meses para comprovar a operação.</p> },
            ]}
          />
        </Bloco>

        <Bloco id="formulario" titulo="Formulário" descricao="Rótulo visível, obrigatoriedade explícita, erro associado ao campo (aria-describedby), resumo de erros com foco e consentimento LGPD desmarcado.">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="grid gap-5">
              <h3 className="font-bold">Estados dos campos</h3>
              <CampoTexto id="ds-nome" rotulo="Campo obrigatório" obrigatorio placeholder="Texto de exemplo" />
              <CampoTexto id="ds-tel" rotulo="Campo opcional com ajuda" ajuda="Inclua o DDD." />
              <CampoTexto id="ds-email" rotulo="Campo com erro" obrigatorio defaultValue="nome@" erro="Confira o e-mail. Exemplo de formato: nome@empresa.com.br" />
              <CampoTexto id="ds-dis" rotulo="Campo desabilitado" disabled defaultValue="Não editável" />
              <CampoSelecao id="ds-sel" rotulo="Seleção" opcoes={[{ valor: "a", rotulo: "Opção A" }, { valor: "b", rotulo: "Opção B" }]} />
              <CampoAreaTexto id="ds-msg" rotulo="Área de texto" rows={3} />
              <CampoConsentimento id="ds-consent" finalidade="Autorizo o uso dos meus dados para esta finalidade específica." />
              <Alerta tipo="sucesso" titulo="Mensagem de sucesso">Texto de apoio.</Alerta>
              <Alerta tipo="erro" titulo="Mensagem de erro">Explica o que fazer para resolver.</Alerta>
              <Alerta tipo="info" titulo="Informação">Aviso neutro.</Alerta>
            </div>
            <div>
              <h3 className="mb-5 font-bold">Formulário de contato completo</h3>
              <FormContato />
              <div className="mt-10 rounded-lg bg-azul-900 p-6 sobre-escuro">
                <h3 className="mb-4 font-bold !text-white">Newsletter (variante escura)</h3>
                <FormNewsletter local="design-system" />
              </div>
            </div>
          </div>
        </Bloco>

        <Bloco id="navegacao" titulo="Navegação" descricao="Header com mega-menu (topo desta página), menu mobile em gaveta modal com foco preso, breadcrumb e rodapé completo (final da página).">
          <div className="grid gap-6">
            <Breadcrumb rotulo="Exemplo de breadcrumb" itens={[{ nome: "Quem Somos", href: "/quem-somos" }, { nome: "Diretoria", href: "/diretoria" }]} />
            <ul className="grid gap-2 text-tinta-700 md:grid-cols-2">
              <li>• Itens de topo são links (Quem Somos é clicável) e o submenu abre por um botão separado com <code>aria-expanded</code>.</li>
              <li>• <kbd>Esc</kbd> fecha o submenu e devolve o foco ao botão.</li>
              <li>• Abaixo de 1280px, o menu vira gaveta (<code>role=&quot;dialog&quot;</code>) com foco preso e <kbd>Esc</kbd> para fechar.</li>
              <li>• Link &quot;Pular para o conteúdo&quot; é o primeiro item focável da página.</li>
            </ul>
          </div>
        </Bloco>

        <Bloco id="globais" titulo="Componentes globais" descricao="Presentes em todas as páginas.">
          <ul className="grid gap-4 md:grid-cols-3">
            <li className="rounded-lg border border-tinta-200 p-5">
              <h3 className="font-bold">Banner de cookies (LGPD)</h3>
              <p className="mt-2 text-sm text-tinta-600">Aparece na primeira visita. O GTM só carrega após o consentimento de medição.</p>
              <div className="mt-3 rounded-md bg-azul-900 p-3 text-sm text-azul-100 sobre-escuro"><BotaoPreferenciasCookies /></div>
            </li>
            <li className="rounded-lg border border-tinta-200 p-5">
              <h3 className="font-bold">Botão flutuante de contato</h3>
              <p className="mt-2 text-sm text-tinta-600">Canto inferior direito, com rótulo &quot;Contato&quot;. Abre os canais com a finalidade de cada um.</p>
            </li>
            <li className="rounded-lg border border-tinta-200 p-5">
              <h3 className="font-bold">Barra de aviso</h3>
              <p className="mt-2 text-sm text-tinta-600">Substitui o popup automático. Ativada em <code>content/aviso.json</code>; a pessoa pode dispensar.</p>
            </li>
          </ul>
        </Bloco>
      </div>
    </>
  );
}
