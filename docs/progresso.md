# Progresso do redesign

Atualize este arquivo ao fim de cada fase. Leia-o antes de começar qualquer fase.

## Status das fases
| Fase | Arquivo | Status | Aprovado por | Data |
|---|---|---|---|---|
| 01 | Estratégia e sitemap | ✅ Aprovada | Revisão humana (chat) | 19/10/2026 |
| 02 | Design system | ✅ Concluída (execução contínua autorizada) | Execução contínua pedida pelo usuário em 19/10/2026 | 19/10/2026 |
| 03 | Home | ✅ Concluída (execução contínua) | Execução contínua pedida pelo usuário | 19/10/2026 |
| 04 | Quem Somos | ✅ Concluída (execução contínua) | Execução contínua pedida pelo usuário | 19/10/2026 |
| 05 | Setor, Benefícios e Associe-se | ✅ Concluída (execução contínua) | Execução contínua pedida pelo usuário | 19/10/2026 |
| 06 | Notícias, Artigos e Eventos | ✅ Concluída (execução contínua) | Execução contínua pedida pelo usuário | 19/10/2026 |
| 07 | Contato e Área do Associado | ✅ Concluída (execução contínua) | Execução contínua pedida pelo usuário | 19/10/2026 |
| 08 | Revisão final | ✅ Concluída (execução contínua) — aguarda revisão humana do relatório | Execução contínua pedida pelo usuário | 19/10/2026 |

Legenda: ⬜ Não iniciada · 🟨 Em andamento · 🟦 Aguardando revisão · ✅ Aprovada

## Decisões tomadas
<!-- Data — decisão — motivo -->
- 19/10/2026 — Proposta de valor "A ABLA representa as locadoras de veículos de todo o Brasil…" com os pilares Representação, Economia e Conhecimento — responde quem é, para quem e qual o ganho usando só fatos do site atual.
- 19/10/2026 — Preservar todas as URLs de conteúdo (institucionais, /noticia/{slug}, /artigo/{slug}); 301 só para URLs técnicas, duplicadas ou quebradas — zero perda de SEO; a hierarquia aparece no breadcrumb.
- 19/10/2026 — Menu principal: Quem Somos (clicável) · Setor de Locação · Benefícios · Notícias · Uniabla ↗ · Contato. Utilitário: Busca · Área do Associado · Quero ser associado — corrige o diagnóstico 5.
- 19/10/2026 — Perguntas Frequentes passa de Quem Somos para Contato (URL mantida) — o conteúdo é de operação e funciona como autoatendimento.
- 19/10/2026 — Redes sociais saem do header e vão para rodapé, /contato e /imprensa — prioridade aos CTAs de conversão.
- 19/10/2026 — /modernizacao ganha o rótulo "Como atuamos" e /grandes-principios vira "Propósito, valores e qualidade" (URLs mantidas) — rótulos descrevem melhor o conteúdo.
- 19/10/2026 — Páginas novas: /quem-somos, /como-abrir-uma-locadora, /anuario, /imprensa, /seja-parceiro, /videos, /busca, /politica-de-privacidade, /acessibilidade — atender os públicos 3, 4 e 5, LGPD e acessibilidade.
- 19/10/2026 — FAQ: 50 perguntas em 7 categorias; URL /perguntas-frequentes/{slug} com 301 de /pergunta-frequente/{id}; #248 (vazia) e #285 (duplicada) redirecionam — SEO de cauda longa e conteúdo limpo.
- 19/10/2026 — Popup automático da home vira barra de aviso dispensável; barra lateral vira blocos contextuais — mesma função, sem bloquear a tela.
- 19/10/2026 — GA4 (G-4V2ZLN2W6S) passa a disparar só via GTM, com Consent Mode v2 — elimina a contagem dupla e atende à LGPD.
- 19/10/2026 — Central de contato organizada por assunto; nenhum WhatsApp sem rótulo; rebrand.ly/WhatsPaula substituído por wa.me direto — resolve o diagnóstico 4.
- 19/10/2026 — Usuário autorizou executar as fases 02 a 08 em sequência, sem parar para revisão, com commit ao fim de cada fase. As fases ficam como "Concluída (execução contínua)"; a aprovação humana fica para a revisão final.
- 19/10/2026 — Next.js 16 + Tailwind 4 (em vez de Next 15 + Tailwind 3): as versões anteriores tinham vulnerabilidades conhecidas sem correção (postcss/braces); com as atuais o `npm audit` fica zerado. Tokens via `@theme` no CSS, o equivalente do `tailwind.config` no Tailwind 4.
- 19/10/2026 — Cores medidas nos pixels dos materiais atuais: Azul ABLA #003566 e Amarelo ABLA #FFC300. O amarelo é usado só como fundo (botão primário com texto azul-900, 10,8:1), nunca como texto sobre branco (1,6:1).
- 19/10/2026 — Tipografia Montserrat + Open Sans (as famílias dos banners atuais), auto-hospedadas via next/font (sem requisição ao Google no navegador).
- 19/10/2026 — Header em duas camadas no desktop (≥1280px): barra utilitária (0800, busca, Área do Associado) + barra principal (logo, menu, "Quero ser associado"). Numa linha só, não cabia a 1280px (a auditoria acusou overflow de 24px).
- 19/10/2026 — GTM carregado somente após o consentimento de cookies de medição (Consent Mode v2, padrão "negado"). O GA4 G-4V2ZLN2W6S passa a vir pelo GTM (antes era carregado duas vezes).
- 19/10/2026 — Vídeos do YouTube com fachada: só carregam (youtube-nocookie) após o clique. Melhora performance e privacidade.
- 19/10/2026 — Formulários enviam para webhooks configuráveis (FORMS_WEBHOOK_URL, NEWSLETTER_WEBHOOK_URL). Sem destino configurado, a API de produção devolve erro com canal alternativo, nunca um falso "enviado".
- 19/10/2026 — Área do Associado aponta para https://sistema.abla.com.br/AreaAssociados (login "Login, CPF ou CNPJ" + senha + "Esqueceu a senha?", verificado em navegador). O link de cadastro atual do Associatec foi mantido e funciona em navegador (no curl sem cookies cai em "sem-organizacao").

