/* eslint-disable no-unused-vars */
// src/pages/Home.jsx
import { useI18n } from "@/providers/I18nProvider";
import Hero from "@/components/home/Hero";
import TargetAudience from "@/components/home/TargetAudience";
import ProblemsSolution from "@/components/home/ProblemsSolution";
import Why from "@/components/home/Why";
import HowWeWork from "@/components/home/HowWeWork";
import WhatMakesUsDifferent from "@/components/home/WhatMakesUsDifferent";
import ClientsLogos from "@/components/home/ClientsLogos";
import CTASection from "@/components/home/CTASection";
import ProductsIntro from "@/components/home/ProductsIntro";
import ProductShowcase from "@/components/home/ProductShowcase";

// imágenes
import imgHero from "@/assets/heroImg.png";
import imgECommerce from "@/assets/home/e-comerce.png";
import imgWhy from "@/assets/home/why-geshk-image.png";
import imgAuto from "@/assets/autoclient_pic1.png";
import imgSiTaG from "@/assets/home/sitag.png";
import imgInv from "@/assets/home/inventario-basico.png";
import imgASDiogenes from "@/assets/clients/asd.png";
import imgJuventud from "@/assets/clients/jvag.png";
import imgGraphic from "@/assets/clients/gfc.png";

export default function Home() {
  const { t } = useI18n();      // global
  const { t: th } = useI18n("home"); // namespace home

  // Helper to ensure arrays are returned (defensive programming)
  const getArray = (key) => {
    const value = t(key);
    return Array.isArray(value) ? value : [];
  };

  return (
    <section className="overflow-x-hidden">
      <Hero
        title={t("home.hero_title_1")}
        titleSpan={t("home.hero_title_span")}
        desc={t("home.hero_desc")}
        imgSrc={imgHero}
        ctaServices={t("home.cta_services")}
        ctaContact={t("home.cta_contact")}
      />

      <TargetAudience
        title={t("home.target_audience.title")}
        subtitle={t("home.target_audience.subtitle")}
        audiences={getArray("home.target_audience.audiences")}
      />

      <ProblemsSolution
        title={t("home.problems_solution.title")}
        problems={getArray("home.problems_solution.problems")}
      />

      <Why
        title={t("home.why.title")}
        titleSpan={t("home.why.title_span")}
        desc={t("home.why.desc")}
        desc2={t("home.why.desc1")}
        imgSrc={imgWhy}
      />

      <HowWeWork
        title={t("home.how_we_work.title")}
        subtitle={t("home.how_we_work.subtitle")}
        steps={getArray("home.how_we_work.steps")}
      />

      <WhatMakesUsDifferent
        title={t("home.what_makes_different.title")}
        differentiators={getArray("home.what_makes_different.differentiators")}
      />

      <ClientsLogos
        title={t("home.clients_title")}
        logos={[
          { src: imgJuventud, alt: "Juventud Agro" },
          { src: imgGraphic, alt: "GraphicC" },
          { src: imgASDiogenes, alt: "Auto Servicios Diógenes" },
        ]}
      />

      <CTASection
        title={t("home.cta_section.title")}
        subtitle={t("home.cta_section.subtitle")}
        ctaWhatsapp={t("home.cta_section.cta_whatsapp")}
        ctaText={t("home.cta_section.cta_contact")}
      />

      {/* Producto destacado AutoClient (bloque SEO + imagen si lo quieres mantener aparte) */}
      <ProductShowcase
        image={imgAuto}
        title={t("home.ac_title")}
        subtitle={t("home.ac_subtitle")}
        short={t("home.ac_short")}
        long={t("home.ac_description")}
        badges={[{ label: "WEB APP", tone: "info" }, { label: "SaaS", tone: "purple" }]}
        ctaLabel={t("home.ac_cta")}
        href="/services"
      />

      <ProductsIntro
        title={t("home.products_title")}
        subtitle={t("home.products_subtitle")}
      />

      <ProductShowcase
        image={imgSiTaG}
        title="SiTaG"
        subtitle="Trazabilidad Ganadera"
        short={t("home.sitag_desc")}
        long="Gestión de lotes, pesajes, ventas y métricas de producción con enfoque operativo para fincas."
        badges={[{ label: "WEB APP", tone: "info" }, { label: "SaaS", tone: "purple" }]}
        ctaLabel={t("home.products_cta")}
        disabled
        reverse
      />

      <ProductShowcase
        image={imgInv}
        title="Inventario Básico"
        subtitle="Multi-sede"
        short={t("home.inv_desc")}
        long="Transferencias entre bodegas, alertas de stock mínimo y reportes exportables. Ideal para comenzar rápido."
        badges={[{ label: "WEB APP", tone: "info" }, { label: "Multi-sede", tone: "success" }]}
        ctaLabel={t("home.products_cta")}
        disabled
      />

      <CTASection
        title={t("home.cta_section.title")}
        subtitle={t("home.cta_section.subtitle")}
        ctaWhatsapp={t("home.cta_section.cta_whatsapp")}
        ctaText={t("home.cta_section.cta_contact")}
      />
    </section>
  );
}
