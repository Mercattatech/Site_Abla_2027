// Testa TODAS as URLs do site atual contra o novo site: devem responder 200 (URL preservada)
// ou 301 para o destino esperado da tabela de/para (docs/sitemap.md).
// Uso: node qa/redirects.mjs [baseUrl]
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const ler = (d) => fs.readdirSync(d).map((f) => JSON.parse(fs.readFileSync(path.join(d, f), "utf8")));
const faq = JSON.parse(fs.readFileSync("content/faq.json", "utf8")).itens;
const slugFaq = Object.fromEntries(faq.map((p) => [p.id, p.slug]));
slugFaq[285] = slugFaq[277];

// [URL antiga, status esperado, destino esperado (para 301)]
const casos = [
  ...["/", "/historias", "/modernizacao", "/grandes-principios", "/onde-estamos", "/diretoria", "/perguntas-frequentes", "/codigo-de-conduta", "/setor-de-locacao", "/noticias", "/beneficios", "/contato", "/associe-se", "/area-do-associado", "/artigos", "/eventos"].map((u) => [u, 200]),
  ["/home", 301, "/"],
  ["/destaques", 301, "/noticias"],
  ["/Noticias/Noticia?nroPagina=2", 301, "/noticias?pagina=2"],
  ["/Noticias/Noticia?nroPagina=52", 301, "/noticias?pagina=52"],
  ["/Artigos/Artigo?nroPagina=15", 301, "/artigos?pagina=15"],
  ["/Associacao/PerguntasFrequentes?nroPagina=3", 301, "/perguntas-frequentes"],
  ["/Busca/Resultado/buscar?valorBusca=ipva", 301, "/busca?q=ipva"],
  ["/MinhaConta/Login?ReturnUrl=%2Farea-do-associado", 301, "/area-do-associado"],
  ["/MinhaConta/RecuperacaoSenha/modal-recuperar-senha", 301, "/area-do-associado#esqueci-senha"],
  ["/FaleConosco/Contato/enviar", 301, "/contato"],
  ["/uniabla", 301, "https://uniabla.com.br/"],
  ["/evento/5684", 301, "/eventos/curso-precificacao-para-locadoras-maceio-2026"],
  ["/evento/5847", 301, "/eventos/talks-da-reforma-tributaria-ce-2026"],
  ["/evento/1234", 301, "/eventos"],
  ...Array.from({ length: 50 }, (_, i) => 236 + i).map((id) => [`/pergunta-frequente/${id}`, 301, `/perguntas-frequentes/${slugFaq[id]}`]),
  ...ler("content/noticias").map((n) => [`/noticia/${encodeURI(n.slug)}`, 200]),
  ...ler("content/artigos").map((a) => [`/artigo/${encodeURI(a.slug)}`, 200]),
];

let falhas = 0, i = 0;
const res = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (i < casos.length) {
    const [u, status, destino] = casos[i++];
    const r = await fetch(base + u, { redirect: "manual" });
    const loc = r.headers.get("location");
    const destinoObtido = loc ? loc.replace(base, "") : null;
    const ok = r.status === status && (status !== 301 || destinoObtido === destino || decodeURI(destinoObtido ?? "") === destino);
    if (!ok) falhas++;
    res.push({ u, esperado: `${status}${destino ? " → " + destino : ""}`, obtido: `${r.status}${loc ? " → " + destinoObtido : ""}`, ok });
  }
}));
const por = (f) => res.filter(f).length;
console.log(`${res.length} URLs antigas testadas: ${por((r) => r.ok)} ok, ${falhas} falhas`);
console.log(`  preservadas (200): ${por((r) => r.ok && r.esperado === "200")} · redirecionadas (301): ${por((r) => r.ok && r.esperado.startsWith("301"))}`);
res.filter((r) => !r.ok).slice(0, 30).forEach((r) => console.log(`  ✗ ${r.u}: esperado ${r.esperado}, obtido ${r.obtido}`));
fs.mkdirSync("qa-output", { recursive: true });
fs.writeFileSync("qa-output/redirects.json", JSON.stringify(res, null, 2));
process.exitCode = falhas ? 1 : 0;
