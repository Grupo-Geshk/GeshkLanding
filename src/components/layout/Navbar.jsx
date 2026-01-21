/* eslint-disable no-unused-vars */
// src/components/layout/Navbar.jsx
import { useEffect, useState, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, Info, Wrench, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import NavItem from "@/components/navbar/NavItem.jsx";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import LanguageToggle from "@/components/layout/LanguageToggle";


import Logo from "@/assets/navbar/GeshkNavbarLogo.png";
import GeshkLetteredLogo from "@/assets/navbar/geshk-lettered-logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  // Cierra el menú al cambiar de ruta
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Bloquear scroll y cerrar con ESC
  useEffect(() => {
    if (open) {
      document.documentElement.classList.add("overflow-hidden");
    } else {
      document.documentElement.classList.remove("overflow-hidden");
    }
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const navItems = [
    { to: "/", labelKey: "nav.home", icon: Home },
    { to: "/about", labelKey: "nav.about", icon: Info },
    { to: "/services", labelKey: "nav.services", icon: Wrench },
    { to: "/contact", labelKey: "nav.contact", icon: Phone },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b border-[hsl(var(--border))] 
      bg-[hsl(var(--background))]/80 backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background))]/60"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight hover:opacity-90 transition-opacity"
          aria-label="Grupo GESHK - Inicio"
        >
          <img src={GeshkLetteredLogo} alt="Grupo GESHK" className="h-9 md:h-10 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-2xl px-1 py-1">
          {navItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              labelKey={item.labelKey}
              icon={item.icon}
              className="min-w-[92px]" // <- asegura ancho consistente para la barra
            />
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex">
            <LanguageToggle />
          </div>
          <AnimatedThemeToggler />
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={toggle}
            className="md:hidden p-2 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-controls="mobile-menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.button
              type="button"
              aria-label="Cerrar menú"
              className="fixed inset-0 bg-black/40 backdrop-blur-[1px] md:hidden"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Panel */}
            <motion.nav
              id="mobile-menu"
              className="md:hidden absolute left-0 right-0 origin-top"
              initial={{ opacity: 0, y: -8, scaleY: 0.98 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -8, scaleY: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="container mx-auto px-4 pb-4">
                <div
                  className="mt-2 rounded-2xl border border-[hsl(var(--border))] 
                  bg-white dark:bg-[hsl(var(--card))] shadow-lg"
                >
                  <div className="p-3 border-b border-[hsl(var(--border))] flex items-center justify-between">
                    <span className="text-sm font-medium opacity-80">Menú</span>
                  </div>

                  <ul className="p-2 z-10 grid grid-cols-1 divide-y divide-[hsl(var(--border))]/60">
                    {navItems.map((item) => (
                      <li key={item.to} className="first:pt-1 last:pb-1">
                        <NavItem
                          to={item.to}
                          labelKey={item.labelKey}
                          icon={item.icon}
                          onClick={close}
                          className="w-full py-3 px-3 rounded-lg 
                            hover:bg-[hsl(var(--muted))] dark:hover:bg-white/5"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
