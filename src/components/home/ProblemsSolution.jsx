// src/components/home/ProblemsSolution.jsx
import { motion } from "framer-motion";
import { BadgeAlert } from "lucide-react";

export default function ProblemsSolution({ title, problems = [] }) {
  // Ensure problems is always an array
  const problemsArray = Array.isArray(problems) ? problems : [];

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

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {problemsArray.map((problem, index) => (
          <motion.div
            key={index}
            className="group relative rounded-xl bg-[hsl(var(--card))] p-5 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
          >
            {/* Subtle hover glow */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative flex gap-4">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 dark:bg-purple-500/10 flex items-center justify-center">
                  <BadgeAlert className="w-4 h-4 text-red-600/70 dark:text-red-400/60" />
                </div>
              </div>

              <div className="flex-1">
                {/* Problem - subtle, low weight */}
                <p className="text-xs font-bold text-red-600/90 dark:text-red-300/60 mb-2 leading-snug">
                  {problem.problem}
                </p>

                {/* Solution - main focus, high contrast */}
                <h3 className="text-base font-bold dark:text-white leading-snug">
                  {problem.solution}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
