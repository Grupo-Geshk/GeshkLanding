// src/components/home/CTASection.jsx
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { WHATSAPP_NUMBER } from "@/config/constants";
import { ArrowRight } from "lucide-react";

export default function CTASection({ title, subtitle, ctaText, ctaWhatsapp }) {
  return (
    <section className="container mx-auto px-4 py-16">
      <motion.div
        className="relative max-w-4xl mx-auto p-8 md:p-12 rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 overflow-hidden"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="pointer-events-none absolute -top-40 right-[-15%] h-[40rem] w-[40rem] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.3),transparent_60%)] blur-3xl"/>

        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base md:text-lg text-[hsl(var(--muted-foreground))] mb-8 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20quiero%20conversar%20sobre%20mis%20necesidades%20de%20software`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InteractiveHoverButton as="button" variant="soft" fill="foreground">
                <span className="flex items-center gap-2">
                  {ctaWhatsapp}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </InteractiveHoverButton>
            </a>
            <a href="/contact" rel="noopener noreferrer">
              <InteractiveHoverButton as="button" variant="outline" fill="none">
                {ctaText}
              </InteractiveHoverButton>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
