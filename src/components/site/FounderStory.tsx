import founder from "@/assets/founder-kavita.jpg";

export const FounderStory = () => (
  <section id="about" className="py-28 lg:py-40 bg-background">
    <div className="container-monk grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
      <div className="lg:col-span-5 reveal">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={founder}
            alt="Kavita, founder of WovenMonk"
            loading="lazy"
            width={1024}
            height={1280}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Kavita · Founder & Creative Director
        </p>
      </div>
      <div className="lg:col-span-7 reveal">
        <p className="eyebrow mb-5">The Founder's Story</p>
        <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-8">
          A momtrepreneur with the patience of a craftsman, and the ambition of a global house.
        </h2>
        <div className="space-y-5 text-base lg:text-lg leading-relaxed text-muted-foreground max-w-2xl">
          <p>
            With over a decade in the fashion industry, Kavita built WovenMonk as a quiet protest
            against fast fashion — a manufacturing house where every seam is considered, every
            worker is respected, and every yard of fabric earns its place.
          </p>
          <p>
            Her vision is uncomplicated: collaborate with global brands who care, and prove that
            scale and integrity belong in the same sentence.
          </p>
        </div>
        <blockquote className="mt-10 border-l-2 border-foreground pl-6 font-serif italic text-2xl lg:text-3xl leading-snug max-w-xl">
          "We don't chase trends. We build collections that last — for the brand, for the wearer, for the planet."
        </blockquote>
      </div>
    </div>
  </section>
);
