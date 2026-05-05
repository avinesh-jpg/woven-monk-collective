import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FounderStory } from "@/components/site/FounderStory";
import { Collections } from "@/components/site/Collections";
import { Capabilities } from "@/components/site/Capabilities";
import { Sustainability } from "@/components/site/Sustainability";
import { GlobalPresence } from "@/components/site/GlobalPresence";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <FounderStory />
      <Collections />
      <Capabilities />
      <Sustainability />
      <GlobalPresence />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
