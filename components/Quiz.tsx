"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CURRENT_QUIZ, PAST_QUIZZES } from "@/lib/quizzes";
import { SITE_URL } from "@/lib/site";

export default function Quiz() {
  const [quizId, setQuizId] = useState(CURRENT_QUIZ.id);
  const quiz = [CURRENT_QUIZ, ...PAST_QUIZZES].find((q) => q.id === quizId) ?? CURRENT_QUIZ;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const answeringRef = useRef(false);
  const finished = step >= quiz.questions.length;

  useEffect(() => {
    answeringRef.current = false;
  }, [step, quizId]);

  const result = useMemo(() => {
    if (!finished) return null;
    const counts = new Map<string, number>();
    const lastChosenAt = new Map<string, number>();
    answers.forEach((a, index) => {
      counts.set(a, (counts.get(a) || 0) + 1);
      lastChosenAt.set(a, index);
    });
    // Desempate pela resposta empatada escolhida por último. Antes, o
    // primeiro resultado da lista vencia todos os empates, o que fazia
    // combinações diferentes caírem repetidamente no mesmo personagem.
    return [...quiz.results].sort((a, b) => {
      const byCount = (counts.get(b.id) || 0) - (counts.get(a.id) || 0);
      if (byCount !== 0) return byCount;
      return (lastChosenAt.get(b.id) ?? -1) - (lastChosenAt.get(a.id) ?? -1);
    })[0];
  }, [finished, answers, quiz]);

  function answer(resultId: string) {
    // Evita que um toque/clique duplo registre a mesma resposta duas
    // vezes e pule uma pergunta, distorcendo a pontuação.
    if (answeringRef.current) return;
    answeringRef.current = true;
    setAnswers((prev) => [...prev, resultId]);
    setStep((s) => s + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
    setCopied(false);
  }

  const quizUrl = `${SITE_URL}/categoria/quiz`;
  const shareText = result
    ? `Fiz o quiz "${quiz.title}" no CTRL+ALT+NERD e meu resultado foi: ${result.name}! E você, qual é o seu?`
    : `Faça o quiz "${quiz.title}" no CTRL+ALT+NERD!`;

  function selectQuiz(id: string) {
    setQuizId(id);
    setAnswers([]);
    setStep(0);
    setCopied(false);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${shareText} ${quizUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="mt-8 rounded-3xl bg-ink p-6 text-white sm:p-10" aria-label="Quiz da vez">
      <p className="text-xs font-black uppercase tracking-widest text-brand">Quiz nerd · novo a cada 3 dias</p>
      <h2 className="mt-3 font-display text-3xl uppercase leading-tight sm:text-4xl">{quiz.title}</h2>
      {quiz.imageSlug && (
        <figure className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/capas/${quiz.imageSlug}`} alt={quiz.imageAlt ?? ""} width={1280} height={720} className="aspect-video w-full rounded-2xl object-cover" />
          {quiz.imageCredit && <figcaption className="mt-2 text-xs text-zinc-400">{quiz.imageCredit}</figcaption>}
        </figure>
      )}

      {!finished ? (
        <>
          <p className="mt-3 text-zinc-300">{step === 0 ? quiz.intro : ""}</p>
          <p className="mt-5 text-sm font-bold text-zinc-300">
            Pergunta {step + 1} de {quiz.questions.length}
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-zinc-700" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={quiz.questions.length}>
            <div className="h-full bg-brand transition-all" style={{ width: `${((step + 1) / quiz.questions.length) * 100}%` }} />
          </div>
          <h3 className="mt-6 text-xl font-black sm:text-2xl">{quiz.questions[step].question}</h3>
          <div className="mt-5 grid gap-3">
            {quiz.questions[step].options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => answer(opt.resultId)}
                className="flex items-center justify-center rounded-2xl bg-brand px-5 py-4 text-center text-base font-black text-ink transition hover:bg-brand-light sm:text-lg"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      ) : result ? (
        <>
          <p className="mt-5 text-sm font-bold uppercase tracking-widest text-zinc-300">Seu resultado</p>
          <h3 className="mt-2 font-display text-4xl uppercase text-brand sm:text-5xl">{result.name}</h3>
          <p className="mt-4 max-w-2xl text-lg text-zinc-200">{result.text}</p>
          <p className="mt-4 text-zinc-400">Quiz novo a cada 3 dias — volta pra jogar o próximo!</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${quizUrl}\n${shareText}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand px-6 py-3 font-black uppercase text-ink hover:bg-brand-light"
            >
              WhatsApp
            </a>
            <button type="button" onClick={copyLink} className="rounded-full bg-white px-6 py-3 font-black uppercase text-ink hover:bg-zinc-200">
              {copied ? "Copiado!" : "Copiar resultado"}
            </button>
            <button type="button" onClick={restart} className="rounded-full border-2 border-brand px-6 py-3 font-black uppercase text-brand hover:bg-brand hover:text-ink">
              Jogar de novo
            </button>
          </div>
          <p className="mt-4 text-sm text-zinc-400">Para o Instagram: copie o resultado e cole no story ou na legenda.</p>
          {[CURRENT_QUIZ, ...PAST_QUIZZES].filter((q) => q.id !== quiz.id).length > 0 && (
            <div className="mt-8 border-t border-zinc-700 pt-6">
              <p className="font-black text-zinc-200">Quer continuar? Jogue também os quizzes anteriores:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[CURRENT_QUIZ, ...PAST_QUIZZES].filter((q) => q.id !== quiz.id).map((q) => (
                  <button key={q.id} type="button" onClick={() => selectQuiz(q.id)} className="rounded-full border-2 border-zinc-600 px-4 py-2 text-sm font-black text-zinc-300 hover:border-brand hover:text-brand">
                    {q.id === CURRENT_QUIZ.id ? `Quiz da vez: ${q.title}` : `Anterior: ${q.title}`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}
