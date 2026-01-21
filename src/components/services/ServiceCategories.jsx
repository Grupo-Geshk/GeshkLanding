// src/components/services/ServiceCategories.jsx
import { Marquee } from "@/components/magicui/marquee";
import ServiceCardCompact from "./ServiceCardCompact";
import {
  Boxes,
  Code2,
  ShoppingCart,
  CloudCog,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const iconBySlug = {
  "saas": Boxes,
  "custom-dev": Code2,
  "ecommerce": ShoppingCart,
  "cloud-devops": CloudCog,
  "data-dash": BarChart3,
  "care": ShieldCheck,
};

export default function ServiceCategories({ hero, categories }) {
  return (
    <section className="mt-16 md:flex block">
      {/* Texto lateral */}
      <div className="md:w-[50%] md:text-start text-center justify-center flex flex-col mt-8 relative">
        <h1 className="text-4xl font-extrabold">{hero.service}</h1>
        <p className="text-[hsl(var(--muted-foreground))] md:w-4/5 md:text-lg text-sm mt-4">
          {hero.servicedesc}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:justify-start text-sm">
          <span className="rounded-full border border-[hsl(var(--border))] px-4 py-1">{hero.feature1}</span>
          <span className="rounded-full border border-[hsl(var(--border))] px-4 py-1">{hero.feature2}</span>
          <span className="rounded-full border border-[hsl(var(--border))] px-4 py-1">{hero.feature3}</span>
          <span className="rounded-full border border-[hsl(var(--border))] px-4 py-1">Etc.</span>
        </div>
      </div>

      {/* Grid con efecto 3D en md+ y fallback 2D en móvil */}
      <div className="md:w-[50%] mt-8">
        {/* Mobile 2D (dos carriles como en Services.jsx) */}
        <div className="md:hidden relative overflow-hidden isolate">
          {(() => {
            const half = Math.ceil(categories.length / 2);
            const firstRow = categories.slice(0, half);
            const secondRow = categories.slice(half);

            return (
              <div className="relative flex w-full flex-col items-center justify-center">
                {/* Contenido bajo los fades */}
                <div className="relative z-0">
                  <Marquee pauseOnHover className="gap-4" style={{ "--duration": "22s" }}>
                    {firstRow.map((s) => {
                      const Icon = iconBySlug[s.slug];
                      return (
                        <div key={s.slug} className="w-72">
                          <ServiceCardCompact
                            title={s.title}
                            desc={s.desc}
                            href={`/services/${s.slug}`}
                            Icon={Icon}
                          />
                        </div>
                      );
                    })}
                  </Marquee>

                  <Marquee reverse pauseOnHover className="mt-4 gap-4" style={{ "--duration": "22s" }}>
                    {secondRow.map((s) => {
                      const Icon = iconBySlug[s.slug];
                      return (
                        <div key={s.slug} className="w-72">
                          <ServiceCardCompact
                            title={s.title}
                            desc={s.desc}
                            href={`/services/${s.slug}`}
                            Icon={Icon}
                          />
                        </div>
                      );
                    })}
                  </Marquee>
                </div>

                {/* Fades laterales por encima */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 z-10 bg-gradient-to-r from-[hsl(var(--background))] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 z-10 bg-gradient-to-l from-[hsl(var(--background))] to-transparent" />
              </div>
            );
          })()}
        </div>

        {/* Desktop 3D (cuatro columnas verticales) */}
        <div className="hidden md:block relative">
          {(() => {
            // Balancear categorías en 4 columnas
            const colSize = Math.ceil(categories.length / 4);
            const col1 = categories.slice(0, colSize);
            const col2 = categories.slice(colSize, colSize * 2);
            const col3 = categories.slice(colSize * 2, colSize * 3);
            const col4 = categories.slice(colSize * 3);

            const Col = ({ data, reverse, duration }) => (
              <Marquee
                vertical
                pauseOnHover
                reverse={reverse}
                className="gap-4"
                /* duration via CSS var para evitar purge issues */
                style={{ "--duration": `${duration}s` }}
              >
                {data.map((s) => {
                  const Icon = iconBySlug[s.slug];
                  return (
                    <div key={s.slug} className="w-44 sm:w-44 md:w-44 lg:w-44 xl:w-44">
                      <ServiceCardCompact
                        title={s.title}
                        desc={s.desc}
                        href={`/services/${s.slug}`}
                        Icon={Icon}
                      />
                    </div>
                  );
                })}
              </Marquee>
            );

            return (
              <div className="relative mx-auto flex h-[28rem] w-full max-w-xl items-center justify-center overflow-hidden [perspective:800px]">
                <div
                  className="flex flex-row items-center gap-4 will-change-transform"
                  style={{
                    transform:
                      "translateX(-80px) translateY(0px) translateZ(-140px) rotateX(18deg) rotateY(-12deg) rotateZ(12deg)",
                  }}
                >
                  <Col data={col1} duration={18} />
                  <Col data={col2} reverse duration={20} />
                  <Col data={col3} duration={22} />
                  <Col data={col4} duration={19} />
                </div>

                {/* Fades para profundidad y cortes limpios */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[hsl(var(--background))]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[hsl(var(--background))]" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[hsl(var(--background))]" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-[hsl(var(--background))]" />
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
