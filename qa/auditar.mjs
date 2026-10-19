// Auditoria automática: axe-core (WCAG 2.2 AA), SEO básico, overflow horizontal e screenshots.
// Uso: node qa/auditar.mjs [baseUrl] [--rotas=/,/beneficios] [--larguras=360,1280] [--sem-fotos]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const args = process.argv.slice(2);
const base = args.find((a) => a.startsWith("http")) ?? "http://localhost:3100";
const opt = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const rotas = (opt("rotas") ?? JSON.parse(fs.readFileSync(new URL("./rotas.json", import.meta.url), "utf8")).join(",")).split(",");
const larguras = (opt("larguras") ?? "360,768,1280,1440").split(",").map(Number);
const fotos = !args.includes("--sem-fotos");
const SAIDA = path.resolve("qa-output");
fs.mkdirSync(path.join(SAIDA, "telas"), { recursive: true });

const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });
const resultado = [];

for (const rota of rotas) {
  for (const w of larguras) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: 900 });
    // Simula visitante que já escolheu cookies (para não cobrir a tela); o banner é auditado à parte.
    await page.evaluateOnNewDocument(() => localStorage.setItem("abla-consentimento", JSON.stringify({ v: 1, analiticos: false, marketing: false, em: "2026-01-01" })));
    let resp = null;
    try {
      resp = await page.goto(base + rota, { waitUntil: "load", timeout: 45000 });
      await new Promise((r) => setTimeout(r, 1200));
    } catch (e) {
      console.warn(`  (aviso) ${rota}@${w}: ${e.message}`);
    }
    const status = resp?.status();
    const info = await page.evaluate(() => ({
      titulo: document.title,
      descricao: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      largos: [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(el).position !== "fixed")
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
      imgsSemAlt: [...document.querySelectorAll("img:not([alt])")].map((i) => i.src),
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try { const j = JSON.parse(s.textContent); return j["@type"]; } catch { return "INVÁLIDO"; }
      }),
      viewport: document.querySelector('meta[name="viewport"]')?.getAttribute("content"),
    }));
    let violacoes = [];
    if (w === 360 || w === 1280) {
      await page.addScriptTag({ content: AXE });
      const axe = await page.evaluate(async () =>
        // eslint-disable-next-line no-undef
        axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }),
      );
      violacoes = axe.violations.map((v) => ({ id: v.id, impacto: v.impact, ajuda: v.help, nos: v.nodes.slice(0, 4).map((n) => n.target.join(" ") + " :: " + (n.failureSummary ?? "").split("\n").slice(1, 2).join("")) }));
    }
    if (fotos) {
      // rola a página para disparar o carregamento preguiçoso das imagens
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
        window.scrollTo(0, 0);
      });
      await new Promise((r) => setTimeout(r, 800));
      const nome = `${rota === "/" ? "home" : rota.replace(/^\//, "").replace(/[\/?=&#]/g, "_")}-${w}.png`;
      await page.screenshot({ path: path.join(SAIDA, "telas", nome), fullPage: true });
    }
    resultado.push({ rota, largura: w, status, ...info, violacoes });
    const prob = [
      status >= 400 && !rota.includes("nao-existe") && `HTTP ${status}`,
      info.h1.length !== 1 && `H1=${info.h1.length}`,
      !info.descricao && "sem description",
      info.overflow > 0 && `overflow ${info.overflow}px (${info.largos.join(", ")})`,
      info.imgsSemAlt.length && `${info.imgsSemAlt.length} img sem alt`,
      violacoes.length && `axe: ${violacoes.map((v) => `${v.id}(${v.impacto})`).join(", ")}`,
    ].filter(Boolean);
    console.log(`${prob.length ? "✗" : "✓"} ${rota} @${w}${prob.length ? " → " + prob.join(" | ") : ""}`);
    await page.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(SAIDA, "auditoria.json"), JSON.stringify(resultado, null, 2));
const falhas = resultado.filter((r) => r.violacoes.length || r.overflow > 0 || r.h1.length !== 1 || (r.status ?? 0) >= 400 && !r.rota.includes("nao-existe"));
console.log(`\n${resultado.length} verificações, ${falhas.length} com problema. Detalhes em qa-output/auditoria.json`);
