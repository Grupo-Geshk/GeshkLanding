// src/components/home/ClientsLogos.jsx
import { Highlighter } from "@/components/magicui/highlighter";

export default function ClientsLogos({ title, logos }) {
  return (
    <section className="container py-12 md:py-16 text-center">
      <Highlighter action="underline" color="#FF9800" animationDuration={300}>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
      </Highlighter>
      <div className="mt-8 flex flex-wrap gap-6 items-center justify-center">
        {logos.map(({ src, alt }, i) => (
          <img key={i} src={src} alt={alt} className="h-16 md:h-36 object-contain" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
