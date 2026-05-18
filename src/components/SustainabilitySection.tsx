import fabricImg from "@/assets/fabric-texture.jpg";
import { Leaf, Heart, Recycle } from "lucide-react";

const pillars = [
  { icon: Leaf, title: "Sustainable Sourcing", desc: "We prioritize organic and responsibly sourced raw materials, reducing our environmental footprint at every step." },
  { icon: Heart, title: "Ethical Labor", desc: "Fair wages, safe working conditions, and respect for every worker are non-negotiable principles at WovenMonk." },
  { icon: Recycle, title: "Zero-Waste Goal", desc: "From fabric offcuts to packaging, we continuously innovate to minimize waste across our entire production chain." },
];

const SustainabilitySection = () => (
  <section id="sustainability" className="relative py-24 overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={fabricImg}
        alt="Fabric texture"
        className="w-full h-full object-cover"
        loading="lazy"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-primary/85" />
    </div>

    <div className="relative z-10 container mx-auto px-4 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
          Our Commitment
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">
          Sustainability & Ethics
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-primary-foreground/70">
          We believe that premium quality and responsible manufacturing go hand in hand. Every decision we make is guided by our commitment to people and planet.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {pillars.map((p) => (
          <div
            key={p.title}
            className="bg-primary-foreground/10 backdrop-blur-sm rounded p-8 border border-primary-foreground/10"
          >
            <p.icon className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-heading text-xl font-semibold text-primary-foreground mb-3">
              {p.title}
            </h3>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              {p.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SustainabilitySection;
