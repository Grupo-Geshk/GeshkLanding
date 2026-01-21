import { useI18n } from "@/providers/I18nProvider";
import { NavLink } from "react-router-dom";

/**
 * Props:
 * - to: string
 * - labelKey: string
 * - icon: React component (lucide-react)
 * - onClick?: () => void
 * - className?: string
 */
export default function NavItem({ to, labelKey, icon: Icon, onClick, className = "" }) {
  const { t } = useI18n();

  const base =
    // contenedor
    "relative group flex flex-col items-center justify-center px-4 py-3 h-16 " +
    // tipografía
    "text-sm font-medium text-[hsl(var(--foreground))]/80 " +
    // hover en texto/icono
    "hover:text-amber-400 dark:hover:text-amber-300 " +
    // barra superior (pseudo-el)
    "before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 " +
    "before:h-[3px] before:rounded-full before:opacity-0 before:transition-all before:duration-300 " +
    // hover: barra ámbar
    "group-hover:before:opacity-100 group-hover:before:bg-amber-400 dark:group-hover:before:bg-amber-300 " +
    // accesibilidad
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))] focus-visible:ring-offset-2";

  return (
    <NavLink
      to={to}
      onClick={onClick}
      role="menuitem"
      className={({ isActive }) =>
        [
          base,
          className,
          // ACTIVO: solo color morado y barra morada (sin fondo)
          isActive ? "text-[hsl(var(--primary))] before:opacity-100 before:bg-[hsl(var(--primary))]" : "",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          {Icon && (
            <Icon
              size={20}
              className={
                "mb-1 shrink-0 transition-colors " +
                (isActive
                  ? "text-[hsl(var(--primary))]"
                  : "text-[hsl(var(--foreground))]/70 group-hover:text-amber-400 dark:group-hover:text-amber-300")
              }
              aria-hidden
            />
          )}
          <span className="leading-none">{t(labelKey)}</span>
        </>
      )}
    </NavLink>
  );
}
