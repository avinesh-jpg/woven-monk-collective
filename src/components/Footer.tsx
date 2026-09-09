const Footer = () => (
  <footer className="py-12 bg-primary">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-heading text-lg font-bold text-primary-foreground mb-3">
            WovenMonk
          </h3>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Premium woven garment manufacturing for global brands. Ethical. Sustainable. Exceptional.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-primary-foreground mb-3 uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {["About", "Categories", "Capabilities", "Sustainability", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-primary-foreground mb-3 uppercase tracking-wider">
            Contact
          </h4>
          <p className="text-sm text-primary-foreground/60">info@wovenmonk.com</p>
          <p className="text-sm text-primary-foreground/60 mt-1">+91 98765 43210</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 pt-8 text-center">
        <p className="text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} WovenMonk. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);  

export default Footer;
