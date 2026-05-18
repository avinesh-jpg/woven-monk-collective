import { Search, Palette, Scissors, Factory, ShieldCheck, Globe } from "lucide-react";

const steps = [
  { icon: Search, title: "Sourcing", desc: "Premium raw materials sourced ethically from trusted suppliers worldwide." },
  { icon: Palette, title: "Design Support", desc: "Collaborative design guidance from concept sketches to tech packs." },
  { icon: Scissors, title: "Sampling", desc: "Rapid prototyping and sampling to refine fit, fabric, and finish." },
  { icon: Factory, title: "Bulk Production", desc: "Scalable manufacturing with strict quality standards at every stage." },
  { icon: ShieldCheck, title: "Quality Control", desc: "Multi-point inspection ensuring every garment meets global standards." },
  { icon: Globe, title: "Global Logistics", desc: "Reliable shipping and compliance documentation for worldwide delivery." },
];

const CapabilitiesSection = () => (
  <section id="capabilities" className="py-24 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
          End-to-End
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
          Manufacturing Capabilities
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="flex gap-4 p-6 rounded border border-border hover:bg-secondary/50 transition-colors"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
              <step.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1 font-medium">
                Step {i + 1}
              </p>
              <h3 className="font-heading text-lg font-semibold text-primary mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CapabilitiesSection;
