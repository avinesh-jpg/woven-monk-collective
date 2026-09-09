import founderImg from "@/assets/founder.jpg";
import founder from "@/assets/op1.jpg.jpeg"

const AboutSection = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="overflow-hidden rounded">
          <img
            src={founder}
            alt="Kavita, Founder of WovenMonk"
            className="w-full h-[500px] object-cover"
            loading="lazy"
            width={800}
            height={1000}
          />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
            The Founder's Story
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary leading-snug mb-6">
            Crafting a Vision, One Thread at a Time
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Meet <strong className="text-foreground">Kavita—NIFT Alumini </strong>& Mompreneur with over 10 years of fashion industry experience. From understanding the intricacies of fabric sourcing to mastering the art of global logistics, her journey has been woven with passion and precision.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Her vision for WovenMonk is simple yet ambitious: to collaborate with and manufacture for global brands through sustainable and ethical practices. Every garment that leaves our facility carries the promise of quality, fairness, and conscious craftsmanship.
          </p>
          <div className="mt-8 flex gap-12">
            <div>
              <p className="font-heading text-3xl font-bold text-primary">10+</p>
              <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">30+</p>
              <p className="text-sm text-muted-foreground mt-1">Brand Partners</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">22+</p>
              <p className="text-sm text-muted-foreground mt-1">Shipped Countries</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
