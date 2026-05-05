import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Atelier", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Global", href: "#global" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border text-foreground"
          : "bg-transparent text-ivory"
      }`}
    >
      <div className="container-monk flex items-center justify-between h-20">
        <Logo />
        <nav className="hidden lg:flex items-center gap-9 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative tracking-wide hover:opacity-70 transition-opacity"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button asChild variant="monk" size="sm">
            <a href="#contact">Start a Collection</a>
          </Button>
        </div>
        <button
          className="lg:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background text-foreground border-t border-border">
          <div className="container-monk py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm tracking-wide"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="monk" className="mt-2">
              <a href="#contact" onClick={() => setOpen(false)}>Start a Collection</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
