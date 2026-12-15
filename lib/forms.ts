import { NextResponse } from "next/server";

/**
 * Encaminha formulários para um webhook configurável (provedor de
 * newsletter, serviço de e-mail, automação etc.). Sem webhook configurado,
 * responde 503 de forma honesta — nunca finge que deu certo.
 */
export async function forwardForm(
  webhookUrl: string | undefined,
  payload: Record<string, unknown>,
  successMessage: string,
): Promise<NextResponse> {
  if (!webhookUrl) {
    return NextResponse.json(
      {
        message:
          "Este formulário ainda não está conectado a um provedor. A equipe precisa configurar o webhook nas variáveis de ambiente para receber as mensagens.",
      },
      { status: 503 },
    );
  }
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.FORM_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.FORM_WEBHOOK_TOKEN}`;
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...payload, receivedAt: new Date().toISOString(), source: "ctrl-alt-nerd-portal" }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      return NextResponse.json({ message: "O provedor recusou o envio. Tente novamente mais tarde." }, { status: 502 });
    }
    return NextResponse.json({ message: successMessage });
  } catch {
    return NextResponse.json({ message: "Falha ao enviar. Tente novamente mais tarde." }, { status: 502 });
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}
