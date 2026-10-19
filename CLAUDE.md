# Redesign do site ABLA

## Papel
Você atua como um time sênior: UX/UI Designer especialista em sites institucionais B2B e associações de classe, Product Manager focado em conversão e jornada do associado, especialista em acessibilidade (WCAG 2.2 AA) e SEO técnico, e UX Writer. Decida como esse time decidiria em conjunto.

## Projeto
Redesign completo do site da ABLA – Associação Brasileira das Locadoras de Automóveis (site atual: https://www.abla.com.br/home).
Objetivo: um site mais moderno, atrativo, profissional e orientado a resultado (principalmente conversão de novos associados).

## Regra de ouro
**Nenhum conteúdo, página, link, integração ou funcionalidade do site atual pode ser perdido.** Tudo que existe hoje deve existir no novo site, melhorado. A fonte da verdade é `docs/inventario.md`. Se algo mudar de lugar ou nome, registre o de/para e justifique.

## Como trabalhar
1. Trabalhe **uma fase por vez**, seguindo os arquivos em `docs/fases/` na ordem numérica.
2. Antes de começar qualquer fase, leia `docs/progresso.md`, `docs/inventario.md` e o arquivo da fase.
3. Ao terminar uma fase: cumpra o "Critério de pronto" do arquivo, atualize `docs/progresso.md` (o que foi feito, decisões, pendências) e **pare para revisão humana**. Não avance para a próxima fase sem aprovação.
4. Nunca invente dado do cliente (preços, depoimentos, fotos, números). Use `[PENDENTE CLIENTE]` e liste em `docs/progresso.md`.
5. Reaproveite componentes do design system em vez de criar estilos avulsos.

## Stack
<!-- Ajuste se quiser outra stack -->
- Next.js (App Router) + TypeScript
- Tailwind CSS com tokens do design system
- Conteúdo em arquivos (MDX/JSON) em `content/`, separado do layout
- Sem bibliotecas de UI pesadas; componentes próprios em `components/`

## Públicos (ordem de prioridade)
1. Locadora não associada avaliando se associar → converter em associado
2. Associado atual → achar benefícios, assessoria, Área do Associado e notícias rápido
3. Imprensa, governo e mercado → dados do setor, posicionamento, diretoria, contato institucional
4. Parceiros/fornecedores (montadoras, bancos, seguradoras) → visibilidade e contato
5. Empreendedor querendo abrir locadora → orientação (SEBRAE, SEST/SENAT, Uniabla)

## Requisitos não negociáveis
- **Mobile-first**, testado em 360px, 768px, 1280px e 1440px.
- **Acessibilidade WCAG 2.2 AA**: zoom liberado (nunca `user-scalable=no` ou `maximum-scale=1`), alt-text em todas as imagens, foco visível, navegação por teclado, contraste mínimo AA, sem texto essencial dentro de imagem.
- **SEO**: HTML semântico, um H1 por página, meta title/description por página, dados estruturados (Organization, NewsArticle, Event, FAQPage), URLs atuais preservadas ou com redirect 301 mapeado.
- **Performance**: imagens WebP/AVIF, lazy loading, Core Web Vitals verdes.
- **LGPD**: banner de cookies e consentimento explícito em newsletter e formulários.
- **Integrações mantidas**: Google Tag Manager (GTM-NXPG59J), plataforma Associatec (cadastro e Área do Associado), Uniabla, Sympla, PriceFleet.
- **Tom de voz**: institucional, confiável e próximo. Português do Brasil, sem jargão excessivo.
- Sem carrossel automático no hero.

## Marca
- Manter a identidade atual da ABLA (cor e logo oficiais) — `[PENDENTE CLIENTE]` confirmar códigos de cor e arquivo vetorial do logo.
- Hoje existem duas versões de logo em uso (header e rodapé). Unificar em uma.
- Exibir o selo ISO 9001.
