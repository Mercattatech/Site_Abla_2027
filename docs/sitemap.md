# Sitemap e de/para do novo site ABLA

Fase 01: arquitetura de informação (item 3) e tabela de/para (item 4). Domínio canônico: **https://www.abla.com.br**.

---

## 1. Princípios de URL (decisão)

1. **Preservar toda URL de conteúdo que já funciona.** As páginas institucionais (`/historias`, `/diretoria`…) e os detalhes de notícias e artigos (`/noticia/{slug}`, `/artigo/{slug}`, cerca de 335 URLs indexadas) mantêm o endereço exato. A hierarquia aparece no breadcrumb e no menu, não na URL. **Motivo:** zero perda de SEO e de links externos, e menos redirects para manter.
2. **Redirect 301 só quando a URL atual é técnica, duplicada ou quebrada:** rotas ASP.NET de paginação e busca, `/destaques`, `/home`, `/pergunta-frequente/{id}`, `/evento/{id}`, `/MinhaConta/Login`.
3. **Páginas novas** recebem URLs curtas, em português, sem acento, em minúsculas e hifenizadas.
4. Todos os redirects ficam versionados em `content/redirects.json` e são aplicados via `next.config` (`permanent: true`).
5. Host: `abla.com.br` → `www.abla.com.br` (301) e `http` → `https` (301).

---

## 2. Arquitetura de informação

### 2.1 Navegação utilitária (header, sempre visível)
| Item | Tipo | Destino |
|---|---|---|
| Busca | ícone + campo (abre painel) | /busca |
| Área do Associado | botão secundário | /area-do-associado |
| **Quero ser associado** | botão primário (destaque) | /associe-se |

No mobile: logo + "Quero ser associado" + menu (hambúrguer). A busca e a Área do Associado ficam no topo do menu aberto.

### 2.2 Navegação principal
| Item | Clicável? | Submenu |
|---|---|---|
| **Quem Somos** | ✅ sim → /quem-somos (corrige o `javascript:void`) | Nossa história · Como atuamos · Propósito, valores e qualidade · Diretoria · Onde estamos · Código de conduta |
| **Setor de Locação** | ✅ → /setor-de-locacao | Panorama e números · Como abrir uma locadora · Anuário ABLA |
| **Benefícios** | ✅ → /beneficios | Montadoras · Bancos e financiamento · Seguros · Ferramentas e serviços · Assessoria · Negócios (âncoras) |
| **Notícias** | ✅ → /noticias (**agora no topo**, corrige o diagnóstico 5) | Notícias · Artigos · Eventos · Vídeos |
| **Uniabla** ↗ | link externo (ícone e texto "abre em nova aba" para leitor de tela) | — |
| **Contato** | ✅ → /contato | Fale com a ABLA · Perguntas frequentes · Imprensa · Seja parceiro |

**Decisões:**
- **Perguntas Frequentes sai de Quem Somos e vai para Contato.** As 50 perguntas tratam de operação (multas, IPVA, contratos) e não da instituição. Quem tem dúvida procura em "Contato/atendimento". Com isso, o FAQ vira a primeira camada de autoatendimento antes do formulário. A URL é mantida.
- **Redes sociais saem do header** e ficam no rodapé, em /contato e em /imprensa. Isso libera espaço para os CTAs de conversão. O conteúdo não se perde, só muda de lugar.
- 6 itens no menu principal + 3 utilitários: no limite recomendado para leitura rápida e teclado.

### 2.3 Árvore de páginas

