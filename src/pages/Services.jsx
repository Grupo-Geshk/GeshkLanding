// src/pages/Services.jsx
import { Link } from "react-router-dom";
import { useI18n } from "@/providers/I18nProvider";

import ServicesHero from "@/components/services/ServicesHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import MethodRail from "@/components/services/MethodRail";
import ServiceValue from "@/components/services/ServiceValue";

export default function Services() {
  const { t } = useI18n();

  const hero = t("services.hero");
  const categories = t("services.categories");
  const method = t("services.method");
  const value = t("services.value");
  const cta = t("services.cta");

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <ServicesHero hero={hero} t={t} />
      <ServiceCategories hero={hero} categories={categories} />
      <MethodRail method={method} />
      <ServiceValue value={value} />

      {/* CTA FINAL */}
      <section className="mt-16 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 text-center">
        <h3 className="text-xl font-bold">{cta.title}</h3>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">{cta.subtitle}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--primary))] px-6 py-3 text-[hsl(var(--primary-foreground))] shadow hover:opacity-90"
          >
            {cta.contact}
          </Link>
          <Link
            to="/services"
            className="rounded-full border border-[hsl(var(--border))] px-6 py-3 hover:bg-[hsl(var(--accent))]/40"
          >
            {cta.services}
          </Link>
        </div>
      </section>
    </div>
  );
}
