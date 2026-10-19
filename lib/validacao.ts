// Validação compartilhada entre navegador e servidor. Mensagens dizem o que fazer, não só o que falhou.

export type Erros = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarContato(d: Record<string, string>): Erros {
  const e: Erros = {};
  if (!d.nome?.trim()) e.nome = "Informe seu nome.";
  else if (d.nome.length > 100) e.nome = "Use no máximo 100 caracteres.";
  if (!d.email?.trim()) e.email = "Informe seu e-mail para podermos responder.";
  else if (!EMAIL.test(d.email.trim())) e.email = "Confira o e-mail. Exemplo de formato: nome@empresa.com.br";
  if (d.telefone && d.telefone.replace(/\D/g, "").length < 10) e.telefone = "Inclua o DDD. Exemplo: (11) 91234-5678";
  if (!d.assunto) e.assunto = "Escolha o assunto para encaminharmos à equipe certa.";
  if (!d.mensagem?.trim()) e.mensagem = "Escreva sua mensagem.";
  else if (d.mensagem.length > 4000) e.mensagem = "Use no máximo 4.000 caracteres.";
  if (d.consentimento !== "on" && d.consentimento !== "true") e.consentimento = "Para enviar, autorize o uso dos seus dados para resposta.";
  return e;
}

export function validarNewsletter(d: Record<string, string>): Erros {
  const e: Erros = {};
  if (!d.nome?.trim()) e.nome = "Informe seu nome.";
  if (!d.email?.trim()) e.email = "Informe seu e-mail.";
  else if (!EMAIL.test(d.email.trim())) e.email = "Confira o e-mail. Exemplo: nome@empresa.com.br";
  if (d.consentimento !== "on" && d.consentimento !== "true") e.consentimento = "Para assinar, autorize o envio da newsletter.";
  return e;
}

export function validarParceiro(d: Record<string, string>): Erros {
  const e = validarContato({ ...d, assunto: "parceria" });
  if (!d.empresa?.trim()) e.empresa = "Informe o nome da empresa.";
  if (!d.segmento) e.segmento = "Escolha o segmento da empresa.";
  return e;
}
