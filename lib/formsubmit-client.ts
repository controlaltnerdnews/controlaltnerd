/**
 * Envio de formulários pelo navegador via FormSubmit (grátis, sem conta):
 * POST JSON cross-origin para https://formsubmit.co/ajax/<destino>,
 * conforme https://formsubmit.co/documentation
 *
 * Por que no cliente e não na rota de API? Em teste (15/12/2026), o
 * FormSubmit não respondeu a POST vindo do servidor (timeout), enquanto o
 * AJAX do navegador é o uso documentado do serviço.
 *
 * ATIVAÇÃO (uma única vez): na primeira submissão real, o FormSubmit envia
 * um e-mail "Activate Form" para a caixa do projeto; é preciso clicar no
 * link. Antes disso, mostramos erro honesto de aguardando ativação.
 * Depois de ativar, o FormSubmit envia um alias aleatório: configure
 * NEXT_PUBLIC_FORMSUBMIT_ENDPOINT com ele para não expor o e-mail no bundle.
 * Nada é gravado no repositório/site: os dados vão direto ao provedor.
 */
const DESTINATION = (process.env.NEXT_PUBLIC_FORMSUBMIT_ENDPOINT || "controlaltnerd@gmail.com").trim();

export async function submitToFormSubmit(
  fields: Record<string, string>,
  subject: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${DESTINATION}`, {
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
