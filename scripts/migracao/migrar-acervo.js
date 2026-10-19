// Migra TODO o acervo de notícias e artigos do site atual para content/, sem sobrescrever o que já existe.
// Uso: node migrar-tudo.js <h2b.js> <raiz do projeto> <pasta de cache>
const fs = require("fs"), path = require("path");
const { toBlocks, clean } = require(process.argv[2]);
const OUT = process.argv[3], CACHE = process.argv[4];
const sharp = require(path.join(OUT, "node_modules", "sharp")); sharp.cache(false);
const BASE = "https://www.abla.com.br";
fs.mkdirSync(CACHE, { recursive: true });

const get = async (u) => {
  const k = path.join(CACHE, u.replace(/[^a-z0-9]+/gi, "_") + ".html");
  if (fs.existsSync(k)) return fs.readFileSync(k, "utf8");
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(BASE + u, { headers: { "user-agent": "Mozilla/5.0 (migracao-site-abla)" } });
      const x = await r.text(); fs.writeFileSync(k, x); return x;
    } catch (e) { await new Promise((r) => setTimeout(r, 1500)); }
  }
  throw new Error("falhou " + u);
};
const toISO = (d) => { const m = (d || "").match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };

const TEMAS = [
  ["Eventos", /expo abla|evento|f[oó]rum|congresso|feira|encontro|talks|semin[aá]rio|webinar|palestra|conven[cç][aã]o|assembleia|summit/i],
  ["Tributação", /tribut|imposto|ipva|\biss\b|icms|\bpis\b|cofins|fiscal|nota fiscal|\bcbs\b|\bibs\b|receita federal/i],
  ["Capacitação", /uniabla|curso|capacita|treinamento|universidade corporativa|sest|senat/i],
  ["Associação", /associad|executiv[ao] regional|diretor(ia)? regional|sindloc|conselho|abla (empossa|elege|nomeia)/i],
];
const temaDe = (titulo, corpo) => {
  for (const [t, re] of TEMAS) if (re.test(titulo)) return t;
  for (const [t, re] of TEMAS) if (re.test(corpo)) return t;
  return "Mercado";
};

async function imagem(src, destBase) {
  let buf, url;
  if (src.startsWith("data:")) { buf = Buffer.from(src.slice(src.indexOf(",") + 1), "base64"); url = "(imagem embutida no HTML)"; }
  else { url = src.startsWith("http") ? src : BASE + src; const r = await fetch(url); if (!r.ok) throw new Error("img " + r.status); buf = Buffer.from(await r.arrayBuffer()); }
  const meta = await sharp(buf).metadata();
  let out = buf, ext = (meta.format === "png" ? "png" : "jpg");
  if (Math.max(meta.width, meta.height) > 1600 || buf.length > 400_000) {
    out = await sharp(buf).resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer(); ext = "jpg";
  }
  const rel = `${destBase}.${ext}`;
  fs.writeFileSync(path.join(OUT, "public", rel), out);
  const m2 = await sharp(out).metadata();
  return { src: rel, width: m2.width, height: m2.height, origem: url };
}

async function emLotes(itens, n, fn) {
  const res = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < itens.length) { const k = i++; res[k] = await fn(itens[k], k); } }));
  return res;
}

(async () => {
  const jobs = [["noticia", "/noticias", "/Noticias/Noticia?nroPagina="], ["artigo", "/artigos", "/Artigos/Artigo?nroPagina="]];
  const resumo = {};
  for (const [kind, l1, lp] of jobs) {
    const dir = path.join(OUT, "content", kind + "s");
    const existentes = new Set(fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).slug));
    const primeira = await get(l1);
    const ultima = Math.max(1, ...[...primeira.matchAll(/nroPagina=(\d+)/g)].map((m) => +m[1]));
    const paginas = [l1, ...Array.from({ length: ultima - 1 }, (_, i) => lp + (i + 2))];
    const slugs = [];
    for (const pg of paginas) { const h = await get(pg); for (const m of h.matchAll(new RegExp(`href="/${kind}/([^"]+)"`, "g"))) if (!slugs.includes(m[1])) slugs.push(m[1]); }
    const novos = slugs.filter((s) => !existentes.has(s));
    console.log(`${kind}: ${ultima} páginas, ${slugs.length} itens no site atual, ${existentes.size} já migrados, ${novos.length} novos`);
    let comImg = 0, semData = 0, erros = [];
    await emLotes(novos, 4, async (slug) => {
      try {
        const h = await get(`/${kind}/${slug}`);
        const date = toISO((h.match(/<h4 class="text-muted my-3">\s*([^<]+)<\/h4>/) || [])[1]);
        const title = clean((h.match(/<h1 class="text-black">([\s\S]*?)<\/h1>/) || [])[1] || "");
        const bodyHtml = (h.match(/<p class="text-muted">([\s\S]*?)(?:<div class="col-4">|<\/section>)/) || [])[1] || "";
        const imgs = [...bodyHtml.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1]);
        const body = toBlocks(bodyHtml.replace(/<img[^>]*>/g, ""));
        if (!title) throw new Error("sem título");
        if (!date) semData++;
        let limpo = slug.replace(/-+$/, "").replace(/[^a-z0-9-]/gi, "-").slice(0, 120);
        // slugs distintos que geram o mesmo nome de arquivo (ex.: com e sem "--" no fim) não podem se sobrescrever
        while (fs.existsSync(path.join(dir, limpo + ".json")) && JSON.parse(fs.readFileSync(path.join(dir, limpo + ".json"), "utf8")).slug !== slug) limpo += "-2";
        const doc = { slug, title, date: date ?? "2000-01-01", ...(kind === "noticia" ? { tema: temaDe(title, body.slice(0, 3).map((b) => b.text || "").join(" ")), temaAutomatico: true } : {}), body };
        if (kind === "artigo") {
          const re = /^\*?\s*([A-ZÀ-Ú][\wÀ-ú.\s]{3,60}?) (é|foi) (.{3,220})$/;
          doc.author = { name: "ABLA", role: null };
          for (let i = body.length - 1; i >= Math.max(0, body.length - 3); i--) {
            const b = body[i];
            if (b.type === "p" && re.test(b.text)) { const m = b.text.match(re); doc.author = { name: m[1].trim(), role: m[3].replace(/\.$/, "").trim() }; doc.authorBio = b.text.replace(/^\*\s*/, ""); body.splice(i, 1); break; }
          }
        }
        if (imgs[0]) {
          try {
            const im = await imagem(imgs[0], `/conteudo/${kind}s/${limpo}`);
            doc.image = { ...im, alt: kind === "artigo" && doc.author.name !== "ABLA" ? `Foto de ${doc.author.name}` : "", altRevisar: true, ...(kind === "artigo" ? { tipo: "autor" } : {}) };
            comImg++;
          } catch (e) { erros.push(`${slug}: imagem (${e.message})`); }
        }
        fs.writeFileSync(path.join(dir, limpo + ".json"), JSON.stringify(doc, null, 2));
      } catch (e) { erros.push(`${slug}: ${e.message}`); }
    });
    resumo[kind] = { noSite: slugs.length, novos: novos.length, comImg, semData, erros };
    console.log(`  ${kind}: ${comImg} com imagem, ${semData} sem data, ${erros.length} erros`); if (erros.length) console.log("  " + erros.slice(0, 10).join("\n  "));
  }
  fs.writeFileSync(path.join(CACHE, "resumo-migracao.json"), JSON.stringify(resumo, null, 2));
})();
