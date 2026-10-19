// LGPD + GTM: nenhuma requisição ao Google antes do consentimento; GTM carrega após "Aceitar";
// "Recusar" mantém tudo bloqueado; eventos de conversão entram no dataLayer; banner acessível (axe).
import fs from "node:fs";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";
const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.argv[2] ?? "http://localhost:3100";
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
let falhas = 0; const ok = (c, m) => { console.log(`${c ? "✓" : "✗"} ${m}`); if (!c) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function visita(acao) {
  const ctx = await b.createBrowserContext();
  const p = await ctx.newPage(); await p.setViewport({ width: 1280, height: 900 });
  const google = [];
  p.on("request", (r) => { if (/googletagmanager|google-analytics|analytics\.google/.test(r.url())) google.push(r.url()); });
  await p.goto(base + "/", { waitUntil: "load" }); await espera(1500);
  const banner = await p.evaluate(() => { const el = document.querySelector("[data-banner-cookies]"); return !!el && getComputedStyle(el).display !== "none"; });
  const antes = google.length;
  await acao?.(p); await espera(2500);
  const r = { p, ctx, banner, antes, depois: google.length, urls: google };
  return r;
}

// 1) Primeira visita: banner visível, zero requisições ao Google; axe no banner
{
  const v = await visita();
  ok(v.banner, "primeira visita: banner de cookies visível");
  ok(v.antes === 0 && v.depois === 0, `primeira visita sem escolha: ${v.depois} requisições ao Google (esperado 0)`);
  await v.p.addScriptTag({ content: AXE });
  const ax = await v.p.evaluate(async () => (await axe.run("[data-banner-cookies]", { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } })).violations.map((x) => x.id));
  ok(ax.length === 0, `banner de cookies sem violações axe (${ax.join(",") || "nenhuma"})`);
  await v.ctx.close();
}
// 2) Recusar opcionais: continua sem Google
{
  const v = await visita(async (p) => { const [bt] = await p.$$("xpath/.//button[contains(., 'Recusar opcionais')]"); await bt.click(); });
  ok(v.depois === 0, `após "Recusar opcionais": ${v.depois} requisições ao Google (esperado 0)`);
  await v.p.reload({ waitUntil: "load" }); await espera(800);
  ok(!(await v.p.evaluate(() => { const el = document.querySelector("[data-banner-cookies]"); return !!el && getComputedStyle(el).display !== "none"; })), "escolha lembrada: banner não reaparece ao recarregar");
  await v.ctx.close();
}
// 3) Aceitar todos: GTM-NXPG59J carregado; consent update no dataLayer; eventos de conversão
{
  const v = await visita(async (p) => { const [bt] = await p.$$("xpath/.//button[contains(., 'Aceitar todos')]"); await bt.click(); });
  ok(v.urls.some((u) => u.includes("gtm.js?id=GTM-NXPG59J")), `após "Aceitar todos": GTM-NXPG59J carregado (${v.urls.filter((u) => u.includes("gtm.js")).length} requisição)`);
  const dl = await v.p.evaluate(() => (window.dataLayer || []).map((e) => (e && e.event) || (e && e[0] === "consent" ? `consent:${e[1]}` : null)).filter(Boolean));
  ok(dl.includes("consent:default") && dl.includes("consent:update"), `Consent Mode v2: default + update no dataLayer`);
  ok(dl.includes("cookie_consent"), "evento cookie_consent registrado");
  await v.p.evaluate(() => document.querySelector('a[href="/associe-se"][data-track], a[href="/associe-se"]').click()); await espera(1200);
  const dl2 = await v.p.evaluate(() => (window.dataLayer || []).map((e) => e && e.event).filter(Boolean));
  ok(dl2.includes("associe_cta_click"), "clique em 'Quero ser associado' gera associe_cta_click");
  await v.p.goto(base + "/associe-se", { waitUntil: "load" }); await espera(800);
  await v.p.evaluate(() => { const a = document.querySelector('a[data-track="associe_outbound"]'); a.removeAttribute("target"); a.addEventListener("click", (e) => e.preventDefault(), { once: true }); a.click(); });
  ok((await v.p.evaluate(() => (window.dataLayer || []).some((e) => e && e.event === "associe_outbound"))), "botão de cadastro gera associe_outbound");
  await v.ctx.close();
}
await b.close();
console.log(falhas ? `\n${falhas} falha(s).` : "\nLGPD e GTM: tudo certo.");
process.exitCode = falhas ? 1 : 0;
