import { NextResponse } from "next/server";
import contato from "@/content/contato.json";
import { entregar, limiteExcedido } from "@/lib/entrega";
import { validarContato, validarParceiro } from "@/lib/validacao";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limiteExcedido(ip)) {
    return NextResponse.json({ mensagem: "Muitas mensagens em pouco tempo. Aguarde alguns minutos e tente de novo." }, { status: 429 });
  }

  let d: Record<string, string>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ mensagem: "Envio inválido." }, { status: 400 });
  }

  // Campo-armadilha preenchido = robô. Responde como sucesso para não dar pistas.
  if (d.site_url) return NextResponse.json({ ok: true });

  const parceiro = d.formulario === "parceiro";
  const erros = parceiro ? validarParceiro(d) : validarContato(d);
  if (Object.keys(erros).length) {
    return NextResponse.json({ erros, mensagem: "Revise os campos destacados." }, { status: 422 });
  }

  const assunto = contato.assuntos.find((a) => a.id === (parceiro ? "parceria" : d.assunto));
  const r = await entregar(parceiro ? "parceiro" : "contato", {
    destino: assunto?.destino ?? "abla@abla.com.br",
    assunto: assunto?.titulo ?? d.assunto,
    nome: d.nome.trim(),
    email: d.email.trim(),
    telefone: d.telefone?.trim() || null,
    empresa: d.empresa?.trim() || null,
    segmento: d.segmento || null,
    mensagem: d.mensagem.trim(),
    consentimento: { aceito: true, texto: "Autorizo a ABLA a usar meus dados exclusivamente para responder a esta mensagem.", em: new Date().toISOString() },
  });

  if (!r.ok) return NextResponse.json({ mensagem: r.mensagem }, { status: r.status });
  return NextResponse.json({ ok: true });
}
