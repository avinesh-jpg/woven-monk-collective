import fabric from "@/assets/fabric-texture.jpg";

const steps = [
  ["01", "Sourcing", "Mills vetted for fibre quality, traceability and ethics."],
  ["02", "Design Support", "Tech packs, patternmaking and material innovation."],
  ["03", "Sampling", "Rapid prototyping with dedicated sample lines."],
  ["04", "Bulk Production", "Scalable lines from 500 to 50,000 pieces per style."],
  ["05", "Quality Control", "Multi-stage inspection. AQL 2.5 standard or stricter."],
  ["06", "Global Logistics", "Doc-ready exports — FOB, CIF, DDP across continents."],
];

export const Capabilities = () => (
  <section id="capabilities" className="relative py-28 lg:py-40 bg-foreground text-background overflow-hidden">
    <img
      src={fabric}
      alt=""
      aria-hidden
      loading="lazy"
      width={1600}
      height={900}
      className="absolute inset-0 w-full h-full object-cover opacity-15"
    />
    <div className="absolute inset-0 bg-foreground/60" />
    <div className="container-monk relative">
      <div className="max-w-3xl mb-16 reveal">
        <p className="eyebrow text-background/60 mb-4">Manufacturing Capabilities</p>
        <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05]">
          End-to-end. From the first thread to the last container.
        </h2>
      </div>
      <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-background/15">
        {steps.map(([n, t, d]) => (
          <li key={n} className="bg-foreground p-8 lg:p-10 reveal">
            <div className="flex items-baseline gap-4 mb-4">
              <span className="font-serif text-3xl text-background/40">{n}</span>
              <h3 className="font-serif text-2xl">{t}</h3>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
