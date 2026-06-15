import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Compass, MapPin, MessageCircle, Heart } from "lucide-react";

const items = [
  { to: "/", label: "Início", icon: Home },
  { to: "/search", label: "Faculdades", icon: Compass },
  { to: "/map", label: "Mapa", icon: MapPin },
  { to: "/chat", label: "Chat", icon: MessageCircle },
  { to: "/favorites", label: "Favoritos", icon: Heart },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-30 mt-8 border-t border-border bg-background/85 backdrop-blur-xl">
      <ul className="mx-auto flex max-w-md items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ to, label, icon: Icon }) => {
          const active = path === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={`flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[10px] font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-2xl transition-all ${active ? "bg-primary text-primary-foreground shadow-soft" : ""}`}>
                  <Icon className="h-4.5 w-4.5" size={18} />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