```
/                                   Home
├── /quem-somos                     [NOVA] Hub institucional (resumo + vídeo institucional + links)
│   ├── /historias                  Nossa história
│   ├── /modernizacao               Como atuamos  (rótulo novo, URL mantida)
│   ├── /grandes-principios         Propósito, valores e qualidade (+ selo ISO 9001)
│   ├── /diretoria                  Diretoria 2024–2026
│   ├── /onde-estamos               Onde estamos (SP, Brasília, Belo Horizonte)
│   └── /codigo-de-conduta          Código de conduta  [PENDENTE CLIENTE: conteúdo]
├── /setor-de-locacao               Panorama e números do setor
│   ├── /como-abrir-uma-locadora    [NOVA] Guia para empreendedores (SEBRAE, SEST/SENAT, Uniabla, FAQ)
│   └── /anuario                    [NOVA] Anuário ABLA  [PENDENTE CLIENTE: PDF + autorização]
├── /beneficios                     Benefícios (âncoras #descontos #bancos #seguros #ferramentas #servicos #negocios)
├── /associe-se                     Associe-se (âncoras #quem-pode #como-funciona #documentos
│                                   #filiacao-provisoria #investimento #projeto-isa #duvidas)
├── /noticias                       Notícias (lista paginada ?pagina=N, filtro por tema na fase 06)
│   └── /noticia/{slug}             Notícia (URL mantida)
├── /artigos                        Artigos assinados (lista paginada)
│   └── /artigo/{slug}              Artigo (URL mantida)
├── /eventos                        Eventos (próximos + realizados)
│   └── /eventos/{slug}             [NOVA estrutura] Detalhe do evento (Event schema; inscrição Sympla/Associatec)
├── /videos                         [NOVA] Vídeos: Fala, Associado! · Institucional · Eventos
├── /contato                        Central de contato (por assunto) + formulário
├── /perguntas-frequentes           Central de dúvidas (7 categorias, busca, FAQPage schema)
│   └── /perguntas-frequentes/{slug}  [NOVA estrutura] Pergunta individual (substitui /pergunta-frequente/{id})
├── /imprensa                       [NOVA] Sala de imprensa (contatos, porta-vozes, dados, releases, kit de marca)
├── /seja-parceiro                  [NOVA] Para montadoras, bancos, seguradoras e fornecedores
├── /area-do-associado              Área do Associado (o que tem dentro + acesso ao login Associatec)
├── /busca                          [NOVA] Busca global (páginas, notícias, artigos, FAQ, eventos)
├── /politica-de-privacidade        [NOVA] Privacidade e cookies (LGPD)
├── /acessibilidade                 [NOVA] Declaração de acessibilidade
└── 404 personalizada               [NOVA] com busca e atalhos
```

Arquivos técnicos novos: `/robots.txt`, `/sitemap.xml` (gerado), `/manifest.webmanifest`, favicons.

### 2.4 Home (estrutura de seções, só para posicionar o conteúdo; o desenho fica na fase 03)
1. **Hero** estático: proposta de valor + "Quero ser associado" + "Conheça os benefícios" (sem carrossel)
2. **Números do setor** (1,7 mi veículos · 37 mil locadoras · ~13% da produção nacional · desde 1977), com fonte e data
3. **3 pilares** (Representação, Economia, Conhecimento) → Benefícios / Associe-se
4. **Acesso rápido do associado**: Área do Associado · PriceFleet/Preço Justo · Uniabla · Perguntas frequentes · 0800
5. **Fala, Associado!**: depoimentos em vídeo (facade leve, carrega o YouTube só no clique)
6. **Notícias e artigos**: 3–4 notícias + 3 artigos
7. **Eventos**: próximos eventos (Expo ABLA, Talks, cursos) + vídeo da Expo
8. **Ofertas e parceiros**: cards com texto real (GM Envolve, Banco Stellantis, BYD, Serasa…), com rótulo "Parceiro" e data de validade
9. **Uniabla**: "Capacitar é investir no crescimento da sua locadora"
10. **Seja parceiro**: faixa curta para público 4
11. **Newsletter** com proposta de valor ("Receba informações do setor de locação")

### 2.5 Rodapé
- **Coluna 1, Institucional:** logo único, frase curta, selo ISO 9001, redes sociais (X, Facebook, Instagram, LinkedIn) + "Todos os links" (linkme.bio/ablabrasil)
- **Coluna 2, Navegação:** Quem Somos · Setor de Locação · Benefícios · Associe-se · Notícias · Artigos · Eventos · Vídeos
- **Coluna 3, Atendimento:** Contato · Perguntas frequentes · Imprensa · Seja parceiro · Área do Associado · Uniabla ↗
- **Coluna 4, Unidades:** ABLA São Paulo e ABLA Brasília (endereço, telefone e e-mail com `tel:`/`mailto:` corretos; 0800 para fora de SP)
- **Faixa de newsletter** (nome, e-mail, consentimento LGPD explícito, "o que você recebe e com que frequência")
- **Iniciativas ABLA:** logo Uniabla
- **Linha legal:** © ABLA · CNPJ `[PENDENTE CLIENTE]` · Política de privacidade · Preferências de cookies · Acessibilidade

