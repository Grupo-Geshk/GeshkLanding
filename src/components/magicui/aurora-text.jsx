"use client";
import React, { memo } from "react";

/**
 * AuroraText (brand-aware)
 * - Degradado animado
 * - Paletas distintas para light/dark
 * - Prop `speed` para ajustar la duración
 *
 * Requiere en tu CSS:
 * .animate-aurora { animation: aurora 12s linear infinite; background-size: 200% auto; }
 * @keyframes aurora { to { background-position: -200% 0; } }
 */
export const AuroraText = memo(
  ({
    children,
    className = "",
    // Paleta GESHK (light)
    colorsLight = ["#6F4DF6", "#8E75FF", "#3B6CF6", "#FF9F4D"],
    // Paleta GESHK (dark, atenuada)
    colorsDark = [
      "rgba(111,77,246,0.9)",
      "rgba(142,117,255,0.8)",
      "rgba(59,108,246,0.85)",
      "rgba(255,159,77,0.85)"
    ],
    speed = 1.1, // >1 = más rápido
  }) => {
    const styleLight = {
      backgroundImage: `linear-gradient(135deg, ${colorsLight.join(", ")}, ${colorsLight[0]})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      animationDuration: `${10 / speed}s`,
    };
    const styleDark = {
      backgroundImage: `linear-gradient(135deg, ${colorsDark.join(", ")}, ${colorsDark[0]})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      animationDuration: `${10 / speed}s`,
      filter: "saturate(0.9) brightness(0.95)", // un toque más sobrio en dark
    };

    return (
      <span className={`relative inline-block ${className}`}>
        <span className="sr-only">{children}</span>

        {/* Capa para LIGHT */}
        <span
          className="relative animate-aurora bg-clip-text text-transparent dark:hidden"
          style={styleLight}
          aria-hidden="true"
        >
          {children}
        </span>

        {/* Capa para DARK */}
        <span
          className="relative hidden animate-aurora bg-clip-text text-transparent dark:inline-block"
          style={styleDark}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    );
  }
);

AuroraText.displayName = "AuroraText";
