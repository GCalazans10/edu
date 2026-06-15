import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Apple, Cog, Brain, Cpu, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { getQuizResult } from "@/lib/store";

export const Route = createFileRoute("/quiz/result")({
  head: () => ({ meta: [{ title: "Resultado — EduAdapt" }, { name: "description", content: "Suas áreas recomendadas." }] }),
  component: Result,
});

const iconMap: Record<string, React.ComponentType<{size?:number}>> = {
  Nutrição: Apple,
  Engenharia: Cog,
  Psicologia: Brain,
  TI: Cpu,
  Administração: Cog,
};

function Result() {
  const saved = getQuizResult();
  const areas = useMemo(() => {
    if (saved) return saved.areas;
    return [
      { name: "Nutrição", desc: "Saúde, bem-estar e alimentação.", match: 92 },
      { name: "Engenharia", desc: "Inovação, cálculo e projetos.", match: 87 },
      { name: "Psicologia", desc: "Pessoas, comportamento e escuta.", match: 81 },
      { name: "TI", desc: "Tecnologia, código e dados.", match: 76 },
    ];
  }, [saved]);

  return (
    <div className="flex min-h-dvh flex-col px-5 pt-10 pb-8">
      <div className="flex items-center justify-between">
        <Link to="/quiz" className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-card shadow-card">
          <ArrowLeft size={18} />
        </Link>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
          <Sparkles size={12} /> Resultado
        </span>
        <span className="w-10" />
      </div>

      <div className="mt-8">
        <h1 className="font-display text-3xl leading-tight">Áreas recomendadas para você</h1>
        <p className="mt-2 text-sm text-muted-foreground">Baseado nas suas respostas, estas carreiras combinam com seu perfil.</p>
      </div>

      <div className="mt-6 space-y-3">
        {areas.map(({ name, desc, match }) => {
          const Icon = iconMap[name] || Cog;
          return (
            <div key={name} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Icon size={20} />
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-display text-base">{name}</p>
                  <span className="text-xs font-semibold text-primary">{match}%</span>
                </div>
                <p className="text-xs text-muted-foreground">{desc}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${match}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex-1" />
      <Link to="/search" className="mt-8 block w-full rounded-2xl bg-primary py-4 text-center text-sm font-semibold text-primary-foreground shadow-soft">
        Ver cursos recomendados
      </Link>
    </div>
  );
}