### 2.6 Componentes globais
- Banner de cookies LGPD (Consent Mode v2)
- **Barra de aviso** opcional e dispensável, controlada por `content/aviso.json`. Substitui o popup automático da home, com o mesmo poder de comunicação e sem bloquear a tela
- Breadcrumb em todas as páginas internas
- Bloco contextual "Ainda não é associado?" em conteúdos (substitui a barra lateral atual)

---

## 3. Tabela de/para

Legenda da coluna 301: **Sim** = redirect permanente da URL atual · **Não** = URL mantida · **n/a** = item sem URL própria (bloco, link, componente).

### 3.1 Topo
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Link "Associe-se" | /associe-se | Header: botão primário "Quero ser associado" | /associe-se | Não | Rótulo orientado à ação |
| Link "Área do Associado" | /area-do-associado | Header: botão secundário | /area-do-associado | Não | |
| Redes sociais (X, Facebook, Instagram, LinkedIn) | externos | Rodapé + /contato + /imprensa | — | n/a | Saem do header para priorizar os CTAs |
| Logo ABLA (header) + selo ISO 9001 | — | Header: logo único · Selo ISO no rodapé e em /grandes-principios | — | n/a | Logo unificado `[PENDENTE CLIENTE]` SVG oficial |

### 3.2 Menu principal
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Quem Somos (não clicável) | javascript:void(0) | Hub Quem Somos | /quem-somos | n/a | Página nova; corrige o diagnóstico 5 |
| Histórias | /historias | Quem Somos › Nossa história | /historias | Não | Linha do tempo (1950→1977→hoje) |
| Modernização | /modernizacao | Quem Somos › Como atuamos | /modernizacao | Não | Rótulo novo descreve melhor os 8 blocos; URL mantida |
| Grandes Princípios | /grandes-principios | Quem Somos › Propósito, valores e qualidade | /grandes-principios | Não | Inclui Política da Qualidade + ISO 9001 |
| Onde Estamos | /onde-estamos | Quem Somos › Onde estamos | /onde-estamos | Não | + unidade BH; mapa; link para /contato |
| Diretoria | /diretoria | Quem Somos › Diretoria | /diretoria | Não | Dados em `content/diretoria.json` |
| Perguntas Frequentes | /perguntas-frequentes | **Contato** › Perguntas frequentes | /perguntas-frequentes | Não | Muda de menu (justificativa na seção 2.2) |
| Código de Conduta | /codigo-de-conduta | Quem Somos › Código de conduta | /codigo-de-conduta | Não | Hoje vazia. `[PENDENTE CLIENTE]` texto/PDF |
| Setor de Locação | /setor-de-locacao | Menu principal | /setor-de-locacao | Não | |
| Notícias | /noticias | **Menu principal** (antes só no rodapé) | /noticias | Não | |
| Destaques | /destaques | Notícias | /noticias | **Sim** | Conteúdo idêntico a /noticias (duplicado) |
| Benefícios | /beneficios | Menu principal | /beneficios | Não | Âncoras preservadas |
| Uniabla | uniabla.com.br | Menu principal (externo ↗) | uniabla.com.br | n/a | |
| Contato | /contato | Menu principal + central por assunto | /contato | Não | |

