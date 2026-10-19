# Relatório final — redesign do site da ABLA

**Data:** 19/10/2026 · **Branch:** `redesign-2027` · **Fases:** 01 a 08 concluídas (execução contínua autorizada pelo usuário; a revisão humana das fases 02–08 acontece sobre este relatório)

---

## 1. Resumo

O novo site da ABLA está pronto para revisão e homologação. Ele substitui um "mural de banners" por um site que diz em 5 segundos quem é a ABLA, para quem serve e por que se associar, e leva cada público ao seu objetivo.

- **Nada do site atual foi perdido:** os **98 itens do inventário** estão implementados, e **409 URLs antigas** foram testadas (345 preservadas e 64 com redirect 301 para o destino certo).
- **Todo o acervo foi migrado:** **255 notícias, 74 artigos e 49 perguntas frequentes** (eram 50; uma era duplicada), com URLs originais.
- **Qualidade medida, não estimada:**
  - Acessibilidade 100, SEO 100 e Boas práticas 100 no Lighthouse em todas as páginas testadas; Performance de 91 a 95.
  - 0 violações WCAG 2.2 AA no axe em 40 páginas × 4 larguras.
  - 0 links internos quebrados em 37.913 links.
  - 0 vulnerabilidades no `npm audit`.
- **Conversão em primeiro plano:**
  - "Quero ser associado" em destaque permanente no topo.
  - Página Associe-se com checklist de requisitos e passo a passo.
  - Eventos de GTM em todos os CTAs.
- **O que depende do cliente:** a lista de `[PENDENTE CLIENTE]` (seção 8). Nada foi inventado; onde faltava dado, o site mostra uma alternativa honesta (ex.: "solicite pelo e-mail") e o código marca a pendência.

---

## 2. Antes × depois

| Tema | Site atual | Novo site |
|---|---|---|
| Primeira impressão | Carrossel automático de 4 banners com texto dentro da imagem | Hero estático com proposta de valor, 2 CTAs e selo ISO 9001 |
| Navegação | "Quem Somos" não clicável; Notícias só no rodapé | Quem Somos com página própria; Notícias no menu; barra utilitária com 0800, busca e Área do Associado |
| Associe-se | Parede de texto, título duplicado, e-mails quebrados, CTA só no fim | Checklist "quem pode", passo a passo em 5 etapas, documentos em 2 colunas, Projeto ISA, FAQ, CTA 3× com aviso de plataforma externa |
| Benefícios | Listas longas, sem agrupamento nem prova social | 3 pilares, ferramentas (PriceFleet, Serasa, biometria, checklist), assessoria em grupos, 0800 em destaque, depoimentos, CTA no meio e no fim |
| Dados do setor | Texto corrido | Números em destaque com fonte e data, 3 gráficos acessíveis (com tabela) |
| WhatsApp | 3 números + link encurtado, sem rótulo | Central de contato por assunto; cada canal com finalidade escrita |
| Conteúdo em imagem | Serviços, parcerias e ofertas só dentro de banners | Todo o conteúdo virou texto real (cards de parceiros e serviços) |
| Vídeos (depoimentos) | 10 vídeos em miniatura de 249 px, que pareciam "seções vazias" | Página de vídeos, depoimentos na home, Benefícios e Associe-se; o player só carrega no clique |
| Perguntas frequentes | 50 itens em 10 páginas, sem tema nem busca | 49 perguntas em 7 temas, com busca no texto, página própria por pergunta e FAQPage |
| Busca | Só em notícias e quebrada ("ipva" = 0 resultados) | Busca global (páginas, notícias, artigos, FAQ, eventos), com sinônimos do setor ("ipva" = 16 resultados) |
| Eventos | Página sem link no menu; detalhe redirecionava para outra entidade ("abravet") | Eventos próximos e realizados, detalhe com programação e inscrição, schema Event |
| E-mails | Todos os links `mailto:` quebrados (`//email@…`); e-mail de Brasília apontando para outro endereço | Todos os `mailto:` e `tel:` corretos (verificados automaticamente) |
| Acessibilidade | Zoom bloqueado, banners com `alt="..."` | Zoom liberado (reflow verificado a 320 px), foco visível, navegação 100% por teclado, contraste AA |
| SEO técnico | Sem robots/sitemap, mesmo title em todas as páginas, sem description, sem H1 na home | robots.txt, sitemap.xml (409 URLs), title e description únicos em 406 páginas, 1 H1 por página, dados estruturados |
| LGPD | Sem banner; formulários sem consentimento | Banner de cookies (GTM só após consentimento) e consentimento explícito em todos os formulários |
| Marca | Duas versões de logo | Logo único (PNG atual recortado, provisório até chegar o SVG) e favicon a partir do símbolo |

