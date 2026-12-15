import { NextResponse } from "next/server";
import { forwardForm, isValidEmail } from "@/lib/forms";

export async function POST(request: Request) {
  let body: { email?: unknown; website?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ message: "Requisição inválida." }, { status: 400 });
  }
  // Honeypot: bots preenchem o campo invisível; respondemos sem encaminhar.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ message: "Inscrição registrada. Bem-vindo(a)!" });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "Digite um e-mail válido." }, { status: 422 });
  }
  return forwardForm(process.env.NEWSLETTER_WEBHOOK_URL, { type: "newsletter", email }, "Inscrição registrada. Bem-vindo(a) ao CTRL+ALT+NERD!");
}