## Pendências do cliente `[PENDENTE CLIENTE]`
- [ ] Códigos de cor oficiais e logo em vetor (SVG)
- [ ] Faixa de valores da taxa de adesão/contribuição (ou decisão de não exibir)
- [ ] Depoimentos reais de associados (nome, empresa, foto, autorização) — *parcialmente resolvido: há 8 vídeos "Fala, Associado!" no YouTube da ABLA; confirmar autorização para reuso em destaque e, se possível, frases curtas em texto*
- [ ] Logos dos parceiros em alta resolução e autorização de uso
- [ ] Finalidade de cada número de WhatsApp — *inferido pelos banners: 99201-1110 = serviços (Biometria/Checklist/Serasa), ofertas e "WhatsPaula"; 91608-1013 = Serasa; 93429-7652 = Uniabla, mas também usado como WhatsApp "geral" em /contato. Confirmar*
- [ ] Fotos institucionais (sede, eventos, diretoria)
- [ ] Texto ou PDF do Código de Conduta (a página atual está vazia)
- [ ] Anuário ABLA (PDF) e autorização para publicar em /anuario
- [ ] Confirmar "mais de 900 locadoras" (banner Seja Parceiro) como número atual de associadas
- [ ] E-mail responsável por parcerias (/seja-parceiro); dizer se adm@abla.com.br existe e para que serve
- [ ] Qual é o e-mail principal para associação (relacionamento@ ou admsp@) e se há WhatsApp de relacionamento
- [ ] Horário de atendimento dos canais
- [ ] Telefone/e-mail da unidade Belo Horizonte (se houver atendimento)
- [ ] CNPJ da ABLA para o rodapé
- [ ] Acesso ao GA4/GTM atuais (linha de base das métricas)
- [ ] Ferramenta de e-mail marketing que recebe a newsletter
- [ ] Revisão jurídica de atualidade das 50 FAQs (ex.: RENAPTV, #260)
- [ ] Autorização e validade das ofertas de parceiros (GM, Banco Stellantis, BYD, Serasa)

## Pendências técnicas
- [ ] Associatec: endpoint de login/SSO da Área do Associado (hoje via /MinhaConta/Login + cookie em sistema.abla.com.br) e link de recuperação de senha — fase 07
- [ ] Associatec EventosPro: origem dos dados de eventos (integração ou cadastro manual em `content/`) e correção do redirect para "abravet" — fase 06
- [ ] Exportação das ~260 notícias, ~75 artigos e 50 FAQs do Associatec para migração — fase 06
- [ ] Lista completa de IDs de eventos antigos para o mapa de 301

## Log por fase

### Fase 01 — Estratégia e sitemap (19/10/2026)
- O que foi feito: levantamento dos itens "A levantar" direto no site em produção (HTML bruto, 50 FAQs, banners lidos como imagem, títulos dos vídeos via YouTube oEmbed); proposta de valor + 3 pilares; jornadas dos 5 públicos com CTA; sitemap completo (header, menu, rodapé, árvore); tabela de/para cobrindo 100% do inventário; mapa de contato; 5 KPIs + 13 eventos de GTM.
- Descobertas relevantes: as seções da home não estavam vazias (10 vídeos, 8 depoimentos reais); /eventos sem link em nenhum menu; busca quebrada; serviços Biometria/Checklist/Serasa só dentro de imagem; unidade de Belo Horizonte; Anuário não hospedado; Código de Conduta vazio; GA4 carregado em duplicidade; sem robots.txt, sitemap.xml e meta description; todos os links de e-mail quebrados.
- Arquivos criados/alterados: `docs/inventario.md` (seção levantada, itens descobertos, diagnóstico 14–18), `docs/estrategia.md`, `docs/sitemap.md`, `docs/progresso.md`.
- Critério de pronto: ✅ todo item do inventário na tabela de/para · ✅ nenhuma URL atual sem destino ou redirect · ✅ jornada e CTA para os 5 públicos · ✅ progresso atualizado.
- Pendências: ver listas acima.
- Revisão (19/10/2026): aprovadas a mudança de Perguntas Frequentes para Contato, a saída das redes sociais do header e os rótulos "Como atuamos" e "Propósito, valores e qualidade". As pendências do cliente ficam para depois. Elas não bloqueiam a fase 02 e seguem marcadas como `[PENDENTE CLIENTE]` nas fases seguintes.

### Fase 02 — Design system e setup (19/10/2026)
- O que foi feito:
  - Projeto Next.js 16 + TypeScript + Tailwind 4, com viewport de zoom liberado, fontes, metadados padrão, headers de segurança e GTM com consentimento.
  - Tokens: paleta azul/sol/tinta/feedback, tipografia, espaçamento, raios, sombras e breakpoints.
  - Componentes: Header com mega-menu e gaveta mobile, Botões, Cards (notícia, artigo, benefício, evento, parceiro), Contador, Seção, Depoimento em vídeo, FAQ, Formulário (campos, consentimento LGPD, alertas, resumo de erros), Breadcrumb, Banner de cookies, Botão flutuante de contato, Rodapé completo e Barra de aviso.
  - Página /design-system (noindex) com tokens, tabela de contraste calculada e todos os estados.
- Migração de conteúdo feita nesta fase (base para as seguintes):
  - 10 notícias e 6 artigos reais em `content/`, com imagens otimizadas de 16 MB para 1,8 MB.
  - 50 FAQs com resposta completa (`content/faq.json` na fase 04).
  - Eventos (`content/eventos.json`), vídeos (`content/videos.json`) e ofertas transcritas dos banners (`content/parceiros.json`).
- Verificação (servidor de produção):
  - `qa/auditar.mjs`: 0 violações axe (WCAG 2.2 AA + boas práticas) a 360 e 1280px, sem overflow horizontal em 360/768/1280/1440.
  - `qa/teclado.mjs`: skip link é o primeiro foco e funciona; 129 paradas de Tab no /design-system, todas com foco visível; mega-menu abre com Enter e fecha com Esc devolvendo o foco; menu mobile é diálogo com foco preso.
  - Contraste: 18 pares em uso, todos ≥ 4,5:1 (texto) ou ≥ 3:1 (interface).
  - `tsc` e `next build` sem erros; `npm audit` com 0 vulnerabilidades.
- Correções feitas durante a fase:
  - Header estourava a 360px e a 1280px → criada a barra utilitária.
  - Botões de submenu com alvo de 19px → `shrink-0`.
  - Ano no card de evento encerrado com contraste 4,0:1 → sem opacidade.
  - Landmarks duplicados (newsletter, breadcrumb de exemplo) e tabela rolável sem foco → corrigidos.
- Descobertas que alteram a fase 01:
  - A FAQ #248 não está vazia: é "Há desconto no seguro?" (categoria Associação). Só a #285 é duplicada (da #277).
  - O banner do C-Move MG divulgava um evento de agosto de 2024, já encerrado.
  - A imagem de duas notícias da home atual só se associa pela ordem no HTML (o script corrigiu um deslocamento).
- Arquivos: `app/`, `components/`, `lib/`, `content/`, `public/`, `qa/`, `next.config.ts`, `package.json`, `README.md`.
- Pendências: códigos de cor oficiais e logo SVG (o logo PNG atual foi recortado e usado como provisório).

### Fase 03 — Home (19/10/2026)
- O que foi feito: nova home em 11 blocos, todos com texto real (nenhum conteúdo dentro de imagem):
  1. Hero estático com proposta de valor, CTAs "Quero ser associado" e "Área do Associado" e selo ISO 9001.
  2. Números do setor com fonte e data.
  3. Por que se associar (3 pilares + vídeo institucional).
  4. Acesso rápido do associado (Área do Associado, PriceFleet, Uniabla, FAQ, 0800).
  5. Fala, Associado! com 3 dos 8 depoimentos reais em vídeo.
  6. 4 notícias + 3 artigos com autor.
  7. Eventos: EXPO ABLA 2026 em destaque, com vídeo da edição 2025, próximos eventos e realizados (C-Move).
  8. Ofertas de parceiros transcritas dos banners (PriceFleet, Serasa, Banco Stellantis, Chevrolet, BYD) + serviços (Biometria, Checklist, Serasa).
  9. Uniabla.
  10. Seja parceiro.
  11. Newsletter (rodapé).
- Decisões:
  - Os 3 pilares da estratégia absorvem os grupos sugeridos pela fase (Assessoria, Negócios e Parcerias): "Negócios e parcerias" e "Assessoria e conhecimento", mais "Representação", que é o diferencial institucional para o público 1.
  - A newsletter ("Sua locadora conectada") fica só no bloco do rodapé, logo abaixo do último bloco da home, para não repetir dois formulários iguais na mesma página.
  - Cada WhatsApp aparece com finalidade escrita: serviços (99201-1110), Serasa (91608-1013), Uniabla (93429-7652).
  - O "+900 locadoras" do banner Seja Parceiro não foi usado até a confirmação do cliente.
  - A home é revalidada a cada 24h para mover eventos de "próximos" para "realizados".
- Verificação: auditoria sem problemas em 360/768/1280/1440 (axe AA, 1 H1, meta title/description, JSON-LD Organization, sem overflow, todas as imagens com alt).
- Pendências:
  - Fotos institucionais para o hero (hoje usa o grafismo da marca).
  - Frases curtas dos depoimentos.
  - Validade das ofertas.

### Fase 04 — Quem Somos (19/10/2026)
- O que foi feito (8 páginas, todas com breadcrumb e navegação local da seção):
  - /quem-somos (nova, agora clicável): resumo institucional, vídeo institucional, objetivos de fundação e cards para as subpáginas.
  - /historias: linha do tempo visual com 7 marcos.
  - /modernizacao, com rótulo "Como atuamos": 7 frentes com ícone e âncoras.
  - /grandes-principios, com rótulo "Propósito, valores e qualidade": propósito, visão, 4 valores, Política da Qualidade e selo ISO.
  - /onde-estamos: 3 unidades com endereço, `tel:`/`mailto:` corretos, função de cada uma e mapa sob demanda.
  - /diretoria: 3 colegiados em cards e tabela de 20 diretores regionais com filtro.
  - /perguntas-frequentes: 49 perguntas em 7 temas, com busca no texto das respostas, filtro e FAQPage schema.
  - /perguntas-frequentes/[slug]: 49 páginas estáticas com relacionadas e CTA de assessoria.
  - /codigo-de-conduta: estrutura pronta para índice lateral e PDF. Enquanto o texto não chega, mostra a descrição oficial do código (texto de Modernização) e o e-mail para pedir cópia.
- URLs: as 7 URLs institucionais foram preservadas. 50 redirects 301 levam de /pergunta-frequente/{id} para /perguntas-frequentes/{slug} (a #285 vai para a #277). A paginação antiga do FAQ também redireciona.
- Redirects agora usam **301** explícito (`statusCode: 301`); o padrão do Next era 308.
- Reescritas registradas (o texto original foi preservado integralmente; só estes trechos mudaram):
  - Títulos: "História" → "Nossa história"; "Modernização" → "Como atuamos" (a palavra segue no sobretítulo); "Grandes Princípios" → "Propósito, valores e qualidade" (idem).
  - História: o texto foi dividido em 7 marcos, com títulos curtos novos (ex.: "Nasce a primeira locadora do Brasil", "Um Fusca"). O marco final repete a frase de abertura no presente ("oficializa").
  - Grandes Princípios: as maiúsculas viraram caixa normal; "REPRESENTAR E ENTREGAR VALOR AOS ASSOCIADOS." → "Representar e entregar valor aos associados."
  - Diretoria: nomes passaram de MAIÚSCULAS para a grafia normal; "Aracajú" → "Aracaju" (ortografia oficial); "REGIÃO 9: (SP & Interior SP)" → "Região 9 (SP e Interior SP)".
  - Código de conduta: a página atual só tem o título. Foi usada a descrição do código que já existia em /modernizacao (bloco "Conduta"), com "orienta" no lugar de "pode orientar".
  - FAQ: pergunta e resposta mantidas na íntegra; o link interno da #247 para o login antigo foi trocado por /area-do-associado.
- Correção de dado: a #248 não está vazia ("Há desconto no seguro?"); o inventário e o sitemap foram corrigidos.
- Verificação:
  - 40 verificações (10 páginas × 4 larguras) sem violação axe, sem overflow, com 1 H1 e meta únicos.
  - Teclado OK no FAQ (120 paradas) e na Diretoria.
  - 301 testados.
- Pendências: texto/PDF do Código de Conduta; fotos da diretoria; contato da unidade BH; revisão jurídica das FAQs.

### Fase 05 — Setor, Benefícios e Associe-se (19/10/2026)
- O que foi feito:
  - **/setor-de-locacao:**
    - Números em destaque com fonte e data.
    - 3 gráficos: frota GTF/RAC em barra 100%, locadoras por tipo em barras e terceirização Brasil × Europa/EUA em faixas.
    - Bloco "Quer abrir uma locadora?" com SEBRAE, SEST/SENAT e guia, além do link para o Anuário.
  - **/como-abrir-uma-locadora (nova):** guia em 5 passos montado com textos existentes (definição da atividade, FAQ #275 de legislação, SEBRAE, SEST/SENAT/Uniabla, filiação provisória) e 7 FAQs para quem está começando.
  - **/anuario (nova):** o que o Anuário mede (FAQs #271/#272) e o destaque de R$ 79 bi citado em artigo da ABLA. Download pronto para quando o PDF chegar.
  - **/beneficios:**
    - 3 pilares com argumento e texto integral; as âncoras #descontos, #bancos e #seguros foram preservadas.
    - Ferramentas e serviços (#ferramentas, nova): PriceFleet em destaque, Serasa, Biometria e Checklist.
    - Destaque do 0800, Assessoria direta (#servicos) com os 11 itens em 4 grupos e Negócios (#negocios) com os 11 itens e ícones.
    - Ofertas de parceiros, depoimentos, "Veja também" e CTA no meio e no fim.
  - **/associe-se:**
    - Topo com 3 motivos e CTA.
    - Checklist "quem pode" (aceitos × não aceitos) e passo a passo em 5 etapas.
    - Documentos em duas colunas (regular × provisória), com âncora #filiacao-provisoria.
    - Projeto ISA destacado e investimento com `mailto:` funcionando.
    - Depoimentos, FAQ da associação (8 perguntas, com FAQPage) e CTA repetido 3×, sempre com o aviso "abre em nova aba, na plataforma de associados (Associatec)".
- Gráficos:
  - Paleta validada com o script da skill de dataviz: azul-500 #255d96 + sol-600 #E0A800. Passa em faixa de luminosidade, croma, CVD (ΔE 34) e visão normal (ΔE 39). As cores da marca puras falhavam na faixa de luminosidade.
  - O amarelo tem contraste < 3:1 com o fundo, compensado com rótulo visível em todo valor e tabela de dados em cada gráfico.
  - Gráficos sem tooltip: todos os valores (2 a 3 por gráfico) já têm rótulo direto, então o hover não acrescentaria informação.
  - Descrição em texto para leitores de tela.
- GTM: `associe_cta_click` nos CTAs internos e `associe_outbound` nos botões que levam ao Associatec; `contact_click` nos e-mails de associação.
- Reescritas registradas:
  - Associe-se: os títulos em MAIÚSCULAS viraram caixa normal e as listas com "–" viraram checklists. O título duplicado ("PROCESSO ASSOCIATIVO – DOCUMENTAÇÃO" aparecia 2×) virou "Documentação" com duas colunas.
  - O passo a passo é novo, mas construído com frases do texto original. O passo "Boas-vindas" é texto novo, sem prazos.
  - Benefícios: o item "Rastreamento Softwares de Gestão" (dois itens colados no original) foi separado em "Rastreamento" e "Softwares de gestão específicos para locadoras"; "aba Perguntas & Respostas" → "seção Perguntas & Respostas".
  - FAQ da associação: respostas montadas só com o texto existente. A primeira versão do resumo da #251 acrescentava "bancos", o que não está no original; foi corrigido para o texto integral.
- Verificação: 20 verificações (5 páginas × 4 larguras) sem problemas; os gráficos foram conferidos visualmente em 360 e 1280.
- Pendências:
  - Faixa de valores da associação.
  - PDF do Anuário.
  - Validação das descrições de Biometria e Checklist (texto explicativo novo, a partir do banner).

### Fase 06 — Notícias, Artigos e Eventos (19/10/2026)
- O que foi feito:
  - **/noticias:** destaque principal, grade, busca, filtro por tema e paginação de 9 por página. Tudo sincronizado com a URL (`?q=`, `?tema=`, `?pagina=`), para que filtros possam ser compartilhados. A 1ª página sai em HTML estático (fallback indexável).
  - **/noticia/[slug]:** URL original preservada, inclusive slugs com hífen final ou duplo. Tem tema, data, tempo de leitura, imagem, corpo, compartilhamento por links simples (WhatsApp, LinkedIn, Facebook, X, copiar link), relacionadas (mesmo tema primeiro), NewsArticle e CTA "Ainda não é associado?".
  - **/artigos e /artigo/[slug]:** cards com nome, cargo e foto do autor; página com bio ("Sobre o autor", a partir da assinatura do texto original), outros artigos e schema Article com o autor como Person.
  - **/eventos:** próximos e realizados, recalculados diariamente (revalidate 24h).
  - **/eventos/[slug]:** programação, números da edição anterior, vídeo, local, organização, plataforma de inscrição (portal EXPO ABLA, Associatec ou Sympla), expositores e notícia relacionada, com schema Event.
  - **/videos (nova):** os 8 "Fala, Associado!", o institucional e a EXPO ABLA 2025.
- Conteúdo de exemplo real migrado: 10 notícias, 6 artigos e 4 eventos (EXPO ABLA 2026, Curso Precificação – Maceió, Talks Reforma Tributária – CE, C-MOVE MG 2024).
- Redirects: /evento/5684 e /evento/5847 → slugs novos; demais /evento/{id} → /eventos. /destaques → /noticias. Paginação antiga → `?pagina=`.
- Decisões:
  - As notícias atuais não têm categoria. Criei 5 temas editoriais (Tributação, Eventos, Associação, Capacitação, Mercado) e classifiquei as 10 migradas; o cliente pode renomear em `content/noticias/*.json`.
  - O link de inscrição dos eventos do Associatec usa a organização "abla", corrigindo o "abravet" do site atual. `[PENDENTE TÉCNICO]` validar com a Associatec.
- Verificação:
  - 22 verificações (12 rotas × 360/1280) sem problemas.
  - Teste em navegador: paginação (9 + 1), filtro por tema (3 em Tributação), busca ("ipva" encontra 1, a notícia que a busca atual não achava), resultado vazio com saída e select de tema atualizando a URL.
  - JSON-LD presente: NewsArticle, Article, Event e BreadcrumbList.
- Pendências:
  - Migração das ~250 notícias e ~70 artigos restantes (o script de migração usado está descrito no relatório final).
  - Detalhes dos eventos do Associatec (local, horário, valores).

### Fase 07 — Contato e Área do Associado (19/10/2026)
- O que foi feito:
  - **/contato:**
    - Central por assunto, com 8 assuntos e todos os canais rotulados (telefones de SP, Brasília e 0800, 3 WhatsApps com finalidade, e-mails). Cada assunto tem atalho para o formulário já com o assunto escolhido (`?assunto=`).
    - Formulário com os campos do atual (nome, e-mail, telefone, empresa, mensagem), mais assunto, consentimento LGPD e mensagens de sucesso e erro.
    - Redes sociais e as duas sedes com mapa sob demanda.
  - **/area-do-associado:** entrada com botão para o sistema de associados (https://sistema.abla.com.br/AreaAssociados, com aviso de nova aba), "o que tem lá dentro" (a partir das FAQs #244/#247/#249 e de "atualização de cadastro via site"), atalhos (benefícios, assessoria, 0800, Perguntas & Respostas, Uniabla, PriceFleet), "Esqueci minha senha" com o texto real do botão do sistema e "Ainda não é associado?".
  - **/imprensa (nova):** contatos ABLA e EMFOCO, números do setor, porta-vozes (presidente e vice), logotipo para download e notícias recentes.
  - **/seja-parceiro (nova):** oportunidade em números, formas de parceria, parceiros atuais e formulário "Quero ser parceiro".
  - **/busca (nova):** busca global em páginas, notícias, artigos, FAQ e eventos, com filtro por tipo, radical das palavras, sinônimos do setor (CNH ↔ habilitação, multa ↔ infração) e eventos `search` / `search_result_click`.
  - **404:** busca e 6 atalhos.
  - **/politica-de-privacidade e /acessibilidade (novas):** a política descreve com precisão o funcionamento técnico do site; o texto jurídico final está `[PENDENTE CLIENTE]`.
  - O botão flutuante de contato já estava em todas as páginas desde a fase 02. Ele é ocultado em /contato, onde seria redundante.
- Verificação:
  - 20 verificações sem problema, depois de corrigir um overflow de e-mail longo e o contraste do "404".
  - Teste funcional `qa/formularios.mjs`, com 11 checagens aprovadas: assunto pela URL, resumo de erros com foco, sucesso, generate_lead, newsletter bloqueando sem consentimento, parceiro e 4 buscas.
  - Um receptor de webhook de teste recebeu os 3 envios com o destino certo por assunto (imprensa → olivo@abla.com.br) e o consentimento registrado.
  - Sem webhook, a API de produção responde 503 com canal alternativo, de propósito, para não simular envio.
- Integrações Associatec: cadastro (link atual mantido) e login (sistema.abla.com.br) verificados em navegador real; ambos abrem a tela de login da plataforma. O SSO direto do site para a plataforma continua `[PENDENTE TÉCNICO]`.
- Pendências:
  - Destino real dos formulários (SMTP/CRM) e ferramenta de newsletter.
  - Texto jurídico da política, CNPJ e encarregado (DPO).
  - Horários de atendimento.
  - E-mail de parcerias.

### Fase 08 — Revisão final (19/10/2026)
- **Inventário:** 98 de 98 itens marcados.
- **Acervo completo migrado:** 255 notícias e 74 artigos, com URLs originais.
  - Duas notícias homônimas (`…veiculos` e `…veiculos--`) foram preservadas como páginas distintas.
  - Imagens em base64 embutidas no HTML também foram migradas.
- **Redirects:** `qa/redirects.mjs` testou 409 URLs antigas; 409 corretas (345 preservadas e 64 com 301). As rotas legadas com query passaram para `proxy.ts`, para destinos limpos.
- **Links:** 37.913 internos, `mailto:` e `tel:` sem nenhum quebrado.
  - 18 links mortos de terceiros no acervo foram desfeitos, com o texto mantido (`docs/links-removidos.json`).
  - O link da Uniabla foi trocado para `uniabla.com.br`, porque `www.uniabla.com.br` está com erro 522.
- **Acessibilidade:**
  - axe sem violações em 40 páginas × 4 larguras, mais o banner de cookies.
  - Reflow a 320 px OK (corrigido um overflow em /imprensa).
  - Teclado OK em 6 páginas.
- **SEO:** 406 páginas com title e description únicos (desambiguação de homônimos por data e autor), 1 H1, canonical e JSON-LD válido. Também foram criados `sitemap.xml`, `robots.txt`, manifest e favicons.
- **Performance (Lighthouse mobile):** 91 a 95; Acessibilidade, Boas práticas e SEO com 100.
  - Otimizações: banner de cookies renderizado no servidor, Montserrat com `display: optional`, favicon de 36 KB → 1,5 KB e índice da busca em JSON estático sob demanda.
  - O LCP de laboratório ficou em 2,9–3,3 s. Fica a recomendação de medir com dados de campo após publicar com CDN (relatório §4).
- **LGPD/GTM:** 0 requisições ao Google antes do consentimento; GTM-NXPG59J só após "Aceitar"; Consent Mode v2; eventos de conversão verificados.
- **Dependências:** `npm audit` com 0 vulnerabilidades (puppeteer-core atualizado para a v25; Lighthouse rodado via pasta temporária, fora do projeto).
- **Scripts:** a migração foi versionada em `scripts/migracao/`.
- **Saída:** `docs/relatorio-final.md`.

### Homologação na Vercel (10/11/2026)
- **Publicação:** `redesign-2027` incorporada à `main`. O preview para o cliente fica em `siteabla2027.vercel.app`.
- **Modo homologação (`homologacao` em `lib/site.ts`):** vale para qualquer deploy na Vercel.
  - `robots.txt` com `Disallow: /` e header `X-Robots-Tag: noindex, nofollow` em todas as páginas.
  - GTM-NXPG59J não carrega, para que as visitas de teste não entrem no Analytics da ABLA.
- **No lançamento:** definir `SITE_LANCADO=1` nas variáveis de ambiente da Vercel (Production) e fazer um novo deploy.

<!-- ### Fase XX
- O que foi feito:
- Arquivos criados/alterados:
- Pendências:
-->
