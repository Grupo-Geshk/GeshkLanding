// src/components/home/ProductsIntro.jsx
export default function ProductsIntro({ title, subtitle }) {
  return (
    <section className="container mx-auto px-4 pt-8 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
      <p className="mt-3 text-[hsl(var(--muted-foreground))]">{subtitle}</p>
    </section>
  );
}
