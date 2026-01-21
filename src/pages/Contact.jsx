import { useI18n } from "@/providers/I18nProvider";
import { Link } from "react-router-dom";
import { MapPin, Clock, Mail, Phone, ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  const { t } = useI18n();
  const office = t("contact.primaryOffice");
  const map = t("contact.map");
  const social = t("contact.social");

  const socials = (social?.items || []).map((s) => ({
    ...s,
    Icon: s.k === "github" ? Github : s.k === "linkedin" ? Linkedin : s.k === "x" ? Twitter : ArrowRight
  }));

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          {t("contact.hero.title")}
        </h1>
        <p className="mt-3 text-lg text-[hsl(var(--muted-foreground))]">
          {t("contact.hero.tagline")}
        </p>
        <div className="mt-6 flex justify-center">
          <InteractiveHoverButton as={Link} to={t("contact.cta.whatsappHref")} target="_blank" rel="noopener noreferrer">
            {t("contact.cta.whatsapp")}
          </InteractiveHoverButton>
        </div>
      </section>

      {/* Layout principal en flex */}
      <section className="flex flex-col lg:flex-row gap-8">
        {/* Columna izquierda */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Info oficina */}
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
            <h2 className="text-xl font-bold">{office?.title}</h2>
            <ul className="mt-4 space-y-3 text-[hsl(var(--muted-foreground))]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[hsl(var(--foreground))]" />
                <span className="leading-snug">
                  {(office?.address || []).map((l, i) => (
                    <span key={i} className="block">{l}</span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[hsl(var(--foreground))]" />
                <span>{office?.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[hsl(var(--foreground))]" />
                <a className="underline-offset-4 hover:underline" href={`tel:${(office?.phone || "").replace(/\s/g,"")}`}>
                  {office?.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[hsl(var(--foreground))]" />
                <a className="underline-offset-4 hover:underline" href={`mailto:${office?.email}`}>
                  {office?.email}
                </a>
              </li>
            </ul>

            {/* Redes */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold tracking-wide text-[hsl(var(--muted-foreground))]">
                {social?.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.k}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-1.5 text-sm transition hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]"
                  >
                    <s.Icon className="h-4 w-4" />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
            <div className="flex items-center justify-between p-4">
              <h2 className="text-base font-semibold">{map?.title}</h2>
              <a
                href={t("contact.cta.whatsappHref")}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-sm hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]"
              >
                {t("contact.cta.whatsapp")} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="h-[320px] w-full md:h-[420px]">
              <iframe
                title="GESHK map"
                src={map?.src}
                loading="lazy"
                allowFullScreen
                className="h-full w-full rounded-b-2xl"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Columna derecha: Formulario */}
        <div className="flex-1">
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-md">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
