// src/components/home/ProductShowcase.jsx
import Badge from "./Badge";

export default function ProductShowcase({
  image,
  title,
  subtitle,
  short,
  long,
  badges = [],
  ctaLabel = "Ver más",
  href = "#",
  disabled = false,
  reverse = false,
}) {
  return (
    <section className="relative py-16">
      <div className={`container mx-auto grid gap-10 px-4 md:grid-cols-2 md:items-center ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
        <div>
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 shadow-lg">
            <img src={image} alt={title} className="w-full rounded-xl object-cover" loading="lazy" />
          </div>
        </div>

        <div>
          <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {title}{" "}
            {subtitle && (
              <span className="bg-gradient-to-r from-purple-500 to-orange-400 bg-clip-text text-transparent">{subtitle}</span>
            )}
          </h3>

          {short && <p className="text-md text-[hsl(var(--muted-foreground))]">{short}</p>}

          {long && <p className="mt-4 text-[hsl(var(--muted-foreground))] leading-relaxed">{long}</p>}

          {badges.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {badges.map((b, i) => (
                <Badge key={i} label={b.label} tone={b.tone} />
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {disabled ? (
              <button
                type="button"
                aria-disabled="true"
                title="Demo pronto"
                className="rounded-xl border border-dashed border-[hsl(var(--border))] px-5 py-3 text-sm text-[hsl(var(--muted-foreground))] cursor-not-allowed opacity-60"
              >
                {ctaLabel}
              </button>
            ) : (
              <a
                href={href}
                className="px-5 py-3 rounded-xl bg-purple-600 text-white font-medium shadow hover:bg-purple-700 transition inline-flex items-center gap-2"
              >
                {ctaLabel}
                <svg width="16" height="16" viewBox="0 0 24 24" className="opacity-90" aria-hidden="true">
                  <path fill="currentColor" d="M13 5l7 7l-7 7v-4H4v-6h9V5z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
