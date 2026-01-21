import { useI18n } from "@/providers/I18nProvider";
import { Link } from "react-router-dom";
import { ArcTimeline } from "@/components/magicui/arc-timeline";
import { Meteors } from "@/components/magicui/meteors";
import AnimatedListCards from "@/components/ui/AnimatedListCards";
import { AnimatedList } from "@/components/magicui/animated-list";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { BorderBeam } from "@/components/magicui/border-beam";
import { AuroraText } from "@/components/magicui/aurora-text";
import { Highlighter } from "@/components/magicui/highlighter";
import {
  RocketIcon,
  GearIcon,
  LightningBoltIcon,
  LayersIcon,
} from "@radix-ui/react-icons";

import imgCore from "@/assets/core.webp";
import imgAuto from "@/assets/autoclient.webp";
import imgGuardian from "@/assets/guardian.webp";
import imgJuventudAgro from "@/assets/juventud_agro.webp";

export default function About() {
  const { t } = useI18n();

  // Mapea tu i18n a las cards del grid
  const features = [
    {
      Icon: LayersIcon,
      name: t("about.projects.core.title"),
      description: t("about.projects.core.desc"),
      href: "/projects/geshk-core",
      cta: t("about.hero.cta"),
      background: (
        <FeatureBg src={imgCore} alt={t("about.projects.core.alt")} />
      ),
      className: "col-span-3 lg:col-span-1",
    },
    {
      Icon: RocketIcon,
      name: t("about.projects.autoclient.title"),
      description: t("about.projects.autoclient.desc"),
      href: "/projects/autoclient",
      cta: t("about.hero.cta"),
      background: (
        <FeatureBg src={imgAuto} alt={t("about.projects.autoclient.alt")} />
      ),
      className: "col-span-3 lg:col-span-2",
    },
    {
      Icon: GearIcon,
      name: t("about.projects.guardian.title"),
      description: t("about.projects.guardian.desc"),
      href: "/projects/guardian",
      cta: t("about.hero.cta"),
      background: (
        <FeatureBg src={imgGuardian} alt={t("about.projects.guardian.alt")} />
      ),
      className: "col-span-3 lg:col-span-2",
    },

    {
      Icon: LightningBoltIcon,
      name: t("about.projects.juventud_agro.title"),
      description: t("about.projects.juventud_agro.desc"),
      href: "/projects/juventud_agro",
      cta: t("about.hero.cta"),
      background: (
        <FeatureBg
          src={imgJuventudAgro}
          alt={t("about.projects.juventud_agro.alt")}
        />
      ),
      className: "col-span-3 lg:col-span-1",
    },
  ];

  const timelineItems = t("about.timeline.items");

  // Mapear los datos de i18n al formato que ArcTimeline necesita
  const arcData = timelineItems.map((item, index) => ({
    time: item.q,
    steps: [
      {
        icon: <span>⭐</span>, // Puedes personalizar según el index si quieres íconos distintos
        content: `${item.title} — ${item.desc}`,
      },
    ],
  }));

  const services = t("about.what.services");

  // Opcional: mapea tus servicios a cards con colores/íconos
  const serviceItems = (services || []).map((s, i) => ({
    name: s,
    description: "GESHK",
    time: i === 0 ? "Now" : `${i * 3}m ago`,
    icon: ["🧩", "🛒", "📊", "☁️", "🛡️"][i % 5],
    color: ["#1E86FF", "#00C9A7", "#FFB800", "#8B5CF6", "#FF3D71"][i % 5],
  }));
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      {/* ===== Hero / Intro ===== */}
      <section id="intro" className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          About <AuroraText className="inline-block">GESHK</AuroraText>
        </h1>

        <p className="mt-3 text-lg text-[hsl(var(--muted-foreground))]">
          {t("about.hero.tagline")}
        </p>
        <p className="mt-4 text-base md:text-lg">{t("about.hero.intro")}</p>

        <div className="mt-8 flex justify-center gap-3">
          {/* Future Button */}
        </div>
      </section>

      {/* ===== Qué hacemos + Lista animada ===== */}
      <section
        id="what"
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 my-5"
      >
        <div>
          <h2 className="text-2xl font-extrabold md:text-4xl">
            {t("about.what.title")}
          </h2>
          <p className="mt-3 text-[hsl(var(--muted-foreground))] md:text-lg text-sm">
            {t("about.what.paragraph")}
          </p>
          <div className="mt-6 flex gap-3">
            <InteractiveHoverButton as={Link} to="/contact">
              {t("about.cta.talk")}
            </InteractiveHoverButton>
            <InteractiveHoverButton as={Link} to="/services" variant="soft">
              {t("home.cta_services")}
            </InteractiveHoverButton>
          </div>
        </div>
        <div>
          <AnimatedListCards items={serviceItems} />
        </div>
      </section>
      
      {/* Divider */}
      <div className="my-12 h-px w-full bg-[hsl(var(--border))]/60" />
      {/* ===== Proyectos (Bento) ===== */}
      <section
        id="projects"
        className="mx-auto max-w-6xl md:flex gap-2 items-center justify-center"
      >
        <header className="mb-6  md:text-left">
          <Highlighter
            action="highlight"
            color="#FF9800"
            animationDuration={300}
          >
            <h2 className="text-2xl font-bold md:text-3xl">
              {t("about.us.title") /* Titulo */}
            </h2>
          </Highlighter>
          <p className="mx-auto mt-2 max-w-3xl text-[hsl(var(--muted-foreground))]">
            {/* Sub en claro: qué ve el usuario */}
            {t("about.us.desc")}
          </p>
          <p className="mx-auto mt-2 max-w-3xl text-[hsl(var(--muted-foreground))]">
            {/* Sub en claro: qué ve el usuario */}
            {t("about.us.desc1")}
          </p>
          <p className="mx-auto mt-2 max-w-3xl text-[hsl(var(--muted-foreground))]">
            {/* Sub en claro: qué ve el usuario */}
            {t("about.us.desc2")}
          </p>
        </header>

        <BentoGrid className="gap-2 sm:gap-3 auto-rows-[20rem] md:auto-rows-[13rem] lg:auto-rows-[14rem]">
          {features.map((f) => (
            <BentoCard key={f.name} {...f} />
          ))}
        </BentoGrid>
      </section>

      {/* Divider */}
      <div className="my-12 h-px w-full bg-[hsl(var(--border))]/60" />

      {/* ===== Timeline (Nuestra historia) ===== */}
      <section id="timeline" className="mx-auto max-w-5xl ">
        <header className="mb-6 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            {t("about.timeline.title") || "Nuestra historia"}
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-[hsl(var(--muted-foreground))]">
            {t("about.timeline.subtitle") ||
              "Hitos que reflejan capacidades reales: de prototipos a despliegues en producción."}
          </p>
        </header>
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
          <BorderBeam
            duration={10}
            delay={0.1}
            size={400}
            borderWidth={1}
            className="from-transparent via-blue-500 to-transparent"
          />
          <ArcTimeline data={arcData} />
        </div>
        <p className="mx-auto mt-2 max-w-3xl text-center md:text-left text-sm font-light text-[hsl(var(--muted-foreground))]">
          {t("about.timeline.subtitle") ||
            "Hitos que reflejan capacidades reales: de prototipos a despliegues en producción."}
        </p>
      </section>

      {/* Divider */}
      <div className="my-12 h-px w-full bg-[hsl(var(--border))]/60" />

      {/* ===== Misión & Visión ===== */}
      <section
        id="mv"
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2"
      >
        {/* Misión */}
        <div className="relative overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
          <Meteors />
          <h3 className="text-4xl font-bold">{t("about.mv.missionTitle")}</h3>
          <p className="mt-2 text-[hsl(var(--muted-foreground))] md:text-lg text-sm">
            {t("about.mv.mission")}
          </p>
        </div>
        {/* Visión */}
        <div className="relative overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
          <Meteors />
          <h3 className="text-4xl font-bold">{t("about.mv.visionTitle")}</h3>
          <p className="mt-2 text-[hsl(var(--muted-foreground))] md:text-lg text-sm">
            {t("about.mv.vision")}
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="my-12 h-px w-full bg-[hsl(var(--border))]/60" />

      {/* ===== CTA final ===== 
      <section id="cta-final" className="mx-auto mt-16 max-w-4xl text-center">
        <h2 className="text-2xl font-bold md:text-3xl">
          {t("about.cta.title") || "¿Listo para conocernos mejor?"}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-[hsl(var(--muted-foreground))]">
          {t("about.cta.subtitle") ||
            "Agenda una llamada de 20 minutos o escríbenos. Respondemos en menos de 24 horas."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <InteractiveHoverButton as={Link} to="/contact">
            {t("about.cta.talk")}
          </InteractiveHoverButton>
          <InteractiveHoverButton as={Link} to="/services" variant="soft">
            {t("home.cta_services")}
          </InteractiveHoverButton>
        </div>
      </section>*/}
    </div>
  );
}

function FeatureBg({ src, alt }) {
  if (!src) return null;
  // Puedes servir AVIF/WEBP si los tienes; si no, deja solo <img>.
  return (
    <picture>
      {/* <source type="image/avif" srcSet={src.replace(/\.(jpg|png|webp)$/i,'-lg.avif')} /> */}
      {/* <source type="image/webp" srcSet={src.replace(/\.(jpg|png)$/i,'-lg.webp')} /> */}
      <img
        src={src}
        alt={alt || ""}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
