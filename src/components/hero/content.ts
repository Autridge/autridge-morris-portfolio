export const hero = {
  roleLine: "Software Engineer + Graphic Designer",
  name: "Autridge B. Morris",
  subheadingOptions: [
    "I ship backend-first software, shape the interface, and polish with design.",
    "Systems lead my builds; I’m fluent across interfaces and design-conscious by craft.",
    "Build robust software, carry it through interfaces, then refine the visual finish.",
  ],
  cvUrl: "",
  images: [
    {
      id: "hero-01",
      index: "01",
      src: "/images/hero-1.jpeg",
      alt: "Autridge B. Morris — portrait frame 01",
      gradient: ["#23488a", "#162442"] as const,
    },
    {
      id: "hero-02",
      index: "02",
      src: "/images/hero-2.jpeg",
      alt: "Autridge B. Morris — creative work frame 02",
      gradient: ["#583082", "#1f1c3d"] as const,
    },
    {
      id: "hero-03",
      index: "03",
      src: "/images/hero-3.jpeg",
      alt: "Autridge B. Morris — engineering frame 03",
      gradient: ["#145d66", "#112536"] as const,
    },
  ],
} as const;

export function isHeroValue(value: string | undefined | null): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !/\[[^\]]+\]/.test(value)
  );
}

if (import.meta.env.DEV) {
  const missing = [
    !hero.cvUrl &&
      "hero.cvUrl (Download CV is hidden until a file path is provided)",
    hero.subheadingOptions.every((value) => !isHeroValue(value)) &&
      "hero.subheadingOptions",
  ].filter(Boolean);
  if (missing.length) console.warn("[hero] Missing hero content:", missing);
}
