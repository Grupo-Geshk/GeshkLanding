// src/components/home/TargetAudience.jsx
import { motion } from "framer-motion";
import { Factory, Wrench, Trees, Store } from "lucide-react";

export default function TargetAudience({ title, subtitle, audiences = [] }) {
  const iconMap = {
    Factory,
    Wrench,
    Trees,
    Store,
  };

  // Ensure audiences is always an array
  const audiencesArray = Array.isArray(audiences) ? audiences : [];

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold tracking-tight"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            className="mt-3 text-base md:text-lg text-[hsl(var(--muted-foreground))]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {audiencesArray.map((audience, index) => {
          const Icon = iconMap[audience.icon];
          return (
            <motion.div
              key={index}
              className="group relative rounded-xl bg-[hsl(var(--card))] p-5 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 dark:bg-purple-500/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold mb-2 text-foreground">{audience.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-snug">{audience.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