### Diagnóstico do inventário × solução

| # | Problema | Resolvido em |
|---|---|---|
| 1 | Home sem narrativa | Fase 03 (hero + 11 blocos em ordem de jornada) |
| 2 | Texto dentro de imagem | Fases 03/05 (banners transcritos em `content/parceiros.json`) |
| 3 | Carrossel automático | Fase 03 (hero estático) |
| 4 | WhatsApps sem rótulo | Fase 07 (central por assunto); finalidades a confirmar |
| 5 | Navegação inconsistente | Fase 02 (menu e Quem Somos clicável) |
| 6 | Seções "vazias" | Eram vídeos minúsculos: Fases 03/06 (vídeos em destaque) |
| 7 | Dados enterrados | Fases 03/05 (contadores e gráficos) |
| 8 | Benefícios sem estrutura | Fase 05 |
| 9 | Associe-se confuso | Fase 05 |
| 10 | Zoom bloqueado / alt-text | Fase 02 (viewport) e todas (alt) |
| 11 | Duas versões de logo | Fase 02 (logo único) |
| 12 | Newsletter sem proposta | Fase 02 (o que recebe, frequência, cancelamento) |
| 13 | E-mails quebrados no rodapé | Fase 02 |
| 14 | SEO técnico ausente | Fases 02–08 |
| 15 | Busca quebrada | Fase 07 |
| 16 | Conteúdo escondido em banners | Fases 03/05 |
| 17 | Código de Conduta vazio / FAQ duplicada | Fase 04 (estrutura pronta; texto pendente) |
| 18 | Eventos órfãos | Fase 06 |

---

## 3. Números do projeto

| Item | Quantidade |
|---|---|
| Páginas geradas | 410 (24 fixas, 255 notícias, 74 artigos, 49 perguntas, 4 eventos, 4 técnicas) |
| Itens do inventário implementados | 98 de 98 |
| URLs antigas testadas | 409: 345 preservadas (200) e 64 redirecionadas (301), 0 falhas |
| Regras de redirect | 67 (58 em `content/redirects.json`, 9 rotas legadas com query tratadas em `proxy.ts`) |
| Links verificados | 37.913 internos, `mailto:` e `tel:`: 0 quebrados · 79 externos distintos: 72 OK, 7 sem verificação automática (seção 6) |
| Links mortos de terceiros removidos do conteúdo antigo | 18 (texto mantido; lista em `docs/links-removidos.json`) |

---

## 4. Lighthouse (mobile, Slow 4G simulado, servidor local de produção)

| Página | Performance | Acessibilidade | Boas práticas | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | 93 | 100 | 100 | 100 | 1.0 s | 3.1 s | 0 | 50 ms |
| `/associe-se` | 95 | 100 | 100 | 100 | 1.0 s | 3.0 s | 0 | 60 ms |
| `/beneficios` | 95 | 100 | 100 | 100 | 1.0 s | 3.0 s | 0 | 60 ms |
| `/setor-de-locacao` | 91 | 100 | 100 | 100 | 1.1 s | 3.3 s | 0 | 120 ms |
| `/noticias` | 92 | 100 | 100 | 100 | 1.1 s | 3.3 s | 0 | 60 ms |
| `/noticia/hora-de-revisar-os-creditos-tributarios` | 94 | 100 | 100 | 100 | 1.0 s | 3.0 s | 0 | 50 ms |
| `/perguntas-frequentes` | 93 | 100 | 100 | 100 | 1.2 s | 3.3 s | 0 | 50 ms |
| `/contato` (mediana de 3 rodadas) | 95 | 100 | 100 | 100 | 1.1 s | 2.9 s | 0 | 100 ms |

