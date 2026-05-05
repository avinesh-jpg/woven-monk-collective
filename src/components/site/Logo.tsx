export const Logo = ({ className = "" }: { className?: string }) => (
  <a href="#top" className={`flex items-center gap-2 group ${className}`} aria-label="WovenMonk home">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-current">
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1" />
      <path d="M6 16 L12 22 L16 14 L20 22 L26 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="16" cy="9" r="1.4" fill="currentColor" />
    </svg>
    <span className="font-serif text-xl tracking-tight">
      Woven<span className="font-medium">Monk</span>
    </span>
  </a>
);
