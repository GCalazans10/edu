import { createFileRoute } from "@tanstack/react-router";
import { Search, Send } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chat — EduAdapt" }, { name: "description", content: "Converse com outros estudantes." }] }),
  component: ChatPage,
});

const contacts = [
  { name: "Marina Lopes", msg: "Você fez o quiz?", time: "agora", unread: 2 },
  { name: "Lucas Pereira", msg: "Vi um curso ótimo na FATEC", time: "12m" },
  { name: "Ana Beatriz", msg: "Bora marcar a visita?", time: "1h", unread: 1 },
];

const messages = [
  { me: false, text: "Oi Júlia! Tudo bem?" },
  { me: true, text: "Tudo sim! Acabei de fazer o quiz 😄" },
  { me: false, text: "E aí, deu o que você esperava?" },
  { me: true, text: "Nutrição apareceu primeiro! Curti muito." },
];

function ChatPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-5 pt-8">
        <h1 className="font-display text-3xl">Conversas</h1>
        <label className="mt-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-card">
          <Search size={16} />
          <input placeholder="Buscar estudante" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </header>

      <ul className="mt-4 px-5">
        {contacts.map((c) => (
          <li key={c.name} className="flex items-center gap-3 border-b border-border/60 py-3 last:border-0">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 font-display text-primary">
              {c.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{c.name}</p>
                <span className="text-[11px] text-muted-foreground">{c.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="truncate text-xs text-muted-foreground">{c.msg}</p>
                {c.unread && <span className="ml-2 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">{c.unread}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-6 px-5">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Conversa com Marina</p>
        <div className="space-y-2 rounded-3xl border border-border bg-card p-4 shadow-card">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[78%] rounded-2xl px-4 py-2 text-sm ${
                m.me ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-secondary text-foreground"
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          <div className="mt-3 flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2">
            <input placeholder="Mensagem" className="w-full bg-transparent text-sm outline-none" />
            <button className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <Send size={14} />
            </button>
          </div>
        </div>
      </section>

      <div className="flex-1" />
      <BottomNav />
    </div>
  );
}
