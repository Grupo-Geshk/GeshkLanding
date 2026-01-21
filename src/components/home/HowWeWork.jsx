// src/components/home/HowWeWork.jsx
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function HowWeWork({ title, subtitle, steps = [] }) {
  // Ensure steps is always an array
  const stepsArray = Array.isArray(steps) ? steps : [];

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

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stepsArray.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center mb-4 relative">
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                  {index < stepsArray.length - 1 && (
                    <div className="hidden lg:block absolute left-full top-1/2 w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent -translate-y-1/2" />
                  )}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
