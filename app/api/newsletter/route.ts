import { NextResponse } from "next/server";
import { entregar, limiteExcedido } from "@/lib/entrega";
import { validarNewsletter } from "@/lib/validacao";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limiteExcedido(`nl:${ip}`)) {
    return NextResponse.json({ mensagem: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }

  let d: Record<string, string>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ mensagem: "Envio inválido." }, { status: 400 });
  }
  if (d.site_url) return NextResponse.json({ ok: true });

  const erros = validarNewsletter(d);
  if (Object.keys(erros).length) return NextResponse.json({ erros, mensagem: "Revise os campos." }, { status: 422 });

  const r = await entregar("newsletter", {
    nome: d.nome.trim(),
    email: d.email.trim().toLowerCase(),
    consentimento: { aceito: true, texto: "Quero receber a newsletter da ABLA por e-mail. Posso cancelar quando quiser.", em: new Date().toISOString() },
  });
  if (!r.ok) return NextResponse.json({ mensagem: r.mensagem }, { status: r.status });
  return NextResponse.json({ ok: true });
}