**Leitura honesta dos números:**
- A meta de Performance ≥ 90 foi atingida em todas as páginas. CLS (0) e TBT (≤ 120 ms) estão verdes.
- **O LCP de laboratório (2,9–3,3 s) está acima dos 2,5 s de um Core Web Vital "verde".** A medição usa Slow 4G simulado e um servidor local sem CDN. O elemento de LCP é texto (o H1 ou o banner de cookies), e o tempo restante é quase todo download de fontes e CSS na rede simulada.
- Otimizações já aplicadas: banner de cookies renderizado no servidor; fonte de títulos com `display: optional`; favicon de 36 KB → 1,5 KB; vídeos e mapas sob demanda; imagens AVIF/WebP com lazy-load.
- Também foi testada a retirada do preload da fonte do corpo. Piorou /noticias (LCP de 4,0 s) e foi revertida.
- **Recomendação:** publicar em hospedagem com CDN e HTTP/2 ou HTTP/3 (ex.: Vercel) e medir o CWV real (dados de campo) nas primeiras 4 semanas. A meta "CWV verde" deve ser confirmada com dados de campo, não de laboratório.

---

## 5. Acessibilidade, SEO, LGPD e analytics

**Acessibilidade (WCAG 2.2 AA)**
- axe-core (WCAG 2.0/2.1/2.2 A e AA + boas práticas): **0 violações** em 40 páginas, a 360 e 1280 px. O banner de cookies também foi auditado: 0 violações.
- Sem rolagem horizontal em 320 (equivale a zoom de 400%), 360, 768, 1280 e 1440 px.
- Teclado: o "Pular para o conteúdo" é o primeiro foco e funciona, e todas as paradas de Tab têm foco visível. O mega-menu abre com Enter e fecha com Esc devolvendo o foco. O menu mobile é diálogo com foco preso.
- Contraste: 18 pares de cor em uso, todos ≥ 4,5:1 (texto) ou ≥ 3:1 (interface). A tabela fica em `/design-system`.
- Gráficos com descrição em texto e tabela de dados; paleta validada para daltonismo.
- Limitação conhecida: os vídeos do YouTube dependem das legendas do próprio YouTube (seção 8).

**SEO**
- 406 páginas analisadas: 0 titles duplicados, 0 descriptions duplicadas, 1 H1 por página, canonical em todas, `lang="pt-BR"`.
- Dados estruturados: Organization, BreadcrumbList (405), NewsArticle (255), Article (74), FAQPage (51) e Event (4), todos com JSON válido.
- `robots.txt` e `sitemap.xml` com 409 URLs. Host sem www redireciona com 301 para www.

**LGPD e analytics (GTM-NXPG59J)**
- Na primeira visita, **0 requisições ao Google** antes da escolha. "Recusar opcionais" mantém 0, e a escolha é lembrada.
- "Aceitar" carrega o GTM-NXPG59J, com Consent Mode v2 (default + update). O GA4 G-4V2ZLN2W6S passa a vir só pelo GTM (antes era carregado em duplicidade).
- Eventos verificados: `cookie_consent`, `associe_cta_click`, `associe_outbound`, `generate_lead`, `newsletter_signup` e `search`. A especificação completa de eventos e parâmetros está em `docs/estrategia.md` §4.
- **Ação no GTM:** criar as tags/acionadores do GA4 para esses eventos personalizados no container. O site já os envia; o container atual não foi acessado.

**Formulários** (teste funcional com receptor de webhook)
- Contato, newsletter e parceiro chegaram ao destino com o consentimento registrado e o roteamento por assunto (ex.: imprensa → olivo@abla.com.br).
- Erros são anunciados e recebem foco; o consentimento é obrigatório.
- Sem webhook configurado, a API de produção responde com erro e indica um canal alternativo. O site nunca simula um envio.

---

## 6. O que encontramos no site atual (vale corrigir já, independentemente do redesign)

1. **`www.uniabla.com.br` está fora do ar (erro 522).** O site atual e as artes linkam para ele; `uniabla.com.br` (sem www) funciona. O novo site usa o endereço que funciona.
2. **Todos os links de e-mail estão quebrados** (`href="//email@…"`), e o e-mail de Brasília aponta para `adm@`, não para `adm.bsb@`.
3. **A busca não encontra conteúdo existente** ("ipva" retorna 0).
4. **O detalhe de evento no celular redireciona para o Associatec de outra entidade ("abravet").**
5. **O GA4 é carregado duas vezes** (gtag direto e GTM), o que pode duplicar métricas.
6. **O banner do C-Move MG divulga um evento de agosto de 2024.**
7. Não há robots.txt nem sitemap.xml, e o 404 expõe a página de erro do ASP.NET.
8. 18 links em notícias antigas levam a sites que não existem mais. Dois PDFs de 2020 (ofícios sobre COVID-19) já davam 404 no site atual.
9. **Links não verificáveis automaticamente:**
   - Facebook (2): confirmados no navegador.
   - rebrand.ly (5 links em notícias antigas): protegidos por desafio do Cloudflare. **Conferir manualmente** se ainda levam a algum lugar útil.

