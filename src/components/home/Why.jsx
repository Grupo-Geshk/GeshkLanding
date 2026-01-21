// src/components/home/Why.jsx
import { motion } from "framer-motion";

export default function Why({ title, titleSpan, desc, desc2, imgSrc }) {
  return (
    <section className="relative p-3 ">
      <div className="pointer-events-none absolute -top-40 right-[-15%] h-[60rem] w-[60rem] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25),transparent_60%)] blur-3xl"/>
      <div className="container mx-auto grid min-h-[70svh] grid-cols-1 items-center gap-10 px-4 pb-16 md:grid-cols-2 md:pb-20">
        <div className="mx-auto w-full max-w-xl md:max-w-none order-2 md:order-1">
          <img src={imgSrc} alt="Why us" className="mx-auto w-full max-w-md rounded-xl md:max-w-none" loading="lazy" />
        </div>
        <div className="max-w-xl order-1 md:order-2">
          <motion.h2
            className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {title}{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent dark:from-purple-300 dark:to-indigo-300">
              {titleSpan}
            </span>
          </motion.h2>

          <motion.div
            className="mt-5 text-base text-[hsl(var(--muted-foreground))] md:text-lg space-y-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <p>{desc}</p>
            <p>{desc2}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
