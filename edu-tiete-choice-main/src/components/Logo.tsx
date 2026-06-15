import { GraduationCap } from "lucide-react";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const s = size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-2xl";
  return (
    <div className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
        <GraduationCap size={18} />
      </span>
      <span className={`font-display font-bold tracking-tight text-primary ${s}`}>
        Edu<span className="text-foreground">Adapt</span>
      </span>
    </div>
  );
}
