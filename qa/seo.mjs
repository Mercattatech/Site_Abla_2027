// Verifica SEO em TODAS as páginas geradas no build (.next/server/app/**/*.html):
// 1 H1, title e description presentes e únicos, canonical, lang, viewport sem bloqueio de zoom, JSON-LD válido.
import fs from "node:fs";
import path from "node:path";

const RAIZ = ".next/server/app";
const arquivos = [];
(function varre(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) varre(p);
    else if (f.endsWith(".html") && !/_not-found|_global-error|design-system|busca\.html/.test(p)) arquivos.push(p);
  }
})(RAIZ);

const ent = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const titulos = new Map(), descricoes = new Map();
const problemas = [];
const tiposLd = {};

for (const a of arquivos) {
  const h = fs.readFileSync(a, "utf8");
  const rota = "/" + path.relative(RAIZ, a).replace(/\\/g, "/").replace(/\.html$/, "").replace(/^index$/, "");
  const titulo = ent((h.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "");
  const desc = ent((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? "");
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  const canonical = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!titulo) problemas.push(`${rota}: sem <title>`);
  if (!desc) problemas.push(`${rota}: sem meta description`);
  else if (desc.length < 50 || desc.length > 170) problemas.push(`${rota}: description com ${desc.length} caracteres`);
  if (h1 !== 1) problemas.push(`${rota}: ${h1} H1`);
  if (!canonical) problemas.push(`${rota}: sem canonical`);
  if (!/<html lang="pt-BR"/.test(h)) problemas.push(`${rota}: lang ausente`);
  if (/maximum-scale|user-scalable=no/.test(h)) problemas.push(`${rota}: viewport bloqueia zoom`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); tiposLd[j["@type"]] = (tiposLd[j["@type"]] ?? 0) + 1; } catch { problemas.push(`${rota}: JSON-LD inválido`); }
  }
  (titulos.get(titulo) ?? titulos.set(titulo, []).get(titulo)).push(rota);
  (descricoes.get(desc) ?? descricoes.set(desc, []).get(desc)).push(rota);
}

const dupT = [...titulos].filter(([, r]) => r.length > 1);
const dupD = [...descricoes].filter(([, r]) => r.length > 1);
console.log(`${arquivos.length} páginas analisadas`);
console.log(`JSON-LD: ${Object.entries(tiposLd).map(([t, n]) => `${t} ×${n}`).join(", ")}`);
console.log(`Titles duplicados: ${dupT.length}`); dupT.slice(0, 10).forEach(([t, r]) => console.log(`  "${t}" → ${r.join(", ")}`));
console.log(`Descriptions duplicadas: ${dupD.length}`); dupD.slice(0, 10).forEach(([t, r]) => console.log(`  "${t.slice(0, 60)}…" → ${r.join(", ")}`));
console.log(`Outros problemas: ${problemas.length}`); problemas.slice(0, 30).forEach((p) => console.log("  " + p));
process.exitCode = dupT.length || dupD.length || problemas.length ? 1 : 0;
