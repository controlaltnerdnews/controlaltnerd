import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacidade" },
  title: "Política de privacidade",
  description: "Quais dados o CTRL+ALT+NERD coleta, para quê, com quais serviços e como pedir acesso ou exclusão.",
};

const h2 = "mt-10 font-display text-2xl uppercase leading-tight";
const p = "mt-3 leading-relaxed text-zinc-700";
const li = "mt-2 leading-relaxed text-zinc-700";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <p className="text-xs font-black uppercase tracking-widest text-brand-dark">Transparência</p>
      <h1 className="mt-2 font-display text-4xl uppercase leading-tight sm:text-5xl">Política de privacidade</h1>
      <p className={p}>
        Esta página descreve o funcionamento real do portal CTRL+ALT+NERD
        (www.controlaltnerd.com.br): o que é coletado, para quê e quais
        serviços participam. Última atualização: 20 de dezembro de 2026.
      </p>

      <h2 className={h2}>Contato</h2>
      <p className={p}>
        No formulário de <Link className="font-bold underline" href="/contato">contato</Link> você
        informa nome, e-mail, assunto e mensagem. Esses dados são usados só
        para ler e responder sua mensagem e são entregues à caixa de e-mail
        do projeto por um serviço de envio de formulários (Web3Forms; na
        ausência dele, FormSubmit). Não usamos esses dados para publicidade.
      </p>

      <h2 className={h2}>Newsletter</h2>
      <p className={p}>
        Na assinatura da newsletter coletamos apenas seu e-mail, usado para
        enviar a edição diária e a confirmação de inscrição. A lista é
        gerenciada pelo Buttondown, que processa o cadastro e o envio; a
        inscrição só vale após a confirmação no seu e-mail, e todo envio
        traz link de descadastro.
      </p>

      <h2 className={h2}>Comentários</h2>
      <p className={p}>
        Para comentar, você informa um nome (pode ser apelido) e o texto do
        comentário, que ficam públicos na matéria. Guardamos também, de
        forma resumida e sem o endereço original, um código derivado do seu
        IP para limitar spam; comentários com link ou palavra barrada passam
        por moderação antes de aparecer. Os comentários ficam armazenados
        em banco de dados do serviço Neon, conectado à hospedagem na Vercel.
        Seu nome pode ficar salvo no seu próprio navegador para preencher o
        campo da próxima vez.
      </p>

      <h2 className={h2}>Medição de audiência e cookies</h2>
      <p className={p}>
        Usamos Google Analytics 4, Microsoft Clarity (mapa de calor e
        gravações de navegação agregadas) e Vercel Web Analytics para
        entender quais matérias são lidas e melhorar o portal. Esses
        serviços podem gravar cookies e coletar dados de navegação (páginas
        visitadas, dispositivo, região aproximada) conforme as políticas
        deles. Contadores simples de visualizações e da enquete da semana
        registram apenas números agregados por matéria/opção; sua escolha na
        enquete e no quiz fica salva só no seu navegador (armazenamento
        local), sem envio de dados pessoais. Você pode bloquear cookies nas
        configurações do navegador; o portal continua legível.
      </p>

      <h2 className={h2}>Conteúdo incorporado</h2>
      <p className={p}>
        Matérias podem incorporar vídeos e posts de YouTube, Spotify, X e
        Instagram. Ao carregar esses conteúdos, esses serviços podem coletar
        dados de navegação e gravar cookies, conforme as políticas de cada um.
      </p>

      <h2 className={h2}>Seus direitos e canal de contato</h2>
      <p className={p}>
        Para pedir acesso, correção ou exclusão de dados pessoais (por
        exemplo, um comentário seu ou seu e-mail da newsletter), escreva
        para{" "}
        <a className="font-bold underline" href="mailto:controlaltnerd@gmail.com">
          controlaltnerd@gmail.com
        </a>{" "}
        ou use o formulário de <Link className="font-bold underline" href="/contato">contato</Link>.
        Na newsletter, o descadastro também pode ser feito pelo link no rodapé
        de cada edição.
      </p>

      <h2 className={h2}>O que ainda não está definido</h2>
      <ul className="list-disc pl-6">
        <li className={li}>Identificação formal do responsável pelo tratamento dos dados (nome/razão social e documento) ainda não foi publicada.</li>
        <li className={li}>Prazos formais de retenção de mensagens, comentários e registros de audiência ainda não foram definidos.</li>
      </ul>
      <p className={p}>
        Quando essas informações forem definidas pela equipe, esta página será
        atualizada.
      </p>
    </div>
  );
}
