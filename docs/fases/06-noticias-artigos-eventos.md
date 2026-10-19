# Fase 06 — Notícias, Artigos e Eventos

## Objetivo
Tornar o conteúdo editorial fácil de navegar, encontrar e compartilhar.

## Entradas
- `CLAUDE.md`, `docs/inventario.md`, componentes da fase 02
- Estrutura atual de /noticias, /destaques e /artigos (levantada na fase 01)

## Páginas
1. **Notícias** (listagem): destaque principal, grid, filtro por categoria/tema, busca, paginação. Unificar /noticias e /destaques (com redirect).
2. **Notícia** (detalhe): título, data, imagem, corpo legível, compartilhamento, notícias relacionadas, schema NewsArticle.
3. **Artigos** (listagem): com nome e foto do autor.
4. **Artigo** (detalhe): bio do autor, artigos relacionados.
5. **Eventos** (listagem): próximos e passados (EXPO ABLA, C-Move etc.), com data, local e link de inscrição (Sympla).
6. **Evento** (detalhe): programação, local, CTA de inscrição, schema Event.

## Regras
- Conteúdo em `content/` (MDX/JSON), separado do layout, para facilitar migração.
- URLs atuais de notícias e artigos preservadas (`/noticia/[slug]`, `/artigo/[slug]`).

## Critério de pronto
- [ ] Listagens e detalhes implementados com conteúdo de exemplo real migrado
- [ ] Busca e filtros funcionando
- [ ] Schemas NewsArticle e Event válidos
- [ ] `docs/progresso.md` atualizado

**Pare aqui e aguarde aprovação.**
