// Verifica todos os links das páginas geradas: internos (rota + âncora), mailto:, tel:, wa.me e externos.
// Uso: node qa/links.mjs [--sem-externos]
import fs from "node:fs";
import path from "node:path";

const RAIZ = ".next/server/app";
const semExternos = process.argv.includes("--sem-externos");
const paginas = new Map(); // rota -> html
(function varre(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) varre(p);
    else if (f.endsWith(".html") && !/_global-error/.test(p)) {
      const rota = "/" + path.relative(RAIZ, p).replace(/\\/g, "/").replace(/\.html$/, "").replace(/^index$/, "");
      paginas.set(decodeURIComponent(rota), fs.readFileSync(p, "utf8"));
    }
  }
})(RAIZ);

const EXTRAS = new Set(["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/busca-indice.json", "/icon.png", "/apple-icon.png"]);
const existeArquivo = (r) => fs.existsSync(path.join("public", r));
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const idsCache = new Map();

const internosQuebrados = [], ancorasQuebradas = [], emailsRuins = [], telsRuins = [];
const externos = new Map();
let total = 0;

for (const [rota, html] of paginas) {
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    total++;
    if (href.startsWith("mailto:")) { if (!/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}(\?.*)?$/i.test(href)) emailsRuins.push(`${rota}: ${href}`); continue; }
    if (href.startsWith("tel:")) { if (!/^tel:\+?\d{8,13}$/.test(href)) telsRuins.push(`${rota}: ${href}`); continue; }
    if (/^https?:\/\//.test(href)) { (externos.get(href) ?? externos.set(href, []).get(href)).push(rota); continue; }
    if (href.startsWith("#")) { const id = href.slice(1); if (id && !ids(html).has(id)) ancorasQuebradas.push(`${rota}: ${href}`); continue; }
    if (href.startsWith("/")) {
      const [semHash, hash] = href.split("#");
      const destino = decodeURIComponent(semHash.split("?")[0]).replace(/\/$/, "") || "/";
      if (paginas.has(destino) || EXTRAS.has(destino) || existeArquivo(destino) || destino.startsWith("/_next/")) {
        if (hash && paginas.has(destino)) {
          if (!idsCache.has(destino)) idsCache.set(destino, ids(paginas.get(destino)));
          if (!idsCache.get(destino).has(hash)) ancorasQuebradas.push(`${rota}: ${href}`);
        }
      } else internosQuebrados.push(`${rota}: ${href}`);
    }
  }
}

const uniq = (a) => [...new Set(a)];
console.log(`${paginas.size} páginas, ${total} links verificados`);
console.log(`Internos quebrados: ${uniq(internosQuebrados).length}`); uniq(internosQuebrados).slice(0, 20).forEach((x) => console.log("  " + x));
console.log(`Âncoras quebradas: ${uniq(ancorasQuebradas).length}`); uniq(ancorasQuebradas).slice(0, 20).forEach((x) => console.log("  " + x));
console.log(`mailto: inválidos: ${emailsRuins.length}`); uniq(emailsRuins).slice(0, 10).forEach((x) => console.log("  " + x));
console.log(`tel: inválidos: ${telsRuins.length}`); uniq(telsRuins).slice(0, 10).forEach((x) => console.log("  " + x));

let externosRuins = [];
if (!semExternos) {
  // Compartilhamento (wa.me/?text=, sharer) é gerado por página; checa só um exemplar de cada serviço.
  const lista = [...externos.keys()].filter((u) => !/wa\.me\/\?text|sharer|share-offsite|intent\/tweet/.test(u));
  const amostraShare = [...externos.keys()].filter((u) => /wa\.me\/\?text|sharer|share-offsite|intent\/tweet/.test(u));
  const servicos = new Map(amostraShare.map((u) => [new URL(u).hostname, u]));
  const alvos = [...lista, ...servicos.values()];
  console.log(`\nExternos únicos: ${externos.size} (verificando ${alvos.length})`);
  let i = 0;
  const res = [];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (i < alvos.length) {
      const u = alvos[i++];
      let st, final;
      try {
        const r = await fetch(u, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36", accept: "text/html,*/*" }, signal: AbortSignal.timeout(20000) });
        st = r.status; final = r.url;
      } catch (e) { st = "ERRO " + (e.cause?.code ?? e.name); }
      res.push({ u, st, final });
    }
  }));
  for (const r of res.sort((a, b) => String(a.st).localeCompare(String(b.st)))) {
    const ok = typeof r.st === "number" && r.st < 400;
    if (!ok) externosRuins.push(r);
    console.log(`  ${ok ? "✓" : "✗"} ${r.st} ${r.u.slice(0, 110)}${r.final && r.final !== r.u ? `  → ${r.final.slice(0, 70)}` : ""}`);
  }
  fs.mkdirSync("qa-output", { recursive: true });
  fs.writeFileSync("qa-output/externos.json", JSON.stringify(res, null, 2));
}
process.exitCode = internosQuebrados.length || ancorasQuebradas.length || emailsRuins.length || telsRuins.length ? 1 : 0;
