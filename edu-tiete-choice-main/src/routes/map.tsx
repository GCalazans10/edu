import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Navigation } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Mapa — EduAdapt" }, { name: "description", content: "Faculdades próximas no mapa." }] }),
  component: MapPage,
});

const pins = [
  { name: "UMC Mogi", distance: "2,1 km", top: "30%", left: "40%" },
  { name: "Braz Cubas", distance: "3,4 km", top: "55%", left: "55%" },
  { name: "FATEC Mogi", distance: "4,7 km", top: "42%", left: "22%" },
];

function MapPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-5 pt-8">
        <h1 className="font-display text-3xl">Perto de você</h1>
        <p className="mt-1 text-sm text-muted-foreground">Faculdades próximas em Mogi das Cruzes.</p>
      </header>

      <div className="relative mx-5 mt-5 aspect-[3/4] overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        {/* Stylized map */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.93_0.012_60),transparent_50%),radial-gradient(circle_at_70%_70%,oklch(0.9_0.03_25/.4),transparent_45%)]" />
        <svg className="absolute inset-0 h-full w-full text-primary/10" viewBox="0 0 400 500" fill="none">
          <path d="M-10 120 Q120 60 220 180 T420 220" stroke="currentColor" strokeWidth="40" />
          <path d="M-10 320 Q160 260 260 380 T420 360" stroke="currentColor" strokeWidth="30" />
          <path d="M80 -10 Q140 200 60 320 T120 520" stroke="currentColor" strokeWidth="20" />
        </svg>

        {pins.map((p, i) => (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ top: p.top, left: p.left }}>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft ring-4 ring-background">
              <MapPin size={16} fill="currentColor" />
            </div>
          </div>
        ))}

        <div className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-2xl bg-background shadow-card">
          <Navigation size={16} className="text-primary" />
        </div>
      </div>

      <section className="mt-4 flex-1 px-5">
        <h2 className="mb-3 font-display text-base">Instituições próximas</h2>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {pins.map((p) => (
            <div key={p.name} className="min-w-[220px] rounded-2xl border border-border bg-card p-4 shadow-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin size={12} className="text-primary" /> {p.distance}
              </div>
              <p className="mt-2 font-display text-base">{p.name}</p>
              <button className="mt-3 w-full rounded-full bg-primary py-2 text-xs font-semibold text-primary-foreground">Ver cursos</button>
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
