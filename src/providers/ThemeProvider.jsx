import { createContext, useEffect, useState, useMemo } from "react";

export const ThemeContext = createContext({ theme: "light" });

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  useEffect(() => {
    const update = () => {
      const isDark = document.documentElement.classList.contains("dark");
      const t = isDark ? "dark" : "light";
      setTheme(t);
      document.documentElement.style.colorScheme = t;
      try {
        localStorage.setItem("theme", t);
      } catch (error) {
        console.error("Failed to save theme to localStorage:", error);
      }
    };
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => obs.disconnect();
  }, []);

  const value = useMemo(() => ({ theme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
