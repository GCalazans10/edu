import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, Heart, MapPin } from "lucide-react";
import { useState, useMemo } from "react";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/lib/auth-context";
import { addFavorite, removeFavorite, isFavorite } from "@/lib/store";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Faculdades — EduAdapt" }, { name: "description", content: "Busque faculdades no Alto Tietê." }] }),
  component: SearchPage,
});

const cities = ["Todas", "Mogi", "Suzano", "Itaquá", "Poá"];
const modes = ["Todas", "Presencial", "Híbrido", "EAD"];

const allResults = [
  { id: "1", name: "Universidade de Mogi das Cruzes", course: "Nutrição", mode: "Presencial", city: "Mogi", area: "Saúde" },
  { id: "2", name: "Braz Cubas", course: "Psicologia", mode: "Híbrido", city: "Mogi", area: "Humanas" },
  { id: "3", name: "FATEC Mogi", course: "Análise de Sistemas", mode: "Presencial", city: "Mogi", area: "Tecnologia" },
  { id: "4", name: "Unisuz", course: "Engenharia Civil", mode: "Presencial", city: "Suzano", area: "Exatas" },
  { id: "5", name: "UMC Mogi", course: "Medicina Veterinária", mode: "Presencial", city: "Mogi", area: "Saúde" },
  { id: "6", name: "FATEC Suzano", course: "Logística", mode: "Presencial", city: "Suzano", area: "Negócios" },
  { id: "7", name: "Etec de Itaquaquecetuba", course: "Administração", mode: "EAD", city: "Itaquá", area: "Negócios" },
  { id: "8", name: "Unip Mogi", course: "Direito", mode: "Presencial", city: "Mogi", area: "Humanas" },
];

function SearchPage() {
  const { user } = useAuth();
  const [city, setCity] = useState("Todas");
  const [mode, setMode] = useState("Todas");
  const [query, setQuery] = useState("");
  const [favState, setFavState] = useState<Record<string, boolean>>({});

  const results = useMemo(() => {
    return allResults.filter((r) => {
      if (city !== "Todas" && r.city !== city) return false;
      if (mode !== "Todas" && r.mode !== mode) return false;
      if (query) {
        const q = query.toLowerCase();
        return r.course.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
      }
      return true;
    });
  }, [city, mode, query]);

  function toggleFav(r: typeof allResults[0]) {
    if (!user) return;
    if (isFavorite(r.id)) {
      removeFavorite(r.id);
    } else {
      addFavorite({ id: r.id, type: "Curso", title: r.course, sub: r.name, tag: r.mode });
    }
    setFavState((prev) => ({ ...prev, [r.id]: isFavorite(r.id) }));
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-5 pt-8">
        <h1 className="font-display text-3xl">Faculdades</h1>
        <p className="mt-1 text-sm text-muted-foreground">Encontre instituições no Alto Tietê.</p>

        <div className="mt-5 flex items-center gap-2">
          <label className="flex flex-1 items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-card focus-within:border-primary">
            <Search size={16} />
            <input placeholder="Curso, faculdade ou cidade" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/60" />
          </label>
          <button className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        <Chips label="Cidade" values={cities} active={city} onChange={setCity} />
        <Chips label="Modalidade" values={modes} active={mode} onChange={setMode} />
      </header>

      <section className="mt-5 flex-1 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base">{results.length} resultados</h2>
          <button className="text-xs font-medium text-primary">Mais relevantes</button>
        </div>
        <ul className="space-y-3">
          {results.map((r) => {
            const liked = isFavorite(r.id);
            return (
              <li key={r.id} className="rounded-2xl border border-border bg-card p-4 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base leading-snug">{r.course}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{r.name}</p>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1"><MapPin size={11} />{r.city}</span>
                      <span className="rounded-full bg-primary/10 px-2 py-1 font-semibold text-primary">{r.mode}</span>
                    </div>
                  </div>
                  <button onClick={() => toggleFav(r)} aria-label="Favoritar" className={`grid h-9 w-9 place-items-center rounded-full border transition ${liked ? "border-primary bg-primary text-primary-foreground" : "border-border text-primary"}`}>
                    <Heart size={16} fill={liked ? "currentColor" : "none"} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <BottomNav />
    </div>
  );
}

function Chips({ label, values, active, onChange }: { label: string; values: string[]; active: string; onChange: (v: string) => void }) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
        {values.map((v) => (
          <button key={v} onClick={() => onChange(v)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition ${
              active === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"
            }`}>
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
