import heroImg from "@/assets/hero-atelier.jpg";
import { Button } from "@/components/ui/button";

export const Hero = () => (
  <section id="top" className="relative min-h-screen flex items-end overflow-hidden">
    <img
      src={heroImg}
      alt="WovenMonk atelier with stacks of woven fabric"
      className="absolute inset-0 w-full h-full object-cover scale-105"
      width={1920}
      height={1280}
    />
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="container-monk relative z-10 pb-24 lg:pb-32 pt-40 text-ivory">
      <p className="eyebrow text-ivory/70 mb-6 reveal">— Woven Garment Manufacturers · Est. with intent</p>
      <h1 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[1.02] max-w-5xl reveal">
        Ethical Woven<br />
        Excellence. <em className="italic font-light text-ivory/85">Global Scale.</em>
      </h1>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center reveal">
        <Button asChild variant="monk" className="bg-ivory text-navy hover:bg-ivory/90">
          <a href="#contact">Start Your Collection</a>
        </Button>
        <Button asChild variant="monkOutline" className="text-ivory">
          <a href="#capabilities">Our Capabilities</a>
        </Button>
      </div>
      <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl reveal">
        {[
          ["10+", "Years Expertise"],
          ["120k", "Pieces / Month"],
          ["18", "Countries Served"],
          ["100%", "Ethical Audit"],
        ].map(([k, v]) => (
          <div key={v} className="border-t border-ivory/30 pt-4">
            <div className="font-serif text-3xl">{k}</div>
            <div className="text-xs uppercase tracking-widest text-ivory/60 mt-1">{v}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
