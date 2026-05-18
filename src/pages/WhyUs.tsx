// src/pages/WhyUs.tsx
import { CheckCircle, Award, Globe, Leaf, Clock, Users, TrendingUp, Shield, Zap, Eye, Heart, Target } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import kavitaImage from '@/assets/op3.jpeg';

const WhyUs = () => {
  const kavitaExpertise = [
    "Concept & Design Development: Transforming sketches into production-ready tech packs",
    "Strategic Sourcing & Sampling: Finding the right materials and perfecting the fit",
    "Production & Quality Control: Overseeing bulk manufacturing with a meticulous eye for detail",
    "Global Execution: Ensuring seamless logistics and timely delivery across 15+ countries"
  ];

  const coreValues = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lean & Responsible",
      description: "Minimizing waste in fabric, manpower, and raw materials without compromising production momentum"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Quality at Every Stitch",
      description: "Setting industry standards in finish, fit, and technical execution for every garment"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Transparent Partnership",
      description: "Creating an open, communicative environment where your ideas are heard and executed with clarity"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Practical Excellence",
      description: "Ensuring every step is practical, ethical, and aligned with your brand's vision"
    }
  ];

  const stats = [
    { value: "10+", label: "Years of Experience" },
    { value: "15+", label: "Countries Served" },
    { value: "100%", label: "Quality Commitment" },
    { value: "24/7", label: "Communication" }
  ];

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                Why Partner with Woven Monk?
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Efficient, Responsible, and High-Quality Garment Production
              </p>
            </div>
          </div>
        </section>

        {/* Lean & Responsible Philosophy */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
                Lean & Responsible Manufacturing
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Woven Monk, we redefine apparel manufacturing through a lean and responsible approach. 
                We believe that true excellence lies in minimizing waste—whether it's fabric, manpower, 
                or raw materials—without compromising on the momentum of your production cycle.
              </p>
            </div>
          </div>
        </section>

        {/* Commitment to Craftsmanship */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
                  Our Commitment to Craftsmanship
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Quality isn't just a checkpoint; it's our core identity. We are dedicated to delivering 
                  garments that set industry standards in finish, fit, and technical execution.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every stitch reflects our goal: to provide global brands with products that combine 
                  thoughtful execution with premium quality.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-lg p-6 text-center border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Quality Focus</div>
                </div>
                <div className="bg-background rounded-lg p-6 text-center border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">0</div>
                  <div className="text-sm text-muted-foreground">Compromise Policy</div>
                </div>
                <div className="bg-background rounded-lg p-6 text-center border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Precision Guarantee</div>
                </div>
                <div className="bg-background rounded-lg p-6 text-center border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">ISO</div>
                  <div className="text-sm text-muted-foreground">Certified Standards</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Kavita Section */}
{/* Meet Kavita Section */}
<section className="py-20">
  <div className="container mx-auto px-4 lg:px-8">
    <div className="bg-primary rounded-2xl overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <div className="p-8 md:p-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Meet Kavita
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-4">
            Your Expert in Apparel Lifecycle Management
          </p>
          <p className="text-primary-foreground/80 leading-relaxed mb-6">
            With over a decade of hands-on experience in the fashion industry, I founded Woven Monk 
            to bridge the gap between creative vision and technical reality.
          </p>
          <div className="space-y-3">
            {kavitaExpertise.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/85 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-primary/20 flex items-center justify-center p-8 md:p-12">
          <div className="text-center w-full max-w-md">
            <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 shadow-xl">
              <img
src={kavitaImage}
  alt="Kavita - Founder of Woven Monk"
  className="w-full h-full object-cover object-center"
/>
            </div>
            <p className="text-primary-foreground/80 italic mt-4">
              "From Idea to Garment, Executed with Excellence."
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        {/* Core Values Grid */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                Our Core Values
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide every decision and every stitch
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="bg-background rounded-lg p-6 border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-accent mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-heading text-3xl md:text-4xl font-bold text-accent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Collaborative Approach */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
                A Collaborative Approach to Manufacturing
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We believe that the best collections are born from strong partnerships. Woven Monk provides 
                a transparent, organized, and communicative environment where your ideas are heard and 
                executed with clarity.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you are building a startup collection from scratch or need an experienced partner 
                to manage vendor coordination and production timelines, we ensure every step is practical, 
                ethical, and aligned with your brand's vision.
              </p>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-accent font-semibold italic">
                  "From Idea to Garment, Executed with Excellence."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Ready to Start Your Collection?
              </h2>
              <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Let's bring your creative vision to life with precision, quality, and care.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-3.5 text-sm font-semibold bg-accent text-accent-foreground rounded hover:opacity-90 transition-opacity tracking-wide uppercase"
              >
                Partner with Us Today
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default WhyUs;