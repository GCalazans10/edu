import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { setQuizResult } from "@/lib/store";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "Quiz Vocacional — EduAdapt" }, { name: "description", content: "Descubra sua carreira ideal." }] }),
  component: Quiz,
});

const questions = [
  {
    q: "Qual atividade mais combina com você?",
    options: ["Resolver problemas lógicos", "Cuidar de pessoas", "Criar e desenhar", "Liderar equipes"],
    areas: ["Tecnologia", "Saúde", "Humanas", "Negócios"],
  },
  {
    q: "Em quais áreas você se interessa mais?",
    options: ["Tecnologia", "Saúde", "Humanas", "Negócios"],
    areas: ["Tecnologia", "Saúde", "Humanas", "Negócios"],
    multi: true,
  },
  {
    q: "Como você prefere trabalhar?",
    options: ["Sozinho com foco", "Em equipe colaborando", "Atendendo pessoas", "Em campo, fora do escritório"],
    areas: ["Tecnologia", "Negócios", "Saúde", "Humanas"],
  },
  {
    q: "Qual habilidade você quer desenvolver?",
    options: ["Pensamento crítico", "Empatia", "Criatividade", "Comunicação"],
    areas: ["Tecnologia", "Saúde", "Humanas", "Negócios"],
    multi: true,
  },
  {
    q: "Qual seu objetivo principal?",
    options: ["Estabilidade financeira", "Impacto social", "Inovação", "Reconhecimento"],
    areas: ["Negócios", "Saúde", "Tecnologia", "Humanas"],
  },
];

const areaMap: Record<string, { name: string; desc: string; courses: string[] }> = {
  Saúde: { name: "Nutrição", desc: "Saúde, bem-estar e alimentação.", courses: ["Nutrição", "Medicina Veterinária", "Enfermagem"] },
  Tecnologia: { name: "TI", desc: "Tecnologia, código e dados.", courses: ["Análise de Sistemas", "Engenharia de Software", "Ciência da Computação"] },
  Humanas: { name: "Psicologia", desc: "Pessoas, comportamento e escuta.", courses: ["Psicologia", "Direito", "Pedagogia"] },
  Negócios: { name: "Administração", desc: "Gestão, estratégia e liderança.", courses: ["Administração", "Logística", "Engenharia Civil"] },
};

function calculateResult(answers: Record<number, Set<number>>) {
  const scores: Record<string, number> = { Saúde: 0, Tecnologia: 0, Humanas: 0, Negócios: 0 };
  questions.forEach((q, qi) => {
    const sel = answers[qi] ?? new Set<number>();
    sel.forEach((idx) => {
      const area = q.areas[idx];
      if (area) scores[area] += q.multi ? 1 : 2;
    });
  });
  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
  const sorted = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([area, score]) => ({ area, match: Math.round((score / total) * 100) }));

  const top = sorted.slice(0, 4);
  return top.map((t) => {
    const info = areaMap[t.area];
    return { name: info.name, desc: info.desc, match: Math.min(98, Math.max(60, t.match + 15)) };
  });
}

function Quiz() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Set<number>>>({});
  const current = questions[step];
  const selected = answers[step] ?? new Set<number>();
  const progress = ((step + 1) / questions.length) * 100;

  function toggle(i: number) {
    const next = new Set(selected);
    if (current.multi) {
      next.has(i) ? next.delete(i) : next.add(i);
    } else {
      next.clear();
      next.add(i);
    }
    setAnswers({ ...answers, [step]: next });
  }

  function go() {
    if (step < questions.length - 1) setStep(step + 1);
    else {
      const result = calculateResult(answers);
      setQuizResult({ areas: result, date: new Date().toISOString() });
      navigate({ to: "/quiz/result" });
    }
  }

  return (
    <div className="flex min-h-dvh flex-col px-5 pt-10 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => (step > 0 ? setStep(step - 1) : history.back())}
          className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-card shadow-card">
          <ArrowLeft size={18} />
        </button>
        <span className="text-xs font-medium text-muted-foreground">{step + 1} de {questions.length}</span>
        <Link to="/" className="text-xs font-medium text-primary">Sair</Link>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-10">
        <p className="text-xs uppercase tracking-[0.18em] text-primary/70">Quiz Vocacional</p>
        <h1 className="mt-3 font-display text-[1.7rem] leading-tight">{current.q}</h1>
        {current.multi && <p className="mt-2 text-xs text-muted-foreground">Selecione todas que se aplicam</p>}
      </div>

      <div className="mt-6 space-y-3">
        {current.options.map((opt, i) => {
          const on = selected.has(i);
          return (
            <button key={i} onClick={() => toggle(i)}
              className={`flex w-full items-center justify-between rounded-2xl border bg-card px-5 py-4 text-left transition shadow-card ${
                on ? "border-primary ring-2 ring-primary/15" : "border-border"
              }`}>
              <span className="text-sm font-medium">{opt}</span>
              <span className={`grid h-6 w-6 place-items-center rounded-full border ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                {on && <Check size={14} />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex-1" />
      <button onClick={go} disabled={selected.size === 0}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-sm font-semibold text-primary-foreground shadow-soft disabled:opacity-40">
        {step === questions.length - 1 ? "Ver resultado" : "Próximo"} <ArrowRight size={16} />
      </button>
    </div>
  );
}
