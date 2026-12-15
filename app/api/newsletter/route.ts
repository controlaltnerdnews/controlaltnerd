import { NextResponse } from "next/server";
import { forwardForm, isRateLimited, isValidEmail, looksLikeBotTiming } from "@/lib/forms";

export async function POST(request: Request) {
  let body: { email?: unknown; website?: unknown; startedAt?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ message: "Requisição inválida." }, { status: 400 });
  }
  if (isRateLimited(request)) {
    return NextResponse.json({ message: "Muitas tentativas. Aguarde alguns minutos e tente de novo." }, { status: 429 });
  }
  // Honeypot + tempo mínimo: robôs são descartados sem encaminhar.
  if ((typeof body.website === "string" && body.website.trim()) || looksLikeBotTiming(body.startedAt)) {
    return NextResponse.json({ message: "Inscrição registrada. Bem-vindo(a)!" });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "Digite um e-mail válido." }, { status: 422 });
  }
  return forwardForm(process.env.NEWSLETTER_WEBHOOK_URL, { type: "newsletter", email, _replyto: email }, "Inscrição registrada. Bem-vindo(a) ao CTRL+ALT+NERD!", "Nova inscrição na newsletter — CTRL+ALT+NERD");
}
