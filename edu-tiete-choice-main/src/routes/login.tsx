import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, BookOpen, Compass } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar — EduAdapt" }, { name: "description", content: "Acesse sua conta EduAdapt." }] }),
  component: Login,
});

function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) {
    navigate({ to: "/" });
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = login(email, password);
    if (res.success) navigate({ to: "/" });
    else setError(res.error || "Erro ao entrar.");
  }

  return (
    <div className="relative min-h-dvh overflow-hidden px-6 pt-14 pb-10">
      <BookOpen className="pointer-events-none absolute -top-6 -left-4 text-primary/5" size={180} />
      <Compass className="pointer-events-none absolute -bottom-10 -right-6 text-primary/5" size={200} />

      <div className="flex flex-col items-center">
        <Logo size="lg" />
        <p className="mt-3 text-center text-sm text-muted-foreground">Bem-vindo de volta. Seu futuro continua aqui.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-4">
        <Field icon={Mail} type="email" placeholder="seu@email.com" label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field icon={Lock} type="password" placeholder="••••••••" label="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="text-xs text-red-500">{error}</p>}

        <div className="flex justify-end">
          <button type="button" className="text-xs font-medium text-primary">Esqueci minha senha</button>
        </div>

        <button type="submit" className="w-full rounded-2xl bg-primary py-4 text-sm font-semibold text-primary-foreground shadow-soft transition active:scale-[0.99]">
          Entrar
        </button>

        <div className="flex items-center gap-3 py-2">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground">ou</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <button type="button" onClick={() => { setError("Google não configurado nesta versão."); }} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border bg-card py-3.5 text-sm font-medium shadow-card">
          <GoogleIcon /> Entrar com Google
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Não tem conta?{" "}
        <Link to="/signup" className="font-semibold text-primary">Criar conta</Link>
      </p>
    </div>
  );
}

function Field({ icon: Icon, label, value, onChange, ...rest }: { icon: React.ComponentType<{size?:number}>; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-foreground/70">{label}</span>
      <span className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
        <Icon size={16} />
        <input {...rest} value={value} onChange={onChange} className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/60" />
      </span>
    </label>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.2-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.4 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.8 0 19.5-8.7 19.5-19.5 0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.4 29.1 4.5 24 4.5 16.3 4.5 9.7 8.8 6.3 14.7z"/><path fill="#4CAF50" d="M24 43.5c5 0 9.6-1.9 13-5l-6-5.1c-2 1.4-4.5 2.2-7 2.2-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.6 39.1 16.2 43.5 24 43.5z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.4 4.3-4.3 5.6l6 5.1C40.9 35.2 43.5 30 43.5 24c0-1.2-.1-2.3-.4-3.5z"/></svg>
  );
}
