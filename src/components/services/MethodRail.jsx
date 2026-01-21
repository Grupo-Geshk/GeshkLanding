// src/components/services/MethodRail.jsx
import { Search, PenTool, Code2, Rocket, LineChart } from "lucide-react";
import { Marquee } from "@/components/magicui/marquee";
import { cn } from "@/lib/utils";

const stepIcons = { discover: Search, design: PenTool, build: Code2, launch: Rocket, evolve: LineChart };

function pickUnsplashFor(title = "") {
  const t = title.toLowerCase();
  if (t.includes("discover") || t.includes("descubrir"))
    return "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1470&auto=format&fit=crop";
  if (t.includes("design") || t.includes("diseñar"))
    return "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?q=80&w=1470&auto=format&fit=crop";
  if (t.includes("build") || t.includes("construir"))
    return "https://images.unsplash.com/photo-1737408011230-995d7a7aca1b?q=80&w=1470&auto=format&fit=crop";
  if (t.includes("launch") || t.includes("lanzar"))
    return "https://images.unsplash.com/photo-1630091003936-aea522c1e8c3?q=80&w=1170&auto=format&fit=crop";
  return "https://images.unsplash.com/photo-1753715613392-c708c671b3dd?q=80&w=1331&auto=format&fit=crop";
}

function StepCard({ step, index }) {
  const img = pickUnsplashFor(step.title);
  const Icon = stepIcons[step.k] || Search;
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border",
        "border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm",
        "transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
      )}
    >
      <div className="relative">
        <img src={img} alt={step.title} className="h-40 w-full object-cover" loading="lazy" decoding="async" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 to-black/20" />
      </div>
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--background))]">
          <Icon className="h-4 w-4 text-[hsl(var(--foreground))]" />
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Paso {index}</span>
            <h3 className="text-base font-semibold">{step.title}</h3>
          </div>
          <p className="mt-1 line-clamp-3 text-sm text-[hsl(var(--muted-foreground))]">{step.desc}</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent group-hover:ring-[hsl(var(--border))]/70" />
    </article>
  );
}

export default function MethodRail({ method }) {
  return (
    <section className="mt-16">
      <header className="text-center md:text-left">
        <h2 className="text-2xl font-extrabold">{method.title}</h2>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">
          {method.subtitle || "De idea a producción en 5 pasos con entregables y tiempos claros."}
        </p>
      </header>

      <div
        className="relative mt-6 overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]/60
                   [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-[hsl(var(--border))]/60" />
        <Marquee pauseOnHover className="[--duration:46s] gap-6 py-5">
          {[...method.steps, ...method.steps].map((st, i) => (
            <div key={`${st.k}-${i}`} className="w-[21rem] sm:w-[23rem]">
              <StepCard index={(i % method.steps.length) + 1} step={st} />
            </div>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[hsl(var(--background))] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[hsl(var(--background))] to-transparent" />
      </div>
    </section>
  );
}
