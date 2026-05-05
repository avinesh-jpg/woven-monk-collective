import men from "@/assets/cat-men.jpg";
import women from "@/assets/cat-women.jpg";
import kids from "@/assets/cat-kids.jpg";
import { ArrowUpRight } from "lucide-react";

const items = [
  {
    img: women,
    title: "Womenswear",
    no: "01",
    desc: "Elegant dresses, blouses and tailored wovens with refined finishes.",
  },
  {
    img: men,
    title: "Menswear",
    no: "02",
    desc: "Sophisticated woven shirts, trousers and outerwear, sharply constructed.",
  },
  {
    img: kids,
    title: "Kids",
    no: "03",
    desc: "Durable, comfortable and stylish woven playwear, made to last.",
  },
];

export const Collections = () => (
  <section id="collections" className="py-28 lg:py-40 bg-secondary">
    <div className="container-monk">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 reveal">
        <div>
          <p className="eyebrow mb-4">Collections</p>
          <h2 className="font-serif text-4xl lg:text-6xl max-w-2xl leading-[1.05]">
            Three audiences. One uncompromising standard.
          </h2>
        </div>
        <p className="max-w-md text-muted-foreground">
          From private label to white-glove development, we build woven categories that anchor
          a brand's identity.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {items.map((it) => (
          <a
            key={it.title}
            href="#contact"
            className="group block reveal"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={it.img}
                alt={it.title}
                loading="lazy"
                width={1024}
                height={1280}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute top-5 left-5 text-xs tracking-widest text-ivory/90">
                {it.no}
              </span>
              <span className="absolute top-5 right-5 size-10 rounded-full bg-ivory/90 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <div className="pt-5 flex items-baseline justify-between">
              <h3 className="font-serif text-2xl">{it.title}</h3>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Explore
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm">{it.desc}</p>
          </a>
        ))}
      </div>
    </div>
  </section>
);
