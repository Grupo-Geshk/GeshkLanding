"use client";
import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * GESHK brand-aware AnimatedGridPattern
 * - Colorea los cuadritos con la paleta GESHK (light/dark)
 * - Atenúa colores en dark automáticamente
 */
export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 50,
  className,
  maxOpacityLight = 0.6,
  maxOpacityDark = 0.35,
  duration = 1,
  repeatDelay = 0.5,

  // Paleta por defecto (ajustable)
  colorsLight = ["#6F4DF6", "#A88BFF", "#FF9F4D", "#E0D7FF"], // morado, lavanda, naranja, claro
  colorsDark = ["rgba(111,77,246,0.7)", "rgba(168,139,255,0.5)", "rgba(255,159,77,0.55)", "rgba(224,215,255,0.35)"],

  // Color de líneas de la cuadrícula (grid) light/dark
  gridLineLight = "rgba(148,163,184,0.35)",   // ~ slate-400/35
  gridLineDark = "rgba(100,116,139,0.35)",    // ~ slate-500/35
  ...props
}) {
  const id = useId();
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [squares, setSquares] = useState(() => generateSquares(numSquares));
  const [isDark, setIsDark] = useState(
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false
  );

  // Detecta cambio de tema (Tailwind dark class en <html>)
  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const obs = new MutationObserver(() => {
      setIsDark(html.classList.contains("dark"));
      // Recolorea al cambiar el tema
      setSquares((cur) => cur.map((sq) => ({ ...sq })));
    });
    obs.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  function getPos() {
    return [
      Math.floor((Math.random() * dimensions.width) / width),
      Math.floor((Math.random() * dimensions.height) / height),
    ];
  }

  function generateSquares(count) {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      pos: getPos(),
      colorIndex: Math.floor(Math.random() * colorsLight.length), // índice de color
    }));
  }

  const updateSquarePosition = (id) => {
    setSquares((currentSquares) =>
      currentSquares.map((sq) =>
        sq.id === id
          ? { ...sq, pos: getPos(), colorIndex: Math.floor(Math.random() * colorsLight.length) }
          : sq
      )
    );
  };

  // Recalcular posiciones cuando cambian dimensiones o cantidad
  useEffect(() => {
    if (dimensions.width && dimensions.height) {
      setSquares(generateSquares(numSquares));
    }
  }, [dimensions, numSquares]);

  // Observa tamaño del contenedor
  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    return () => {
      if (containerRef.current) resizeObserver.unobserve(containerRef.current);
    };
  }, [containerRef]);

  const maxOpacity = isDark ? maxOpacityDark : maxOpacityLight;
  const gridStroke = isDark ? gridLineDark : gridLineLight;
  const palette = isDark ? colorsDark : colorsLight;

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" stroke={gridStroke} strokeDasharray={strokeDasharray} />
        </pattern>
      </defs>

      {/* Fondo cuadriculado */}
      <rect width="100%" height="100%" fill={`url(#${id})`} />

      {/* Cuadritos animados de color GESHK */}
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(({ pos: [cx, cy], id, colorIndex }, index) => (
          <motion.rect
            key={`${cx}-${cy}-${id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: maxOpacity }}
            transition={{
              duration,
              repeat: 1,
              delay: index * 0.08,
              repeatType: "reverse",
              repeatDelay,
            }}
            onAnimationComplete={() => updateSquarePosition(id)}
            width={width - 1}
            height={height - 1}
            x={cx * width + 1}
            y={cy * height + 1}
            fill={palette[colorIndex]}
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  );
}
