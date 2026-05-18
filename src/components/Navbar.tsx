import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navLinks = [
  { label: "Why Us", href: "/why-us", isHash: false },
  { label: "Categories", href: "#categories", isHash: true },
  { label: "Capabilities", href: "#capabilities", isHash: true },
  { label: "Sustainability", href: "#sustainability", isHash: true },
  { label: "Blog", href: "/blog", isHash: false },
  { label: "Contact", href: "/contact", isHash: false }, // Changed to route
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLink = (href: string) => {
    setOpen(false);
    
    // If we're not on the homepage, navigate there first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // We're on homepage, just scroll
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link to="/" className="font-heading text-xl font-bold tracking-wide text-primary">
          Woven Monk
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              {link.isHash ? (
                <button
                  onClick={() => handleHashLink(link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
          <li>
        
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-primary"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden bg-background border-b border-border animate-fade-in">
          <ul className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.isHash ? (
                  <button
                    onClick={() => handleHashLink(link.href)}
                    className="text-sm font-medium text-foreground block w-full text-left"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-foreground block"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <button
                onClick={() => handleHashLink("#contact")}
                className="inline-flex items-center px-5 py-2 text-sm font-medium bg-primary text-primary-foreground rounded w-full justify-center"
              >
                Partner with Us
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;