---

## 7. Decisões que pedem validação humana

As fases 02 a 08 rodaram sem pausa, a pedido do usuário. Estas são as decisões de maior impacto para revisar:

1. **Cores:** Azul #003566 e Amarelo #FFC300, medidos nos materiais atuais. O amarelo é usado só como fundo (botão primário).
2. **Header em duas camadas no desktop** (barra utilitária + menu) e **"Quero ser associado" amarelo fixo** no topo.
3. **Temas das notícias:** 5 temas editoriais (Tributação, Eventos, Associação, Capacitação, Mercado). As 10 notícias recentes foram classificadas manualmente; as **245 mais antigas, por palavra-chave** (`temaAutomatico: true` no JSON), para revisão.
4. **Fotos de artigos tratadas como foto do autor** (estavam no topo do texto original). O alt é "Foto de {autor}". Confirmar.
5. **Textos novos de microcopy:**
   - títulos dos marcos da história;
   - passo a passo da associação (o passo "Boas-vindas" é texto novo);
   - descrições curtas de Biometria e Checklist;
   - formatos de parceria;
   - política de privacidade (descrição técnica, sem validação jurídica);
   - declaração de acessibilidade.
6. **Destino dos formulários** via webhook configurável, em vez de SMTP direto.
7. **Domínio do Associatec para eventos:** os links de inscrição usam a organização "abla" (corrigindo o "abravet").

O registro completo de decisões e reescritas está em `docs/progresso.md`.

---

## 8. Lista final `[PENDENTE CLIENTE]`

