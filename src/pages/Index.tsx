import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CategoriesSection from "@/components/CategoriesSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import GlobalPresence from "@/components/GlobalPresence";
import BlogSection from "@/components/BlogSection";  // Add this import
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhyUs from "./WhyUs";

const Index = () => (
  <>
    <Navbar />
    <HeroSection />
    <AboutSection />
    <CategoriesSection />
    <CapabilitiesSection />
    <SustainabilitySection />
    <GlobalPresence />
    <BlogSection />
    {/* Add this line - blog section will appear here */}
    <ContactSection />
    <Footer />
  </>
);

export default Index;           