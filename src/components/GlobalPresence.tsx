import { MapPin } from "lucide-react";

const regions = [
  { name: "North America", cities: "New York, Los Angeles, Toronto" },
  { name: "Europe", cities: "London, Paris, Berlin, Milan" },
  { name: "Asia-Pacific", cities: "Tokyo, Sydney, Singapore" },
  { name: "Middle East", cities: "Dubai, Riyadh" },
];

const GlobalPresence = () => (
  <section className="py-24 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
          Worldwide
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
          Global Presence
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
          Serving brands across continents with reliable manufacturing and logistics partnerships.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {regions.map((r) => (
          <div
            key={r.name}
            className="bg-background rounded p-6 border border-border text-center"
          >
            <MapPin className="w-6 h-6 text-accent mx-auto mb-3" />
            <h3 className="font-heading text-lg font-semibold text-primary mb-1">
              {r.name}
            </h3>
            <p className="text-sm text-muted-foreground">{r.cities}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GlobalPresence;

