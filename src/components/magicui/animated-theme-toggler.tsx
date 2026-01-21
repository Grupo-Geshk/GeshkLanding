// src/components/magicui/animated-theme-toggler.tsx
"use client";

import { Moon, SunDim } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Props = { className?: string };

function clsx(...a: (string | false | null | undefined)[]) {
  return a.filter(Boolean).join(" ");
}

export const AnimatedThemeToggler = ({ className }: Props) => {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() =>
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark")
  );
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => setMounted(true), []);

  const supportsWipe =
    typeof (document as any).startViewTransition === "function" &&
    // Soporte aproximado: poder referenciar pseudo-elements en animate()
    // (si no, igual hacemos fallback sin wipe)
    CSS.supports("selector(::view-transition-new(root))");

  const changeTheme = async () => {
    const root = document.documentElement;

    // Si no hay soporte completo, toggle normal (sin wipe) y salida:
    if (!supportsWipe || !buttonRef.current) {
      const dark = root.classList.toggle("dark");
      setIsDarkMode(dark);
      try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch (error) {
        console.error("Failed to save theme to localStorage:", error);
      }
      root.style.colorScheme = dark ? "dark" : "light";
      return;
    }

    const transition = (document as any).startViewTransition(() => {
      flushSync(() => {
        const dark = root.classList.toggle("dark");
        setIsDarkMode(dark);
        try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch (error) {
        console.error("Failed to save theme to localStorage:", error);
      }
        root.style.colorScheme = dark ? "dark" : "light";
      });
    });

    await transition.ready;

    const rect = buttonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2 + window.scrollX;
    const y = rect.top + rect.height / 2 + window.scrollY;

    // Radio máximo hasta la esquina más lejana
    const maxX = Math.max(x, window.innerWidth - (x - window.scrollX));
    const maxY = Math.max(y, window.innerHeight - (y - window.scrollY));
    const maxRad = Math.hypot(maxX, maxY);

    // “Wipe” circular sobre la instantánea nueva del root
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRad}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 700,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  if (!mounted) return null;

  return (
    <button
      ref={buttonRef}
      onClick={changeTheme}
      aria-label="Cambiar tema"
      className={clsx(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border",
        "bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm",
        "hover:bg-[hsl(var(--accent))]/40 transition-colors",
        className
      )}
    >
      {isDarkMode ? <SunDim size={18} /> : <Moon size={18} />}
    </button>
  );
};
