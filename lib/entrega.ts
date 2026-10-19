// Entrega dos formulários. O destino real (SMTP, CRM ou ferramenta de e-mail marketing) é
// [PENDENTE CLIENTE]; o site envia para um webhook configurável por variável de ambiente:
//   FORMS_WEBHOOK_URL       → contato e parceria (recebe o JSON com o e-mail de destino)
//   NEWSLETTER_WEBHOOK_URL  → newsletter (ex.: endpoint da ferramenta de e-mail marketing)
// Sem webhook: em desenvolvimento a mensagem é registrada no console; em produção a API
// responde 503 com um canal alternativo — nunca simula um envio que não aconteceu.

type Resultado = { ok: true } | { ok: false; status: number; mensagem: string };

export async function entregar(tipo: "contato" | "newsletter" | "parceiro", payload: Record<string, unknown>): Promise<Resultado> {
  const url = tipo === "newsletter" ? process.env.NEWSLETTER_WEBHOOK_URL : process.env.FORMS_WEBHOOK_URL;
  const corpo = { tipo, recebidoEm: new Date().toISOString(), origem: "site-abla", ...payload };

  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[formulário:${tipo}] (sem webhook configurado — apenas registro local)`, corpo);
      return { ok: true };
    }
    return {
      ok: false,
      status: 503,
      mensagem: "O envio pelo site está temporariamente indisponível. Escreva para abla@abla.com.br ou ligue (11) 5087-4100.",
    };
  }

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(corpo),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
    return { ok: true };
  } catch (e) {
    console.error(`[formulário:${tipo}] falha na entrega`, e);
    return { ok: false, status: 502, mensagem: "Não conseguimos enviar agora. Tente de novo em alguns minutos ou escreva para abla@abla.com.br." };
  }
}

/** Limite simples por IP (em memória, por instância) para conter abuso. */
const janelas = new Map<string, number[]>();
export function limiteExcedido(ip: string, max = 5, janelaMs = 10 * 60_000) {
  const agora = Date.now();
  const lista = (janelas.get(ip) ?? []).filter((t) => agora - t < janelaMs);
  lista.push(agora);
  janelas.set(ip, lista);
  return lista.length > max;
}
