import { NextResponse, type NextRequest } from "next/server";

// Rotas legadas do site atual (ASP.NET) que usam query string. Os redirects do next.config
// repassariam a query antiga ao destino (ex.: /noticias?nroPagina=2&pagina=2); aqui o destino sai limpo.
// As demais URLs antigas estão em content/redirects.json.
export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const p = pathname.toLowerCase();
  const pagina = searchParams.get("nroPagina");
  let destino: string | null = null;

  if (p.startsWith("/noticias/noticia")) destino = pagina && pagina !== "1" ? `/noticias?pagina=${encodeURIComponent(pagina)}` : "/noticias";
  else if (p.startsWith("/artigos/artigo")) destino = pagina && pagina !== "1" ? `/artigos?pagina=${encodeURIComponent(pagina)}` : "/artigos";
  else if (p.startsWith("/associacao/perguntasfrequentes")) destino = "/perguntas-frequentes";
  else if (p.startsWith("/busca/resultado")) {
    const q = searchParams.get("valorBusca");
    destino = q ? `/busca?q=${encodeURIComponent(q)}` : "/busca";
  } else if (p.startsWith("/minhaconta/recuperacaosenha")) destino = "/area-do-associado#esqueci-senha";
  else if (p.startsWith("/minhaconta")) destino = "/area-do-associado";

  if (!destino) return NextResponse.next();
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const host = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ?? req.headers.get("host");
  const base = proto && host ? `${proto}://${host}` : req.url;
  return NextResponse.redirect(new URL(destino, base), 301);
}

export const config = {
  matcher: ["/Noticias/:path*", "/Artigos/:path*", "/Associacao/:path*", "/Busca/:path*", "/MinhaConta/:path*"],
};
