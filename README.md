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

## Variáveis de ambiente
Veja o modelo em [`.env.example`](.env.example).

| Variável | Escopo no Coolify | Para quê |
|---|---|---|
| `FORMS_WEBHOOK_URL` | Runtime | Recebe os envios do formulário de contato e de parceria (JSON com e-mail de destino por assunto). |
| `NEWSLETTER_WEBHOOK_URL` | Runtime | Recebe as inscrições da newsletter (ferramenta de e-mail marketing). |
| `SITE_LANCADO` | Buildtime + Runtime | Defina `1` no lançamento oficial para liberar indexação (`robots.txt` / sem `X-Robots-Tag`) e ativar o GTM. |
| `HOMOLOGACAO` | Buildtime + Runtime (opcional) | Defina `1` para forçar modo homologação fora de Coolify/Vercel. |

Sem `FORMS_WEBHOOK_URL` e `NEWSLETTER_WEBHOOK_URL`, em produção os formulários respondem com erro e indicam um canal alternativo. O site nunca simula um envio.

## Deploy no Coolify
1. Crie uma aplicação a partir do repositório Git e selecione:
   - **Build Pack:** `Dockerfile`
   - **Port Exposes:** `3000`
   - **Healthcheck:** `/api/health` (já configurado também no `HEALTHCHECK` do `Dockerfile`)
2. **Homologação automática:** enquanto `SITE_LANCADO` não for `1`, deploys no Coolify (onde `COOLIFY_URL` / `COOLIFY_RESOURCE_UUID` estão presentes) ficam automaticamente em modo homologação (`Disallow: /` no `robots.txt`, `X-Robots-Tag: noindex, nofollow` e GTM desligado).
3. **Variáveis de ambiente:** configure `FORMS_WEBHOOK_URL` e `NEWSLETTER_WEBHOOK_URL` como variáveis **Runtime** (sem marcar Buildtime).
4. **Virada para produção:**
   - Configure os domínios `https://www.abla.com.br,https://abla.com.br` (o redirect sem `www` → `www` é feito pelo app).
   - Adicione `SITE_LANCADO=1` marcando **Available at Buildtime** (e Runtime) e faça **redeploy**.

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
