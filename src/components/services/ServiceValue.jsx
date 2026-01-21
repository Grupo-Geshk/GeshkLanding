// src/components/services/ServiceValue.jsx
import ImgWeb from "@/assets/services/web.png";      // fallback
// importa nuevas si las tienes:
import ImgWebApp from "@/assets/services/webAppImg.png";
import ImgMobile from "@/assets/services/mobile.png";
import ImgAI from "@/assets/services/ai.png";

const IMG_MAP = {
  webapp: ImgWebApp,
  website: ImgWeb, // reemplaza por ImgLanding cuando lo tengas
  mobile: ImgMobile,  // reemplaza por ImgMobile
  ai: ImgAI,
};

export default function ServiceValue({ value }) {
  const entries = Object.entries(value).filter(([k]) => k !== "title");

  return (
    <section className="mt-16">
      <header className="text-center md:text-left">
        <h2 className="text-6xl font-extrabold">{value.title}</h2>
      </header>

      <div className="mt-10 flex flex-col gap-16">
        {entries.map(([key, svc], idx) => {
          const reversed = idx % 2 === 1;
          const img = IMG_MAP[key] || ImgWeb;
          return (
            <div
              key={key}
              className={`flex flex-col gap-8 items-center md:flex-row ${reversed ? "md:flex-row-reverse" : ""}`}
            >
              <div className="md:w-1/2 flex flex-col justify-center">
                <h3 className="md:text-5xl text-2xl font-bold">{svc.title}</h3>
                <p className="md:text-lg text-md mt-4 text-[hsl(var(--muted-foreground))]">{svc.market}</p>
                <p className="md:text-lg text-md mt-2 text-[hsl(var(--muted-foreground))]">{svc.description}</p>
              </div>
              <div className="md:w-1/2">
                <img
                  src={img}
                  alt={svc.title}
                  className="w-3/4 rounded-xl  shadow-sm"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
