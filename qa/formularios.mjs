// Teste funcional: contato (assunto pela URL, erros, envio), newsletter, parceiro e busca global.
// Requer o site com FORMS_WEBHOOK_URL/NEWSLETTER_WEBHOOK_URL apontando para um receptor de teste.
import puppeteer from "puppeteer-core";
const base = process.argv[2] ?? "http://localhost:3100";
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900 });
await p.evaluateOnNewDocument(() => localStorage.setItem("abla-consentimento", JSON.stringify({ v: 1, analiticos: false, marketing: false, em: "x" })));
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const SUB = '#formulario form button[type="submit"]';
let falhas = 0; const ok = (cond, msg) => { console.log(`${cond ? "✓" : "✗"} ${msg}`); if (!cond) falhas++; };

await p.goto(base + "/contato?assunto=imprensa", { waitUntil: "load" }); await espera(800);
ok((await p.$eval("#assunto", (s) => s.value)) === "imprensa", "contato: ?assunto=imprensa pré-seleciona o assunto");
await p.click(SUB); await espera(300);
const e = await p.evaluate(() => ({ foco: document.activeElement?.textContent ?? "", inv: [...document.querySelectorAll('#formulario [aria-invalid="true"]')].map((x) => x.id) }));
ok(e.foco.startsWith("Revise 4 campos") && e.inv.length === 4, `contato: envio vazio → resumo de erros com foco e 4 campos marcados (${e.inv.join(",")})`);
await p.type("#nome", "Teste QA"); await p.type("#email", "qa@exemplo.com.br"); await p.type("#mensagem", "Mensagem de teste automatizado."); await p.click("#consentimento");
await p.click(SUB); await espera(1500);
ok((await p.evaluate(() => document.querySelector('#formulario [role="status"]')?.textContent ?? "")).includes("Mensagem enviada"), "contato: envio válido → mensagem de sucesso");
ok((await p.evaluate(() => (window.dataLayer || []).some((x) => x.event === "generate_lead"))), "contato: evento generate_lead no dataLayer");

await p.goto(base + "/", { waitUntil: "load" }); await espera(600);
await p.type("#nl-rodape-nome", "QA"); await p.type("#nl-rodape-email", "qa@exemplo.com.br");
await p.evaluate(() => document.querySelector("#nl-rodape-email").form.querySelector('button[type="submit"]').click()); await espera(500);
ok((await p.evaluate(() => document.querySelector("#nl-rodape-consentimento").getAttribute("aria-invalid"))) === "true", "newsletter: sem consentimento → bloqueia e marca o campo");
await p.click("#nl-rodape-consentimento");
await p.evaluate(() => document.querySelector("#nl-rodape-email").form.querySelector('button[type="submit"]').click()); await espera(1500);
ok((await p.evaluate(() => document.querySelector('footer [role="status"]')?.textContent ?? "")).includes("Inscrição feita"), "newsletter: com consentimento → inscrição confirmada");

await p.goto(base + "/seja-parceiro", { waitUntil: "load" }); await espera(600);
await p.type("#p-empresa", "Empresa QA"); await p.select("#p-segmento", "Montadora"); await p.type("#p-nome", "QA"); await p.type("#p-email", "qa@exemplo.com.br"); await p.type("#p-mensagem", "Proposta de teste."); await p.click("#p-consentimento");
await p.evaluate(() => document.querySelector("#p-empresa").form.querySelector('button[type="submit"]').click()); await espera(1500);
ok((await p.evaluate(() => document.querySelector('main [role="status"]')?.textContent ?? "")).includes("Recebemos"), "parceiro: envio válido → confirmação");

for (const [q, esperado] of [["cnh estrangeira", "carteira de habilitação"], ["ipva", "IPVA"], ["filiação provisória", "Associe-se"], ["expo abla", "EXPO ABLA 2026"]]) {
  await p.goto(base + "/busca?q=" + encodeURIComponent(q), { waitUntil: "load" }); await espera(800);
  const r = await p.evaluate(() => [...document.querySelectorAll("main ol h2 a")].map((a) => a.textContent));
  ok(r.slice(0, 3).some((t) => t.toLowerCase().includes(esperado.toLowerCase())), `busca “${q}”: ${r.length} resultados; topo: ${r[0]?.slice(0, 60)}`);
}
await b.close();
console.log(falhas ? `\n${falhas} falha(s).` : "\nFormulários e busca: tudo certo.");
process.exitCode = falhas ? 1 : 0;
