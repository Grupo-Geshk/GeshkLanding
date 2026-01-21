// src/components/services/ServicesHero.jsx
import { Link } from "react-router-dom";

export default function ServicesHero({ hero, t }) {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
        {t("services.hero.title")}
      </h1>
      <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))]">
        {t("services.hero.subtitle")}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/contact"
          className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--primary))] px-6 py-3 text-[hsl(var(--primary-foreground))] shadow hover:opacity-90"
        >
          {t("services.hero.cta_contact")}
        </Link>
        <Link
          to="/projects"
          className="rounded-full border border-[hsl(var(--border))] px-6 py-3 hover:bg-[hsl(var(--accent))]/40"
        >
          {t("services.hero.cta_projects")}
        </Link>
      </div>
    </section>
  );
}
