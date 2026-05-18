import heroImg from "@/assets/hero-factory.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Premium woven garment manufacturing facility"
        className="w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-primary/70" />
    </div>

    <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/70 mb-6 animate-fade-in-up opacity-0">
        Premium Woven Garment Manufacturing
      </p>
      <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight animate-fade-in-up opacity-0 animation-delay-200 text-balance">
        Ethical Woven Excellence.
        <br />
        Global Scale.
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-primary-foreground/80 animate-fade-in-up opacity-0 animation-delay-400">
        Partnering with global brands to craft premium woven garments for Men, Women, and Kids—sustainably, ethically, at scale.
      </p>
      <div className="mt-10 animate-fade-in-up opacity-0 animation-delay-600">
        <a
          href="#contact"
          className="inline-flex items-center px-8 py-3.5 text-sm font-semibold bg-accent text-accent-foreground rounded hover:opacity-90 transition-opacity tracking-wide uppercase"
        >
          Start Your Collection
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
