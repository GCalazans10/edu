import { createFileRoute } from "@tanstack/react-router";
import { Heart, MapPin, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { getFavorites, removeFavorite, type FavoriteItem } from "@/lib/store";

export const Route = createFileRoute("/favorites")({
  head: () => ({ meta: [{ title: "Favoritos — EduAdapt" }, { name: "description", content: "Cursos e faculdades salvos." }] }),
  component: Favorites,
});

function Favorites() {
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [filter, setFilter] = useState("Todos");

  useEffect(() => {
    setItems(getFavorites());
  }, []);

  const filtered = items.filter((it) => filter === "Todos" || it.type === filter);

  function handleRemove(id: string) {
    removeFavorite(id);
    setItems(getFavorites());
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-5 pt-8">
        <h1 className="font-display text-3xl">Favoritos</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tudo o que você salvou em um só lugar.</p>
        <div className="mt-4 flex gap-2">
          {["Todos", "Cursos", "Faculdades"].map((t) => (
            <button key={t} onClick={() => setFilter(t)} className={`rounded-full border px-4 py-2 text-xs font-medium transition ${filter === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
              {t}
            </button>
          ))}
        </div>
      </header>

      <ul className="mt-5 flex-1 space-y-3 px-5">
        {filtered.length === 0 && (
          <li className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
            <p className="text-sm text-muted-foreground">Nenhum favorito ainda. Explore cursos e salve os que mais gostar!</p>
          </li>
        )}
        {filtered.map((it) => (
          <li key={it.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Heart size={18} fill="currentColor" />
            </span>
            <div className="flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{it.type}</p>
              <p className="font-display text-base leading-tight">{it.title}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin size={11} /> {it.sub}
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-primary">{it.tag}</span>
              </div>
            </div>
            <button onClick={() => handleRemove(it.id)} aria-label="Remover" className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:text-red-500">
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>

      <BottomNav />
    </div>
  );
}
