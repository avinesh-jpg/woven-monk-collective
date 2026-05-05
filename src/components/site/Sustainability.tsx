import { Leaf, Users, ShieldCheck, Recycle } from "lucide-react";

const pillars = [
  { icon: Users, title: "Ethical Labour", desc: "Fair wages, safe conditions, and audited workplaces — verified, not implied." },
  { icon: Leaf, title: "Sustainable Sourcing", desc: "Organic, BCI and recycled fibres prioritised across every collection." },
  { icon: Recycle, title: "Low-Waste Cutting", desc: "Pattern engineering that reduces fabric waste by up to 18% per garment." },
  { icon: ShieldCheck, title: "Compliance Ready", desc: "GOTS, OEKO-TEX & SEDEX aligned for global brand audits." },
];

export const Sustainability = () => (
  <section id="sustainability" className="py-28 lg:py-40 bg-background">
    <div className="container-monk grid lg:grid-cols-12 gap-12 lg:gap-20">
      <div className="lg:col-span-5 reveal lg:sticky lg:top-32 self-start">
        <p className="eyebrow mb-4">Sustainability & Ethics</p>
        <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-6">
          Doing right is the only way we know how to do business.
        </h2>
        <p className="text-muted-foreground max-w-md">
          Global brands trust WovenMonk because our standards begin where regulation ends. Every
          garment carries the quiet weight of doing it properly.
        </p>
      </div>
      <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-border">
        {pillars.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-background p-8 reveal">
            <Icon className="size-6 mb-6 text-foreground" strokeWidth={1.25} />
            <h3 className="font-serif text-2xl mb-3">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