### 3.3 Home
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Home | / e /home | Home | / | **Sim** (/home → /) | Elimina conteúdo duplicado |
| Carrossel 1: "Sua locadora conectada – cadastre-se e receba informações" (→ /contato) | / | Bloco Newsletter da home + rodapé | / | n/a | Era captação de lead; vira formulário de verdade |
| Carrossel 2: "Seja Parceiro – +900 locadoras" (→ /contato) | / | Faixa "Seja parceiro" na home + página nova | /seja-parceiro | n/a | "+900" `[PENDENTE CLIENTE]` confirmar |
| Carrossel 3: "Condições especiais para associados" (→ /associe-se) | / | Hero + 3 pilares da home | / → /associe-se | n/a | |
| Carrossel 4: "Serviços: Biometria facial, Checklist, Serasa" (→ WhatsApp 11 99201-1110) | / | Benefícios › Ferramentas e serviços + /contato (canal rotulado) | /beneficios#ferramentas | n/a | Conteúdo antes só em imagem |
| Banner Uniabla + WhatsApp (11) 93429-7652 | / | Faixa Uniabla na home + /contato (canal Uniabla) | / · /contato | n/a | Finalidade `[PENDENTE CLIENTE]` |
| Banner PriceFleet / Preço Justo | abla.pricefleet.com.br | Home › Acesso rápido + Benefícios › Ferramentas + Área do Associado | /beneficios#ferramentas | n/a | Link externo mantido (https) |
| Banner GM Envolve (Chevrolet Sonic / Expo ABLA) | chevrolet.com.br/gm-envolve | Home › Ofertas e parceiros + Benefícios › Montadoras | /beneficios#descontos | n/a | Card de texto + logo; oferta com validade |
| Banner C-Move Minas Gerais (Sympla) | sympla.com.br/… | Eventos (card com inscrição no Sympla) | /eventos | n/a | Integração Sympla mantida |
| Banner BYD Vendas Diretas (→ WhatsApp 99201-1110) | / | Home › Ofertas e parceiros + Benefícios › Montadoras | /beneficios#descontos | n/a | |
| Banner WhatsApp (11) 99201-1110 + "WhatsPaula" | rebrand.ly/WhatsPaula | /contato › Serviços para locadoras | /contato | n/a | Encurtador trocado por wa.me direto |
| Banner Banco Stellantis (frotistas; estande B12 Expo 2026) | bancostellantis.com.br/… | Home › Ofertas + Benefícios › Bancos | /beneficios#bancos | n/a | Link externo mantido |
| Banner Serasa / WhatsApp (11) 91608-1013 | / | Benefícios › Ferramentas (Serasa) + /contato | /beneficios#ferramentas | n/a | |
| Banner Uniabla (logo) | uniabla.com.br | Home › faixa Uniabla + rodapé | — | n/a | |
| Banner Área do Associado (arte "Preço Justo 2.0") | /area-do-associado | Home › Acesso rápido do associado | /area-do-associado | n/a | |
| Notícias: 4 destaques + "Ver mais notícias" | / → /destaques | Home › Notícias e artigos | / → /noticias | n/a | "Ver mais" passa a apontar para /noticias |
| Artigos: 3 com autor + "Ver mais artigos" | / → /artigos | Home › Notícias e artigos | / → /artigos | n/a | |
| Seção Eventos (vídeo "EXPO ABLA 2025") | / | Home › Eventos + /videos + /eventos | / · /videos | n/a | |
| Seção Fala, Associado! (8 vídeos de associados) | / | Home › depoimentos + /associe-se + /videos | /videos | n/a | Resolve parte da pendência de depoimentos |
| Seção Institucional (vídeo "Institucional ABLA") | / | /quem-somos + /videos | /quem-somos | n/a | |
| Popup automático da home | / (#modalPopupHome) | Barra de aviso global (dispensável) | — | n/a | Mesma função, sem bloquear a tela (acessibilidade) |

### 3.4 Benefícios
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Parceria com corretoras de seguros | /beneficios#seguros | Benefícios › Seguros | /beneficios#seguros | Não | Âncora mantida |
| Acordo com montadoras (~13% da produção) | /beneficios#descontos | Benefícios › Montadoras | /beneficios#descontos | Não | Âncora mantida; número vira destaque |
| Parceria com bancos | /beneficios#bancos | Benefícios › Bancos e financiamento | /beneficios#bancos | Não | |
| Serviços – Assessoria direta (11 itens) | /beneficios#servicos | Benefícios › Assessoria | /beneficios#servicos | Não | Agrupar: jurídico/fiscal, operacional, prevenção a fraudes, atendimento |
| Negócios (11 itens) | /beneficios#negocios | Benefícios › Negócios | /beneficios#negocios | Não | |
| Biometria facial, Checklist, Serasa, PriceFleet | (só em banners) | Benefícios › Ferramentas e serviços | /beneficios#ferramentas | n/a | **Âncora nova** |
| "Veja também" (notícias relacionadas) | /beneficios | Bloco "Notícias relacionadas" | /beneficios | Não | |

### 3.5 Setor de Locação
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Definição da atividade | /setor-de-locacao | Setor › introdução | /setor-de-locacao | Não | Também resumida em /como-abrir-uma-locadora |
| Cultura da locação (20–25% vs 55–70%) | /setor-de-locacao | Setor › comparação visual | /setor-de-locacao | Não | Dado vira gráfico/destaque |
| Frota 1.717.848 (54% GTF / 46% RAC) | /setor-de-locacao | Setor › números + Home | /setor-de-locacao | Não | Exibir fonte e data (jan/2026) |
| Locadoras 37.047 (detalhamento) | /setor-de-locacao | Setor › números + Home | /setor-de-locacao | Não | |
| Como abrir uma locadora (SEBRAE) | /setor-de-locacao | Página dedicada + resumo no Setor | /como-abrir-uma-locadora | n/a | Página nova para o público 5 (SEO) |
| Cursos SEST/SENAT | uniabla.com.br/cursos-sest-senat | /como-abrir-uma-locadora + Setor | /como-abrir-uma-locadora | n/a | Link externo mantido |
| Anuário ABLA (citado nas FAQs e em artigos) | — (não hospedado) | Página do Anuário | /anuario | n/a | `[PENDENTE CLIENTE]` PDF + autorização |

### 3.6 Associe-se
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Perfil exigido (CNAEs) | /associe-se | Associe-se › Quem pode se associar | /associe-se#quem-pode | Não | |
| Atividade secundária (mín. 6 meses) | /associe-se | idem | /associe-se#quem-pode | Não | |
| Exclusões (compra/venda; táxi) | /associe-se | idem | /associe-se#quem-pode | Não | |
| Documentação | /associe-se | Associe-se › Documentos (checklist) | /associe-se#documentos | Não | |
| Filiação provisória | /associe-se | Associe-se › Filiação provisória | /associe-se#filiacao-provisoria | Não | Destino do CTA do público 5 |
| Taxa de adesão e contribuição (admsp@, relacionamento@) | /associe-se | Associe-se › Investimento | /associe-se#investimento | Não | E-mails com `mailto:` corrigido. Faixa de valores `[PENDENTE CLIENTE]` |
| Projeto ISA (Sindloc-ABLA) | /associe-se | Associe-se › Projeto ISA | /associe-se#projeto-isa | Não | |
| Botão "Quero ser Associado" (Associatec PJ) | app.associatec.com.br/…CadastroAssociadoPJ?idTipoAssociado=1314 | CTA com aviso "você será levado à plataforma de cadastro" | (externo, mesma URL) | n/a | Integração Associatec mantida |
| (novo) Passo a passo + FAQ de filiação + depoimentos | — | Associe-se | /associe-se#como-funciona · #duvidas | n/a | Responde ao diagnóstico 9 |

### 3.7 Rodapé
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Newsletter (nome + e-mail) | POST /Mailings/Mailing/enviar | Rodapé + home, com consentimento LGPD | — | n/a | `[PENDENTE CLIENTE]` ferramenta de e-mail que recebe a base (fase 07) |
| Redes sociais + linkme.bio | externos | Rodapé › coluna Institucional | — | n/a | |
| ABLA São Paulo (endereço, tel., e-mail, 0800) | — | Rodapé + /contato + /onde-estamos | — | n/a | `mailto:` corrigido |
| ABLA Brasília (endereço, tel., e-mail) | — | Rodapé + /contato + /onde-estamos | — | n/a | Corrige o link que apontava para adm@ |
| Menu completo repetido | — | Rodapé › colunas Navegação e Atendimento | — | n/a | |
| Logo Uniabla | uniabla.com.br | Rodapé › Iniciativas ABLA | — | n/a | |

### 3.8 Contato e Quem Somos (itens levantados na Fase 01)
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Formulário de contato (Nome, E-mail, Telefone, Empresa, Mensagem) | /contato (POST /FaleConosco/Contato/enviar) | Formulário com os mesmos campos + **Assunto** (select que direciona a caixa) + labels + consentimento LGPD | /contato | Não | Campos preservados; envio no novo backend (fase 07) |
| Imprensa ABLA (Olivo Pucci) | /contato | /imprensa + resumo em /contato | /imprensa | n/a | |
| Imprensa EMFOCO (Aurea Figueira) | /contato | /imprensa + resumo em /contato | /imprensa | n/a | |
| WhatsApp (11) 93429-7652 em /contato | /contato | Central de contato, com rótulo de finalidade | /contato | n/a | `[PENDENTE CLIENTE]` finalidade |
| Horário de atendimento | — (não publicado) | Central de contato | /contato | n/a | `[PENDENTE CLIENTE]` |
| Unidade Belo Horizonte (tecnologia) | /onde-estamos | Onde estamos (3 unidades) | /onde-estamos | Não | `[PENDENTE CLIENTE]` contato da unidade |
| Diretoria: 4 colegiados + 20 regionais | /diretoria | Diretoria com filtro por região/UF | /diretoria | Não | Fotos `[PENDENTE CLIENTE]` (hoje não há) |
| Conteúdo de Histórias, Modernização e Grandes Princípios | (URLs mantidas) | Páginas homônimas reestruturadas | (mantidas) | Não | Texto integral preservado; só reorganizado |

### 3.9 Técnico
| Item atual | URL atual | Destino novo | URL nova | 301 | Observação |
|---|---|---|---|---|---|
| Google Tag Manager GTM-NXPG59J | global | Layout raiz (com Consent Mode) | — | n/a | |
| GA4 G-4V2ZLN2W6S (gtag direto) | global | Disparado **via GTM** | — | n/a | Remove a contagem dupla |
| Google reCAPTCHA (contato) | /contato | Proteção antispam nos formulários | — | n/a | Avaliar reCAPTCHA v3/Turnstile na fase 07 (sem desafio visual) |
| Busca | /Busca/Resultado/buscar?valorBusca=X | Busca global | /busca?q=X | **Sim** | Hoje quebrada e só em notícias |
| Paginação de notícias | /Noticias/Noticia?nroPagina=N | Lista de notícias | /noticias?pagina=N | **Sim** | |
| Detalhe de notícia | /noticia/{slug} | Notícia (NewsArticle schema) | /noticia/{slug} | Não | ~260 URLs preservadas |
| Paginação de artigos | /Artigos/Artigo?nroPagina=N | Lista de artigos | /artigos?pagina=N | **Sim** | |
| Detalhe de artigo | /artigo/{slug} | Artigo (autor estruturado) | /artigo/{slug} | Não | ~75 URLs preservadas |
| Listagem de eventos | /eventos | Notícias › Eventos | /eventos | Não | Hoje sem link no menu |
| Detalhe de evento | /evento/{id} | Detalhe de evento (Event schema) | /eventos/{slug} | **Sim** | id → slug em `redirects.json`. Eventos sem correspondência → /eventos. Corrige o redirecionamento para "abravet" |
| Paginação do FAQ | /Associacao/PerguntasFrequentes?nroPagina=N | Central de dúvidas | /perguntas-frequentes | **Sim** | Sem paginação: categorias + accordion |
| 50 perguntas individuais | /pergunta-frequente/{236…285} | Pergunta individual | /perguntas-frequentes/{slug} | **Sim** | Mapa no Anexo A |
| Login da Área do Associado | /MinhaConta/Login | Área do Associado | /area-do-associado | **Sim** | Login continua no Associatec. `[PENDENTE TÉCNICO]` endpoint/SSO (fase 07) |
| Recuperar senha | /MinhaConta/RecuperacaoSenha/modal-recuperar-senha | Link "Esqueci minha senha" do Associatec | /area-do-associado | **Sim** | |
| Barra lateral das páginas internas | global | Blocos contextuais (CTA associação, acesso rápido) | — | n/a | Mesmo conteúdo, no contexto certo |
| Favicon (abla-busca-google.png) | /img/default/… | Conjunto de favicons a partir do logo vetorial | /favicon.ico etc. | n/a | |
| Duas versões de logo | /img/default/logo-*.png | Logo único | — | n/a | |
| Host sem www | abla.com.br/* | www.abla.com.br/* | — | **Sim** | Canonicalização |
| robots.txt / sitemap.xml | 404 | Gerados | /robots.txt · /sitemap.xml | n/a | Novos |
| Todas as URLs atuais preservadas ou com 301 | — | Esta tabela + `content/redirects.json` | — | — | Validação na fase 08 com crawl do site antigo |

### 3.10 Páginas novas (sem origem direta no site atual)
| Página | URL | Motivo |
|---|---|---|
| Hub Quem Somos | /quem-somos | Item de menu clicável; vídeo institucional |
| Como abrir uma locadora | /como-abrir-uma-locadora | Público 5; conteúdo hoje diluído no Setor e nas FAQs |
| Anuário ABLA | /anuario | Público 3; principal fonte de dados do setor |
| Imprensa | /imprensa | Público 3; contatos de imprensa hoje só em /contato |
| Seja parceiro | /seja-parceiro | Público 4; hoje só um banner → /contato |
| Vídeos | /videos | Reúne os 10 vídeos da home |
| Busca | /busca | Busca global funcional |
| Política de privacidade e cookies | /politica-de-privacidade | LGPD |
| Acessibilidade | /acessibilidade | Compromisso WCAG 2.2 AA e canal de feedback |

---

## Anexo A: Perguntas frequentes (50 itens → 7 categorias)

Os slugs finais serão gerados a partir do título curto na fase em que o FAQ for implementado. O mapa `/pergunta-frequente/{id}` → `/perguntas-frequentes/{slug}` vai para `content/redirects.json`.

| Categoria | IDs | Qtde |
|---|---|---|
| **Multas e infrações de trânsito** | 236 (SNE), 237 (prazo de repasse), 238 (multa após 30 dias), 239 (defesa no órgão), 240 (pontuação para o sócio), 241 (procedimento), 252 (veículo furtado/roubado), 253 (placa clonada), 254 (estrangeiros e multas), 257 (frotas para órgãos públicos), 258 (multa NIC), 261 (cláusula contratual de multas) | 12 |
| **Condutor e documentos** | 255 (CNH estrangeira), 256 (alfabeto diferente), 259 (comprovante do IPVA), 276 (idade mínima), 277 (motorista adicional), 279 (porte do documento original), 283 (porte do contrato) | 7 |
| **Contratos, garantias e operação** | 260 (RENAPTV), 262 (veículos blindados), 268 (modelo de contrato), 269 (arquivo de contratos), 270 (tamanho da fonte), 273 (lucro cessante), 278 (cartão de crédito/caução), 280 (não devolução), 281 (caução com cartão negativado), 282 (van apreendida), 284 (travessia de fronteira) | 11 |
| **Tributos e IPVA** | 245 (benefícios fiscais), 246 (desconto de IPVA), 263 (tributos na venda), 264 (ISS e NFS-e), 265 (nota fiscal e ISS), 274 (PIS/COFINS) | 6 |
| **Compra, financiamento e venda de veículos** | 244 (crédito com bancos), 249 (montadoras parceiras), 250 (desconto em 0 km), 266 (compradores de usados), 267 (prazo para venda) | 5 |
| **Associação, benefícios e cursos** | 242 (cursos para gestores), 243 (cursos só para associados?), 247 (corretoras parceiras), 251 (vantagens de se associar) | 4 |
| **Dados do setor e abertura de locadora** | 271 (abrangência do Anuário), 272 (número de locadoras), 275 (legislação para abrir) | 3 |
| **Tratamento especial** | **248**: página vazia → 301 para /perguntas-frequentes · **285**: duplicata da 277 → 301 para o slug da 277 | 2 |
| **Total** | | **50** |

Observações de conteúdo para a fase de implementação:
- As respostas das FAQs 244, 247, 249 e 250 remetem à "área restrita do associado". Elas viram ganchos de conversão ("Associados têm acesso à tabela completa → Quero ser associado").
- Várias respostas citam artigos do CTB e resoluções do Contran. `[PENDENTE CLIENTE]` revisão jurídica de atualidade (ex.: RENAPTV, FAQ #260) antes de republicar com data de revisão visível.
