// src/components/home/WhatMakesUsDifferent.jsx
import { motion } from "framer-motion";
import { Zap, Eye, Target, Shield } from "lucide-react";

export default function WhatMakesUsDifferent({ title, differentiators = [] }) {
  const iconMap = {
    Zap,
    Eye,
    Target,
    Shield,
  };

  // Ensure differentiators is always an array
  const differentiatorsArray = Array.isArray(differentiators) ? differentiators : [];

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
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
        {differentiatorsArray.map((diff, index) => {
          const Icon = iconMap[diff.icon];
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

              <div className="relative flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 dark:bg-purple-500/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-base font-bold mb-2 text-foreground">{diff.title}</h3>
                  <p className="text-sm text-muted-foreground leading-snug">{diff.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
