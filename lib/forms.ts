import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

/**
 * Entrega de formulários sem custo e sem conta nova.
 *
 * Ordem de destino:
 * 1. Webhook próprio (NEWSLETTER_WEBHOOK_URL / CONTACT_WEBHOOK_URL), se configurado.
 * 2. FormSubmit (https://formsubmit.co/documentation): POST JSON para
 *    /ajax/<destino>. O destino padrão é a caixa do projeto; pode ser trocado
 *    pela variável FORMSUBMIT_ENDPOINT (e-mail ou alias aleatório que o
 *    FormSubmit envia após a ativação, para não expor o e-mail).
 *
 * ATIVAÇÃO (uma única vez): na primeira submissão real, o FormSubmit envia um
 * e-mail "Activate Form" para a caixa do projeto. É preciso clicar no link.
 * Antes disso, respondemos 503 de forma honesta — nunca fingimos sucesso.
 * As submissões anteriores à ativação ficam retidas pelo FormSubmit por até
 * 30 dias e são entregues depois da confirmação, segundo a documentação.
 *
 * Nada é gravado em arquivo/repositório: os dados vão direto ao provedor.
 */

const DEFAULT_DESTINATION = "controlaltnerd@gmail.com";
const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.controlaltnerd.com.br").replace(/\/$/, "");

// Rate limit simples em memória (por instância serverless): freia abuso óbvio
// sem guardar IP em texto puro.
const hits = new Map<string, number[]>();
export function isRateLimited(request: Request, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = createHash("sha256").update(ip).digest("hex");
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

/** Submissões instantâneas demais (<2s desde abrir o formulário) são tratadas como robô. */
export function looksLikeBotTiming(startedAt: unknown): boolean {
  return typeof startedAt === "number" && startedAt > 0 && Date.now() - startedAt < 2000;
}

export async function forwardForm(
  webhookUrl: string | undefined,
  payload: Record<string, unknown>,
  successMessage: string,
  subject: string,
): Promise<NextResponse> {
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (process.env.FORM_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.FORM_WEBHOOK_TOKEN}`;
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...payload, receivedAt: new Date().toISOString(), source: "ctrl-alt-nerd-portal" }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return NextResponse.json({ message: "O provedor recusou o envio. Tente novamente mais tarde." }, { status: 502 });
      return NextResponse.json({ message: successMessage });
    } catch {
      return NextResponse.json({ message: "Falha ao enviar. Tente novamente mais tarde." }, { status: 502 });
    }
  }

  const destination = (process.env.FORMSUBMIT_ENDPOINT || DEFAULT_DESTINATION).trim();
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${destination}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_ORIGIN,
        Referer: `${SITE_ORIGIN}/`,
      },
      body: JSON.stringify({
        ...payload,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _honey: "",
        _url: SITE_ORIGIN,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    const providerMessage = String(data.message || "");
    if (/activation|activate/i.test(providerMessage)) {
      return NextResponse.json(
        { message: "O formulário está aguardando ativação pela equipe. Tente novamente em breve." },
        { status: 503 },
      );
    }
    const ok = data.success === true || data.success === "true";
    if (!res.ok || !ok) {
      return NextResponse.json({ message: "Não foi possível enviar agora. Tente novamente mais tarde." }, { status: 502 });
    }
    return NextResponse.json({ message: successMessage });
  } catch {
    return NextResponse.json({ message: "Falha ao enviar. Tente novamente mais tarde." }, { status: 502 });
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}
