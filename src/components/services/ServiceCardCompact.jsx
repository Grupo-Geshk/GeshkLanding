// src/components/services/ServiceCardCompact.jsx
import { Link } from "react-router-dom";

export default function ServiceCardCompact({ title, desc, href, Icon }) {
  return (
    <article
      className="group relative flex flex-col items-center gap-1 rounded-xl border border-[hsl(var(--border))]
                 bg-[hsl(var(--card))] px-3 py-2.5 shadow-sm hover:bg-[hsl(var(--accent))]/30 select-none"
    >
      <section className="flex w-full items-center gap-2">
        {/* Icono */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))]">
          {Icon ? (
            <Icon className="h-4 w-4 text-[hsl(var(--foreground))]" />
          ) : (
            <span className="text-sm font-semibold">★</span>
          )}
        </div>
        <h3 className="text-[13px] font-semibold leading-tight ">
          {title}
        </h3>
      </section>

      {/* Texto (ahora siempre tiene espacio) */}
      <div className="">
        <p className="mt-0.5 text-[11px] leading-snug text-[hsl(var(--muted-foreground))] line-clamp-2">
          {desc}
        </p>
      </div>

      {/* Acción: en tarjetas estrechas mostramos solo chevron; en anchas, el botón */}
      <Link
        to={href}
        className="hidden sm:inline-flex shrink-0 rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-xs hover:bg-[hsl(var(--accent))]/40"
      >
        Más info
      </Link>

      {/* Chevron visible cuando el botón está oculto (sm:hidden) */}
      <Link
        to={href}
        aria-label="Más info"
        className="sm:hidden shrink-0 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className="rtl:rotate-180"
        >
          <path fill="currentColor" d="m13 5 7 7-7 7v-4H4v-6h9V5Z" />
        </svg>
      </Link>
    </article>
  );
}
