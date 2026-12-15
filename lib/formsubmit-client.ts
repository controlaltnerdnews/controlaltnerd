/**
 * Envio de newsletter/contato pelo navegador, sem backend próprio.
 *
 * Provedor principal: Web3Forms, quando NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
 * estiver configurada. POST JSON para https://api.web3forms.com/submit com
 * access_key, subject, from_name, replyto e botcheck (honeypot), conforme
 * a documentação oficial (docs.web3forms.com). A access key é pública por
 * design: ela só identifica a caixa que recebe os envios, não é senha.
 *
 * Fallback: enquanto a chave não existe, usa o FormSubmit
 * (https://formsubmit.co/ajax/<destino>). Em 15/12/2026 o FormSubmit ficou
 * fora do ar (Cloudflare 524 na ativação e timeouts), por isso ele deixou
 * de ser o provedor principal.
 *
 * Nada é gravado no repositório/site: os dados vão direto ao provedor.
 * Só enviamos os campos do formulário — nenhum dado extra do visitante.
 */

const WEB3FORMS_ACCESS_KEY = (
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "5394b039-237e-492d-9cbc-89afb06faea6"
).trim();
const FORMSUBMIT_DESTINATION = (process.env.NEXT_PUBLIC_FORMSUBMIT_ENDPOINT || "controlaltnerd@gmail.com").trim();
const TIMEOUT_MS = 15000;

export interface FormResult {
  ok: boolean;
  message: string;
}

async function submitToWeb3Forms(fields: Record<string, string>, subject: string): Promise<FormResult> {
  // "_replyto" é convenção do FormSubmit; no Web3Forms o campo é "replyto".
  // "subject" dos campos (ex.: assunto escolhido no contato) viraria o
  // assunto do e-mail e colidiria com o parâmetro: renomeia para "assunto".
  const { _replyto, subject: fieldSubject, ...rest } = fields;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject,
        from_name: "Portal CTRL+ALT+NERD",
        ...(fieldSubject ? { assunto: fieldSubject } : {}),
        ...rest,
        ...(_replyto ? { replyto: _replyto } : {}),
        botcheck: false,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    if (!res.ok || !(data.success === true || data.success === "true")) {
      return { ok: false, message: "Não foi possível enviar agora. Tente novamente mais tarde." };
    }
    return { ok: true, message: "" };
  } catch {
    return { ok: false, message: "O envio demorou demais e foi cancelado. Tente novamente em instantes." };
  }
}

async function submitToFormSubmit(fields: Record<string, string>, subject: string): Promise<FormResult> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_DESTINATION}`, {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _honey: "",
        _url: window.location.origin,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    if (/activation|activate/i.test(String(data.message || ""))) {
      return { ok: false, message: "O formulário está aguardando ativação pela equipe. Tente novamente em breve." };
    }
    if (!res.ok || !(data.success === true || data.success === "true")) {
      return { ok: false, message: "Não foi possível enviar agora. Tente novamente mais tarde." };
    }
    return { ok: true, message: "" };
  } catch {
    return {
      ok: false,
      message: "O envio demorou demais e foi cancelado. Se você é da equipe, confira o e-mail de ativação do formulário e tente de novo.",
    };
  }
}

/**
 * Envia o formulário pelo provedor configurado: Web3Forms se houver
 * access key; senão, FormSubmit como fallback temporário.
 */
export async function submitForm(fields: Record<string, string>, subject: string): Promise<FormResult> {
  if (WEB3FORMS_ACCESS_KEY) return submitToWeb3Forms(fields, subject);
  return submitToFormSubmit(fields, subject);
}
