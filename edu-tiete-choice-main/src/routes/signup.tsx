import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, User, Mail, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Criar conta — EduAdapt" }, { name: "description", content: "Cadastre-se no EduAdapt." }] }),
  component: Signup,
});

function Signup() {
  const { signup, user } = useAuth();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  if (user) {
    navigate({ to: "/" });
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }
    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    const res = signup(nome, email, password);
    if (res.success) navigate({ to: "/" });
    else setError(res.error || "Erro ao cadastrar.");
  }

  return (
    <div className="min-h-dvh px-6 pt-10 pb-10">
      <div className="flex items-center justify-between">
        <Link to="/login" className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-card shadow-card">
          <ArrowLeft size={18} />
        </Link>
        <Logo size="sm" />
        <span className="w-10" />
      </div>

      <div className="mt-8">
        <h1 className="font-display text-3xl leading-tight">Crie sua conta</h1>
        <p className="mt-1 text-sm text-muted-foreground">Comece sua jornada vocacional em poucos passos.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Field icon={User} label="Nome completo" placeholder="Júlia Almeida" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <Field icon={Mail} label="E-mail" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field icon={Lock} label="Senha" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Field icon={Lock} label="Confirmar senha" type="password" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />

        {error && <p className="text-xs text-red-500">{error}</p>}

        <p className="pt-1 text-[11px] text-muted-foreground">
          Ao continuar, você concorda com os Termos de Uso e Política de Privacidade.
        </p>

        <button type="submit" className="mt-2 w-full rounded-2xl bg-primary py-4 text-sm font-semibold text-primary-foreground shadow-soft active:scale-[0.99]">
          Cadastrar
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Já tem conta?{" "}
        <Link to="/login" className="font-semibold text-primary">Entrar</Link>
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
