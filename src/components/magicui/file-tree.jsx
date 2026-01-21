import React, { createContext, useContext, useMemo, useState } from "react";

/**
 * Implementación liviana de un árbol de archivos sin dependencias externas.
 * Exporta: <Tree>, <Folder>, <File>
 *
 * - Tree: controla el estado de carpetas abiertas.
 *   props:
 *     initialExpandedItems?: string[] (ids abiertas al inicio)
 *     className?: string
 *
 * - Folder:
 *   props:
 *     value: string (id única requerida)
 *     element: string | ReactNode (etiqueta visible)
 *     defaultExpanded?: boolean
 *     className?: string
 *     children?: ReactNode (subcarpetas/archivos)
 *
 * - File:
 *   props:
 *     value: string (id única recomendada)
 *     className?: string
 *     children: etiqueta visible (ej. "page.tsx")
 */

const cn = (...cls) => cls.filter(Boolean).join(" ");

const TreeCtx = createContext(null);

export function Tree({ initialExpandedItems = [], className, children }) {
  const [expanded, setExpanded] = useState(() => new Set(initialExpandedItems));

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const value = useMemo(() => ({ expanded, toggle }), [expanded]);

  return (
    <TreeCtx.Provider value={value}>
      <div className={cn("text-sm text-slate-200", className)}>{children}</div>
    </TreeCtx.Provider>
  );
}

export function Folder({
  value,
  element,
  defaultExpanded = false,
  className,
  children,
}) {
  const ctx = useContext(TreeCtx);
  if (!ctx) {
    throw new Error("Folder must be used within <Tree>");
  }
  if (!value) {
    throw new Error("<Folder> necesita prop 'value' (string única).");
  }

  // Aseguramos que el estado inicial respete defaultExpanded
  const isInitiallyOpen =
    defaultExpanded || (ctx.expanded && ctx.expanded.has(value));
  const isOpen = ctx.expanded ? ctx.expanded.has(value) : isInitiallyOpen;

  const onToggle = () => ctx.toggle(value);

  return (
    <div className={cn("select-none", className)}>
      <button
        type="button"
        onClick={onToggle}
        className="group flex w-full items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-800/60"
        aria-expanded={isOpen}
        aria-controls={`content-${value}`}
      >
        <Chevron isOpen={isOpen} />
        <span className="font-medium text-sky-300">{
          element ?? value
        }</span>
      </button>

      <div
        id={`content-${value}`}
        className={cn(
          "pl-5 border-l border-slate-700/60",
          isOpen ? "mt-1" : "hidden"
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function File({ value, className, children }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-800/40",
        className
      )}
      data-file={value || ""}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-500" />
      <span className="text-slate-300">{children}</span>
    </div>
  );
}

function Chevron({ isOpen }) {
  return (
    <svg
      className={cn(
        "h-3.5 w-3.5 transition-transform",
        isOpen ? "rotate-90" : ""
      )}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.293 14.707a1 1 0 0 1 0-1.414L10.586 10 7.293 6.707a1 1 0 1 1 1.414-1.414l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414 0Z" />
    </svg>
  );
}
