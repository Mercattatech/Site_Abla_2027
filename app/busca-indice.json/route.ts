import { indiceBusca } from "@/lib/busca";

// Índice da busca global gerado no build e servido como arquivo estático.
// Fica fora do HTML da página /busca para não pesar no carregamento inicial.
export const dynamic = "force-static";

export function GET() {
  return Response.json(indiceBusca(), { headers: { "Cache-Control": "public, max-age=3600" } });
}
