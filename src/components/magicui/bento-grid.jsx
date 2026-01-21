import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ===== Grid compacto estilo MagicUI ===== */
const BentoGrid = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        // 3 cols, gaps más pequeños y filas compactas
        "grid w-full grid-cols-3 gap-2 sm:gap-3",
        // altura de fila más baja (compacta) + un poco mayor en lg
        "auto-rows-[15rem] md:auto-rows-[16rem] lg:auto-rows-[17rem]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/* ===== Card compacta con scrim/blur y texto legible ===== */
const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 overflow-hidden rounded-2xl ",
      // Glass en light y dark
      "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.06),0_8px_24px_rgba(0,0,0,.08)]",
      "dark:bg-background/80 dark:backdrop-blur-sm dark:[border:1px_solid_rgba(255,255,255,.10)]",
      // Alineación de contenido al fondo (como el demo)
      "flex flex-col justify-end",
      // Ratio estable (evita CLS); en desktop la altura viene del auto-rows
      "aspect-[4/3] lg:aspect-auto",
      className
    )}
    {...props}
  >
    {/* Background (tu imagen, marquee, demo, etc.) */}
    <div className="absolute inset-0">
      {/* Lo que le pasas en 'background' */}
      <div className="absolute inset-0">{background}</div>
      {/* Scrim + blur para legibilidad en cualquier imagen */}
      <div
        className="absolute inset-0 bg-gradient-to-t 
   from-white/70 via-white/30 to-transparent 
   dark:from-black/70 dark:via-black/30 dark:to-transparent"
      />
      <div className="absolute inset-0 supports-[backdrop-filter]:backdrop-blur-[2px]" />
    </div>

    {/* Contenido */}
    <div className="relative z-10 p-4">
      <div className="pointer-events-none flex transform-gpu flex-col gap-1 transition-all duration-300 lg:group-hover:-translate-y-6">
        {Icon ? (
          <Icon className="h-5 w-5 text-neutral-900/80 dark:text-neutral-100/80 drop-shadow-sm" />
        ) : null}
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 drop-shadow-sm">{name}</h3>
        {description ? (
          <p className="max-w-lg text-sm text-neutral-700 dark:text-neutral-300">{description}</p>
        ) : null}
      </div>

      {/* CTA: visible siempre en mobile; aparece al hover en desktop */}
      <div className="mt-2 flex w-full items-center transition-all duration-300 lg:translate-y-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
        {href && cta ? (
          <Button
            variant="link"
            asChild
            size="sm"
            className="p-0 text-neutral-900 hover:text-neutral-900 dark:text-neutral-100 dark:hover:text-neutral-100"
          >
            <a href={href} aria-label={`${cta} – ${name}`}>
              {cta}
              <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
            </a>
          </Button>
        ) : null}
      </div>
    </div>

    {/* Hover tint sutil */}
    <div className="pointer-events-none absolute inset-0 transition-colors duration-300 group-hover:bg-black/5" />
  </div>
);

export { BentoCard, BentoGrid };
