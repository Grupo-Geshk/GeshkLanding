/* eslint-disable react-refresh/only-export-components */
// src/providers/I18nProvider.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";

// ---- Importa los JSON segmentados ----
// ES
import esCommon from "@/locales/es/common.json";
import esHome from "@/locales/es/home.json";
import esAbout from "@/locales/es/about.json";
import esServices from "@/locales/es/services.json";
import esContact from "@/locales/es/contact.json";
// EN
import enCommon from "@/locales/en/common.json";
import enHome from "@/locales/en/home.json";
import enAbout from "@/locales/en/about.json";
import enServices from "@/locales/en/services.json";
import enContact from "@/locales/en/contact.json";

// ---- Arma el diccionario por idioma y namespace ----
// Mantenemos la misma forma que ya usas: nav/terminal en raíz,
// y namespaces: home, about, services.
const MESSAGES = {
  es: {
    ...esCommon,
    home: esHome,
    about: esAbout,
    services: esServices,
    contact: esContact,
  },
  en: {
    ...enCommon,
    home: enHome,
    about: enAbout,
    services: enServices,
    contact: enContact,
  },
};

// Utilidad para resolver "path.to.key" con fallback a la propia key
function getByPath(obj, path) {
  if (!obj || !path) return undefined;
  const parts = path.split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
      cur = cur[p];
    } else {
      return undefined;
    }
  }
  return cur;
}

const I18nContext = createContext({
  lang: "es",
  setLang: () => {},
  t: (k) => k,
});

// Provider
export default function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const ls = localStorage.getItem("lang");
      if (ls === "es" || ls === "en") return ls;
    } catch {}
    const nav = (typeof navigator !== "undefined" && navigator.language?.toLowerCase()) || "es";
    return nav.startsWith("en") ? "en" : "es";
  });

  useEffect(() => {
    try {
      localStorage.setItem("lang", lang);
    } catch {}
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", lang);
    }
  }, [lang]);

  // t() global mantiene compatibilidad con t("home.xxx"), t("nav.xxx"), etc.
  const t = (key) => {
    const dict = MESSAGES[lang] || {};
    const value = getByPath(dict, key);
    return value != null ? value : key; // fallback: devuelve la clave si no existe
  };

  const value = useMemo(() => ({ lang, setLang, t }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// Hook con soporte opcional de namespace para escribir t("xxx") dentro de una página
// Ej.: const { t } = useI18n("home");  -> t("hero_title_1")
export const useI18n = (ns) => {
  const ctx = useContext(I18nContext);
  if (!ns) return ctx;
  const scopedT = (k) => ctx.t(`${ns}.${k}`);
  return { ...ctx, t: scopedT };
};
