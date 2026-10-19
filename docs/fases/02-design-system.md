# Fase 02 — Design system e setup do projeto

## Objetivo
Criar a base visual e técnica que todas as páginas vão reaproveitar.

## Entradas
- `CLAUDE.md`, `docs/estrategia.md`, `docs/sitemap.md`
- Marca atual da ABLA (cor e logo do site atual até o cliente enviar os oficiais)

## Tarefas
1. **Setup**: projeto Next.js + TypeScript + Tailwind conforme `CLAUDE.md`. Configure GTM (GTM-NXPG59J), viewport correto (zoom liberado), fontes e metadados padrão.
2. **Tokens** (em `tailwind.config` + CSS variables): paleta derivada da cor da marca (primária, secundária, neutros, feedback), tipografia (escala, pesos, line-height), espaçamentos, grid, raios, sombras, breakpoints. Contraste AA validado.
3. **Componentes base** em `components/`:
   - Header com navegação + mega-menu acessível (teclado e mobile)
   - Botões (primário, secundário, link; estados hover/focus/disabled)
   - Cards: notícia, artigo (com autor), benefício, evento, parceiro
   - Contador de dados (números do setor)
   - Seção com título/subtítulo/CTA
   - Depoimento
   - FAQ (accordion acessível)
   - Formulário (input, select, checkbox de consentimento LGPD, mensagens de erro)
   - Breadcrumb
   - Banner de cookies (LGPD)
   - Botão flutuante de contato com rótulo
   - Rodapé completo (com newsletter, duas sedes, redes, menu)
4. **Página `/design-system`** (interna) mostrando todos os tokens e componentes com seus estados.

## Critério de pronto
- [ ] Projeto rodando localmente sem erros
- [ ] Todos os componentes acima na página `/design-system`
- [ ] Header e rodapé contêm 100% dos itens de topo/menu/rodapé do inventário
- [ ] Navegação 100% por teclado com foco visível
- [ ] Contraste AA verificado nos pares de cor usados
- [ ] `docs/progresso.md` atualizado

**Pare aqui e aguarde aprovação.** O design system errado contamina todas as fases seguintes.
