// Stylized world dot map indicating global reach
const cities = [
  { name: "New York", x: 26, y: 38 },
  { name: "London", x: 47, y: 32 },
  { name: "Paris", x: 49, y: 35 },
  { name: "Milan", x: 51, y: 36 },
  { name: "Dubai", x: 60, y: 45 },
  { name: "Mumbai", x: 66, y: 50 },
  { name: "Tokyo", x: 84, y: 41 },
  { name: "Sydney", x: 88, y: 76 },
  { name: "São Paulo", x: 33, y: 70 },
];

export const GlobalPresence = () => (
  <section id="global" className="py-28 lg:py-40 bg-secondary overflow-hidden">
    <div className="container-monk">
      <div className="max-w-3xl mb-14 reveal">
        <p className="eyebrow mb-4">Global Presence</p>
        <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05]">
          Built in India. Worn by brands across the world.
        </h2>
      </div>

      <div className="relative aspect-[2/1] w-full reveal">
        <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="dots" x="0" y="0" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
              <circle cx="0.6" cy="0.6" r="0.18" fill="hsl(var(--foreground) / 0.18)" />
            </pattern>
            <mask id="continents">
              {/* simplified continent silhouettes */}
              <rect width="100" height="50" fill="black" />
              <g fill="white">
                {/* North America */}
                <path d="M10,12 Q14,8 22,9 L30,11 Q34,15 32,22 L26,27 Q20,28 16,24 Q10,20 10,12 Z" />
                {/* South America */}
                <path d="M28,28 Q32,28 33,33 L32,42 Q29,46 26,44 Q24,38 25,33 Q26,29 28,28 Z" />
                {/* Europe */}
                <path d="M45,14 Q50,12 54,14 L55,20 Q52,23 48,22 Q44,20 45,14 Z" />
                {/* Africa */}
                <path d="M48,24 Q54,22 58,26 L58,36 Q55,42 51,42 Q47,38 47,32 Q47,27 48,24 Z" />
                {/* Asia */}
                <path d="M55,12 Q70,10 82,14 Q86,20 82,26 L72,28 Q66,26 60,24 Q55,20 55,12 Z" />
                {/* India */}
                <path d="M65,24 Q68,24 68,28 L66,32 Q64,30 64,27 Z" />
                {/* SE Asia */}
                <path d="M78,28 Q82,28 84,32 L80,34 Q76,32 78,28 Z" />
                {/* Australia */}
                <path d="M82,38 Q88,37 90,40 Q90,44 86,45 Q82,44 81,41 Z" />
              </g>
            </mask>
          </defs>
          <rect width="100" height="50" fill="url(#dots)" mask="url(#continents)" />

          {cities.map((c) => (
            <g key={c.name}>
              <circle cx={c.x / 2} cy={c.y / 2} r="0.6" fill="hsl(var(--navy))">
                <animate attributeName="r" values="0.6;0.9;0.6" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={c.x / 2} cy={c.y / 2} r="1.4" fill="hsl(var(--navy) / 0.18)">
                <animate attributeName="r" values="1;2.2;1" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
              </circle>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground reveal">
        {cities.map((c) => (
          <span key={c.name} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-foreground" /> {c.name}
          </span>
        ))}
      </div>
    </div>
  </section>
);
