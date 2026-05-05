import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="bg-foreground text-background/70 border-t border-background/10">
    <div className="container-monk py-14 grid md:grid-cols-4 gap-10">
      <div className="md:col-span-2">
        <div className="text-background"><Logo /></div>
        <p className="mt-5 max-w-sm text-sm leading-relaxed">
          Ethical woven garment manufacturing for global brands. Built quietly, shipped worldwide.
        </p>
      </div>
      <div>
        <h4 className="text-background text-xs uppercase tracking-widest mb-4">Explore</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#about" className="hover:text-background">Atelier</a></li>
          <li><a href="#collections" className="hover:text-background">Collections</a></li>
          <li><a href="#capabilities" className="hover:text-background">Capabilities</a></li>
          <li><a href="#sustainability" className="hover:text-background">Sustainability</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-background text-xs uppercase tracking-widest mb-4">Contact</h4>
        <ul className="space-y-2 text-sm">
          <li>partner@wovenmonk.com</li>
          <li>Noida, India</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-background/10">
      <div className="container-monk py-6 flex flex-col sm:flex-row gap-3 justify-between text-xs text-background/50">
        <span>© {new Date().getFullYear()} WovenMonk. All rights reserved.</span>
        <span>Crafted with intention.</span>
      </div>
    </div>
  </footer>
);
