import { NextResponse } from "next/server";
import { forwardForm, isRateLimited, isValidEmail, looksLikeBotTiming } from "@/lib/forms";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Requisição inválida." }, { status: 400 });
  }
  if (isRateLimited(request)) {
    return NextResponse.json({ message: "Muitas tentativas. Aguarde alguns minutos e tente de novo." }, { status: 429 });
  }
  if ((typeof body.website === "string" && body.website.trim()) || looksLikeBotTiming(body.startedAt)) {
    return NextResponse.json({ message: "Mensagem enviada. Obrigado!" });
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 120) : "Contato pelo portal";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (name.length < 2 || name.length > 120 || !isValidEmail(email) || message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { message: "Preencha nome, um e-mail válido e uma mensagem entre 10 e 5000 caracteres." },
      { status: 422 },
    );
  }
  return forwardForm(
    process.env.CONTACT_WEBHOOK_URL,
    { type: "contato", name, email, subject, message, _replyto: email },
    "Mensagem enviada. Obrigado pelo contato!",
    `[Portal] ${subject} — ${name}`,
  );
}
