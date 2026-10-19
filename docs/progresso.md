# Progresso do redesign

Atualize este arquivo ao fim de cada fase. Leia-o antes de começar qualquer fase.

## Status das fases
| Fase | Arquivo | Status | Aprovado por | Data |
|---|---|---|---|---|
| 01 | Estratégia e sitemap | ✅ Aprovada | Revisão humana (chat) | 19/10/2026 |
| 02 | Design system | ⬜ Não iniciada | | |
| 03 | Home | ⬜ Não iniciada | | |
| 04 | Quem Somos | ⬜ Não iniciada | | |
| 05 | Setor, Benefícios e Associe-se | ⬜ Não iniciada | | |
| 06 | Notícias, Artigos e Eventos | ⬜ Não iniciada | | |
| 07 | Contato e Área do Associado | ⬜ Não iniciada | | |
| 08 | Revisão final | ⬜ Não iniciada | | |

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

<!-- ### Fase XX — título
- O que foi feito:
- Arquivos criados/alterados:
- Pendências:
-->
