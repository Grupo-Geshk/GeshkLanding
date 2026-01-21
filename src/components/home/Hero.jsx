// src/components/home/Hero.jsx
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { WHATSAPP_NUMBER } from "@/config/constants";

export default function Hero({ title, titleSpan, desc, imgSrc, ctaServices, ctaContact }) {
  return (
    <section className="relative p-3 ">
      <div className="pointer-events-none absolute -top-40 right-[-15%] h-[60rem] w-[60rem] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25),transparent_60%)] blur-3xl"/>
      <div className="container mx-auto grid min-h-[70svh] grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
        <div className="max-w-xl">
          <motion.h1
            className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {title}{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent dark:from-purple-300 dark:to-indigo-300">
              {titleSpan}
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 text-base text-[hsl(var(--muted-foreground))] md:text-lg"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            {desc}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <a href="/services" rel="noopener noreferrer">
              <InteractiveHoverButton as="button" variant="soft" fill="foreground">
                {ctaServices}
              </InteractiveHoverButton>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InteractiveHoverButton as="button" variant="soft" fill="foreground">
                {ctaContact}
              </InteractiveHoverButton>
            </a>
          </motion.div>
        </div>

        <div className="mx-auto w-full max-w-xl md:max-w-none">
          <img
            src={imgSrc}
            alt="Hero"
            className="mx-auto w-full max-w-md rounded-xl md:max-w-none"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
