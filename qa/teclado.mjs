// Teste de navegação por teclado: foco visível em cada parada de Tab, skip link, mega-menu e menu mobile.
// Uso: node qa/teclado.mjs [baseUrl] [--rotas=/,/beneficios] [--max=200]
import fs from "node:fs";
import puppeteer from "puppeteer-core";

const args = process.argv.slice(2);
const base = args.find((a) => a.startsWith("http")) ?? "http://localhost:3100";
const opt = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const rotas = (opt("rotas") ?? "/").split(",");
const MAX = Number(opt("max") ?? 250);
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
let falhas = 0;

async function nova(w) {
  const p = await browser.newPage();
  await p.setViewport({ width: w, height: 900 });
  await p.evaluateOnNewDocument(() => localStorage.setItem("abla-consentimento", JSON.stringify({ v: 1, analiticos: false, marketing: false, em: "2026-01-01" })));
  return p;
}

const focoAtual = (p) =>
  p.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const cs = getComputedStyle(el);
    const after = getComputedStyle(el, "::after");
    const visivel =
      (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2) ||
      (after.outlineStyle !== "none" && parseFloat(after.outlineWidth) >= 2) ||
      cs.boxShadow !== "none";
    const r = el.getBoundingClientRect();
    return {
      desc: `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40)}"`,
      visivel,
      naTela: r.width > 0 && r.height > 0,
    };
  });

for (const rota of rotas) {
  const p = await nova(1280);
  await p.goto(base + rota, { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 800));
  // 1) Skip link é o primeiro foco e leva ao <main>
  await p.keyboard.press("Tab");
  const primeiro = await focoAtual(p);
  const skipOk = primeiro?.desc.includes("Pular para o conteúdo");
  await p.keyboard.press("Enter");
  const noMain = await p.evaluate(() => location.hash === "#conteudo");
  console.log(`${skipOk && noMain ? "✓" : "✗"} ${rota}: skip link primeiro e funcional`);
  if (!(skipOk && noMain)) falhas++;

  // 2) Todas as paradas de Tab com foco visível
  await p.goto(base + rota, { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 500));
  const vistos = new Set();
  const semFoco = [];
  let paradas = 0;
  for (let i = 0; i < MAX; i++) {
    await p.keyboard.press("Tab");
    const f = await focoAtual(p);
    if (!f) break;
    if (vistos.has(f.desc + i % 1)) { /* continua */ }
    paradas++;
    if (!f.visivel && f.naTela) semFoco.push(f.desc);
    if (f.desc.includes("Pular para o conteúdo") && i > 0) break; // deu a volta
  }
  console.log(`${semFoco.length ? "✗" : "✓"} ${rota}: ${paradas} paradas de Tab${semFoco.length ? `, sem foco visível: ${[...new Set(semFoco)].join("; ")}` : ", todas com foco visível"}`);
  if (semFoco.length) falhas++;
  await p.close();
}

// 3) Mega-menu: botão abre (aria-expanded), Esc fecha e devolve o foco
{
  const p = await nova(1280);
  await p.goto(base + "/", { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 500));
  await p.focus("#btn-quem-somos");
  await p.keyboard.press("Enter");
  const aberto = await p.evaluate(() => document.querySelector("#btn-quem-somos").getAttribute("aria-expanded") === "true" && !document.querySelector("#menu-quem-somos").hidden);
  await p.keyboard.press("Tab");
  const focoNoSub = await p.evaluate(() => !!document.activeElement.closest("#menu-quem-somos"));
  await p.keyboard.press("Escape");
  const fechou = await p.evaluate(() => document.querySelector("#menu-quem-somos").hidden && document.activeElement.id === "btn-quem-somos");
  const ok = aberto && focoNoSub && fechou;
  console.log(`${ok ? "✓" : "✗"} mega-menu: abre com Enter (${aberto}), Tab entra no submenu (${focoNoSub}), Esc fecha e devolve foco (${fechou})`);
  if (!ok) falhas++;
  await p.close();
}

// 4) Menu mobile: abre como diálogo, foco preso, Esc fecha e devolve foco
{
  const p = await nova(360);
  await p.goto(base + "/", { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 500));
  await p.focus('button[aria-controls="menu-mobile"]');
  await p.keyboard.press("Enter");
  await new Promise((r) => setTimeout(r, 200));
  const dialogo = await p.evaluate(() => !!document.querySelector('#menu-mobile[role="dialog"][aria-modal="true"]') && !!document.activeElement.closest("#menu-mobile"));
  let preso = true;
  for (let i = 0; i < 40; i++) {
    await p.keyboard.press("Tab");
    if (!(await p.evaluate(() => !!document.activeElement.closest("#menu-mobile")))) { preso = false; break; }
  }
  await p.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 100));
  const voltou = await p.evaluate(() => !document.querySelector("#menu-mobile") && document.activeElement.getAttribute("aria-controls") === "menu-mobile");
  const ok = dialogo && preso && voltou;
  console.log(`${ok ? "✓" : "✗"} menu mobile: diálogo com foco (${dialogo}), foco preso (${preso}), Esc fecha e devolve foco (${voltou})`);
  if (!ok) falhas++;
  await p.close();
}

await browser.close();
console.log(falhas ? `\n${falhas} verificação(ões) falharam.` : "\nTeclado: tudo certo.");
fs.mkdirSync("qa-output", { recursive: true });
process.exitCode = falhas ? 1 : 0;
