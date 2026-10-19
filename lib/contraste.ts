// Cálculo de contraste WCAG 2.x (luminância relativa).

function canal(c: number) {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminancia(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
}

export function contraste(frente: string, fundo: string) {
  const [a, b] = [luminancia(frente), luminancia(fundo)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

/** Pares de cor efetivamente usados nos componentes. Mantidos aqui para validação contínua. */
export const PARES_EM_USO: { nome: string; texto: string; fundo: string; uso: string; minimo: number }[] = [
  { nome: "Texto principal", texto: "#12171d", fundo: "#ffffff", uso: "corpo de texto", minimo: 4.5 },
  { nome: "Texto secundário", texto: "#5f6b79", fundo: "#ffffff", uso: "datas, legendas", minimo: 4.5 },
  { nome: "Texto secundário em fundo cinza", texto: "#5f6b79", fundo: "#f4f6f8", uso: "cards em seção cinza", minimo: 4.5 },
  { nome: "Títulos", texto: "#001b35", fundo: "#ffffff", uso: "h1–h4", minimo: 4.5 },
  { nome: "Link", texto: "#0f4a80", fundo: "#ffffff", uso: "links em texto", minimo: 4.5 },
  { nome: "Botão primário", texto: "#001b35", fundo: "#ffc300", uso: "Quero ser associado", minimo: 4.5 },
  { nome: "Botão primário (hover)", texto: "#001b35", fundo: "#ffcd1f", uso: "hover", minimo: 4.5 },
  { nome: "Botão secundário", texto: "#ffffff", fundo: "#003566", uso: "Área do Associado", minimo: 4.5 },
  { nome: "Texto sobre azul escuro", texto: "#ffffff", fundo: "#001b35", uso: "hero, rodapé", minimo: 4.5 },
  { nome: "Texto suave sobre azul escuro", texto: "#d7e4f1", fundo: "#001b35", uso: "subtítulos no hero/rodapé", minimo: 4.5 },
  { nome: "Destaque amarelo sobre azul", texto: "#ffc300", fundo: "#001b35", uso: "números, palavras-chave", minimo: 4.5 },
  { nome: "Link sobre azul escuro", texto: "#ffd84d", fundo: "#001b35", uso: "links no rodapé", minimo: 4.5 },
  { nome: "Sol-700 sobre sol-50", texto: "#8a6400", fundo: "#fffaeb", uso: "selos/rótulos", minimo: 4.5 },
  { nome: "Erro", texto: "#b42318", fundo: "#ffffff", uso: "mensagens de erro", minimo: 4.5 },
  { nome: "Sucesso", texto: "#17612a", fundo: "#ecf7ef", uso: "mensagens de sucesso", minimo: 4.5 },
  { nome: "Borda de campo", texto: "#5f6b79", fundo: "#ffffff", uso: "contorno de inputs (não texto)", minimo: 3 },
  { nome: "Foco", texto: "#255d96", fundo: "#ffffff", uso: "anel de foco (não texto)", minimo: 3 },
  { nome: "Foco sobre escuro", texto: "#ffcd1f", fundo: "#001b35", uso: "anel de foco no hero/rodapé", minimo: 3 },
];
