import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Compass, MapPin, MessageCircle, Heart, ArrowRight, Bell, LogOut } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth-context";
import student from "@/assets/student-hero.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduAdapt — Seu futuro, sua escolha" },
      { name: "description", content: "Descubra cursos e faculdades no Alto Tietê com quiz vocacional, mapa e chat." },
    ],
  }),
  component: Home,
});

const quick = [
  { to: "/quiz", label: "Quiz", icon: Sparkles },
  { to: "/map", label: "Mapa", icon: MapPin },
  { to: "/chat", label: "Chat", icon: MessageCircle },
  { to: "/favorites", label: "Salvos", icon: Heart },
];

function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-5 pt-6">
        <Logo />
        <div className="flex items-center gap-2">
          {user ? (
            <button onClick={logout} aria-label="Sair" className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-card text-foreground shadow-card">
              <LogOut size={18} />
            </button>
          ) : (
            <Link to="/login" className="grid h-10 place-items-center rounded-2xl bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-soft">
              Entrar
            </Link>
          )}
          <button aria-label="Notificações" className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-card text-foreground shadow-card">
            <Bell size={18} />
          </button>
        </div>
      </header>

      <section className="px-5 pt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-primary/70">{user ? `Bem-vinda, ${user.nome.split(" ")[0]}` : "Bem-vinda"}</p>
        <h1 className="mt-2 font-display text-[2.1rem] leading-[1.05] text-foreground">
          Seu futuro,<br />
          sua escolha,<br />
          <span className="text-primary">nosso apoio.</span>
        </h1>

        <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-[oklch(0.28_0.12_18)] p-5 text-primary-foreground shadow-soft">
          <div className="max-w-[60%]">
            <p className="text-xs font-medium uppercase tracking-widest opacity-80">Comece agora</p>
            <p className="mt-1 font-display text-lg leading-tight">Descubra a carreira ideal em 5 minutos</p>
            <Link to="/quiz" className="mt-4 inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-primary">
              Fazer Quiz Vocacional <ArrowRight size={14} />
            </Link>
          </div>
          <img src={student} alt="Estudante segurando livros" width={768} height={768}
            className="pointer-events-none absolute -right-6 -bottom-4 h-44 w-44 object-contain" />
        </div>

        <Link to="/search" className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 shadow-card">
          <div>
            <p className="font-display text-base text-foreground">Buscar Faculdades</p>
            <p className="text-xs text-muted-foreground">Mogi, Suzano, Itaquaquecetuba e região</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
            <Compass size={18} />
          </span>
        </Link>
      </section>

      <section className="mt-7 px-5">
        <h2 className="mb-3 font-display text-lg">Acesso rápido</h2>
        <div className="grid grid-cols-4 gap-3">
          {quick.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-card transition active:scale-95">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Icon size={18} />
              </span>
              <span className="text-[11px] font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-7 px-5 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg">Cursos em alta</h2>
          <Link to="/search" className="text-xs font-medium text-primary">Ver tudo</Link>
        </div>
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 [scrollbar-width:none]">
          {[
            { t: "Engenharia de Software", c: "USP Leste" },
            { t: "Nutrição", c: "UMC Mogi" },
            { t: "Psicologia", c: "Braz Cubas" },
          ].map((x) => (
            <div key={x.t} className="min-w-[200px] rounded-2xl border border-border bg-card p-4 shadow-card">
              <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">Bacharelado</span>
              <p className="mt-3 font-display text-base leading-snug">{x.t}</p>
              <p className="mt-1 text-xs text-muted-foreground">{x.c}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex-1" />
      <BottomNav />
    </div>
  );
}
