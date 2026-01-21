// src/components/layout/LanguageToggle.jsx
import { useI18n } from "@/providers/I18nProvider";
import { useState } from "react";

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);

  const Item = ({ value, label }) => (
    <button
      onClick={() => { setLang(value); setOpen(false); }}
      className={`w-full rounded-md px-3 py-1.5  text-left hover:bg-[hsl(var(--accent))]/40 ${lang===value ? "font-semibold" : ""}`}
    >
      {label}
    </button>
  );

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setOpen(v => !v)}
        className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm hover:bg-[hsl(var(--accent))]/40"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {lang.toUpperCase()}
        <svg width="12" height="12" viewBox="0 0 24 24"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-28 rounded-lg border border-[hsl(var(--border))] 
    bg-white dark:bg-[hsl(var(--background))] shadow-lg">
          <Item value="es" label="Español" />
          <Item value="en" label="English" />
        </div>
      )}
    </div>
  );
}