**Marca e conteúdo**
- [ ] Códigos de cor oficiais e logo em vetor (SVG). Hoje é usado o PNG atual recortado.
- [ ] Fotos institucionais (hero, sede, eventos) e fotos da diretoria.
- [ ] Texto ou PDF do **Código de Conduta** (a página atual está vazia; a nova está pronta para índice e download).
- [ ] **Anuário ABLA** em PDF e autorização para publicar em /anuario.
- [ ] Faixa de valores da taxa de adesão e da contribuição (ou decisão de não exibir).
- [ ] Confirmar "mais de 900 locadoras" (banner "Seja Parceiro") como número de associadas. Não foi usado.
- [ ] Frases curtas dos 8 depoimentos em vídeo e autorização para uso em destaque.
- [ ] Legendas revisadas ou transcrições dos vídeos (WCAG 1.2.2).
- [ ] Logos dos parceiros em alta resolução, autorização e validade das ofertas (Chevrolet, Banco Stellantis, BYD, Serasa, PriceFleet).
- [ ] Validar as descrições de Biometria facial e Checklist.
- [ ] Revisão de alt-text das 70 imagens migradas do acervo (notícias com alt vazio, isto é, decorativo; artigos com "Foto de {autor}").
- [ ] Revisão jurídica de atualidade das 49 FAQs (ex.: #260 RENAPTV, #258 multas NIC).
- [ ] Revisar os temas automáticos das 245 notícias antigas.
- [ ] Os 2 PDFs de 2020 (ofícios COVID-19) que já davam 404, se ainda existirem.
- [ ] Detalhes dos eventos do Associatec (Curso de Precificação em Maceió, Talks da Reforma Tributária no CE): local, horário e valores.

**Contato e atendimento**
- [ ] Finalidade de cada WhatsApp: 99201-1110 (serviços), 91608-1013 (Serasa) e 93429-7652 (Uniabla, mas usado como "geral" no site atual). As finalidades foram inferidas dos banners.
- [ ] E-mail principal da associação (relacionamento@ ou admsp@) e se há WhatsApp de relacionamento.
- [ ] E-mail responsável por parcerias; se adm@abla.com.br existe e para quê.
- [ ] Horário de atendimento dos canais.
- [ ] Telefone e e-mail da unidade de Belo Horizonte.

**Jurídico e dados**
- [ ] CNPJ da ABLA (rodapé e política).
- [ ] Texto jurídico final da política de privacidade, nome e contato do encarregado (DPO) e prazos de retenção.
- [ ] Acesso ao GA4/GTM atuais (linha de base de métricas e criação das tags dos novos eventos).
- [ ] Ferramenta de e-mail marketing da newsletter e destino dos formulários (SMTP, CRM ou e-mail).

**Técnicas (com a Associatec)**
- [ ] SSO ou login direto do site para a Área do Associado. Hoje é um link para `sistema.abla.com.br/AreaAssociados`, verificado.
- [ ] Validar os links de inscrição de eventos (organização "abla") e decidir a origem dos dados de eventos (integração ou cadastro em `content/eventos.json`).
- [ ] Lista de IDs de eventos antigos para ampliar os redirects de `/evento/{id}`. Hoje os IDs desconhecidos vão para /eventos.

---

## 9. Checklist de publicação

**Antes de apontar o DNS**
- [ ] Revisar e aprovar as decisões da seção 7.
- [ ] Resolver as pendências bloqueantes: finalidade dos WhatsApps, destino dos formulários e texto da política de privacidade. As demais podem entrar depois.
- [ ] Configurar as variáveis de ambiente `FORMS_WEBHOOK_URL` e `NEWSLETTER_WEBHOOK_URL` e testar um envio real de cada formulário.
- [ ] Hospedagem com CDN, HTTPS e HTTP/2+ (recomendado: Vercel, compatível com Next.js 16 sem configuração extra).
- [ ] Ambiente de homologação: rodar `npm run build` e os scripts de QA (seção 10) contra a URL de homologação.
- [ ] No GTM-NXPG59J: tags GA4 para os eventos da estratégia §4 e conferência de que nenhuma tag dispara sem consentimento.
- [ ] Remover o gtag direto do GA4 do site antigo (evita contagem dupla durante a transição).
- [ ] Combinar com a Associatec/Sinctec a janela de troca (as rotas `/MinhaConta/*` e `/Busca/*` passam a ser do novo site).

**Na virada**
- [ ] Apontar `www.abla.com.br` e `abla.com.br` para o novo servidor (o redirect sem www → www já está configurado).
- [ ] Rodar `node qa/redirects.mjs https://www.abla.com.br`: as 409 URLs antigas devem passar.
- [ ] Enviar o `sitemap.xml` no Google Search Console e pedir indexação da home.

**Depois (primeiras 4 semanas)**
- [ ] Acompanhar no Search Console: erros 404, cobertura e Core Web Vitals de campo.
- [ ] Acompanhar no GA4 os KPIs da estratégia: cliques em "Quero ser associado", leads, newsletter e buscas.
- [ ] Conferir os 5 links rebrand.ly das notícias antigas.
- [ ] Revisar os temas automáticos e os alt-texts do acervo.

---

## 10. Como verificar (scripts versionados em `qa/`)

```bash
npm run build && npx next start -p 3100
node qa/auditar.mjs        # axe WCAG 2.2 AA, H1, meta, overflow e telas em 360/768/1280/1440
node qa/teclado.mjs        # skip link, foco visível, mega-menu, menu mobile
node qa/seo.mjs            # title/description únicos, H1, canonical, JSON-LD (lê o build)
node qa/links.mjs          # links internos, âncoras, mailto/tel e externos (lê o build)
node qa/redirects.mjs      # todas as URLs do site atual: 200 ou 301 para o destino certo
node qa/consentimento.mjs  # LGPD: GTM só após consentimento; eventos de conversão
node qa/formularios.mjs    # formulários e busca (requer *_WEBHOOK_URL apontando para um receptor de teste)
```
No Git Bash do Windows, prefixe com `MSYS_NO_PATHCONV=1` ao passar `--rotas=/...`.

A migração do acervo foi feita por script a partir do HTML do site atual: conversão Froala/Word → blocos de texto, links preservados, imagens reduzidas a no máximo 1600 px e detecção de autor pela assinatura. Se houver novas publicações no site atual até a virada, rode a migração de novo para trazê-las; ela não sobrescreve o que já existe.
