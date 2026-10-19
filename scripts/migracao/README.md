# Migração do acervo (notícias e artigos)

Traz do site atual (www.abla.com.br) todas as notícias e artigos que ainda não existem em `content/`.
Não sobrescreve arquivos existentes. Converte o HTML do editor (Froala/Word) em blocos de texto
com links `[texto](url)`, reduz imagens para no máximo 1600 px e detecta o autor dos artigos pela assinatura.

```bash
node scripts/migracao/migrar-acervo.js scripts/migracao/html-para-blocos.js "$(pwd)" .cache-migracao
```

Notícias novas recebem `tema` por palavra-chave (`temaAutomatico: true`) e imagens com `altRevisar: true`:
revise os dois campos antes de publicar.
