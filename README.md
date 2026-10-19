# Site ABLA 2027

Redesign do site da ABLA – Associação Brasileira das Locadoras de Automóveis.
Planejamento e decisões em [`docs/`](docs/) (comece por [`docs/progresso.md`](docs/progresso.md)).

## Stack
- Next.js 16 (App Router) + TypeScript + React 19
- Tailwind CSS 4: tokens do design system em [`app/globals.css`](app/globals.css) (`@theme`)
- Conteúdo em JSON em [`content/`](content/), separado do layout
- Componentes próprios em [`components/`](components/); sem bibliotecas de UI

## Rodar localmente
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```
Página interna com tokens e componentes: `/design-system`.

## Variáveis de ambiente (produção)
| Variável | Para quê |
|---|---|
| `FORMS_WEBHOOK_URL` | Recebe os envios do formulário de contato e de parceria (JSON com e-mail de destino por assunto). |
| `NEWSLETTER_WEBHOOK_URL` | Recebe as inscrições da newsletter (ferramenta de e-mail marketing). |

Sem essas variáveis, em produção os formulários respondem com erro e indicam um canal alternativo. O site nunca simula um envio.

## Qualidade (com o servidor rodando em :3100)
```bash
npx next start -p 3100
node qa/auditar.mjs   # axe WCAG 2.2 AA, H1, meta, overflow e screenshots em 360/768/1280/1440
node qa/teclado.mjs   # skip link, foco visível, mega-menu e menu mobile
```
No Git Bash do Windows, prefixe com `MSYS_NO_PATHCONV=1` ao passar `--rotas=/...`.

## Onde editar conteúdo
| O quê | Arquivo |
|---|---|
| Dados da ABLA, unidades, redes, links de integração | `content/site.json` |
| Menu principal e rodapé | `content/navegacao.json` |
| Central de contato (assuntos, canais, destinos) | `content/contato.json` |
| Notícias / artigos | `content/noticias/*.json`, `content/artigos/*.json` |
| Eventos | `content/eventos.json` |
| Vídeos e depoimentos | `content/videos.json` |
| Ofertas de parceiros e serviços | `content/parceiros.json` |
| Redirects 301 | `content/redirects.json` |
| Aviso global (substitui o popup) | `content/aviso.json` |
