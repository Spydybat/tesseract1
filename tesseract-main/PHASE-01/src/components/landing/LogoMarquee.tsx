import React from "react";

const LOGOS = [
  { name: "Sony Music", src: "/landing/logo-sony.svg", w: 79, h: 73 },
  { name: "Polymarket", src: "/landing/logo-polymarket.svg", w: 179, h: 33 },
  { name: "NFL", src: "/landing/logo-nfl.svg", w: 66, h: 47 },
  { name: "Universal Music Group", src: "/landing/logo-universal.svg", w: 120, h: 42 },
  { name: "Warner Music Group", src: "/landing/logo-warner.svg", w: 96, h: 44 },
  { name: "Telegram", src: "/landing/logo-telegram.svg", w: 48, h: 48 },
  { name: "NetEase Games", src: "/landing/logo-netease.png", w: 110, h: 36 },
];

export function LogoMarquee() {
  return (
    <section
      aria-label="Brands featured in reference showcase"
      className="px-lg py-5xl md:py-7xl gap-2xl md:gap-3xl flex flex-col items-center overflow-hidden"
    >
      {/* Desktop Row */}
      <div className="hidden w-full max-w-[960px] flex-wrap items-center justify-between gap-2xl opacity-75 grayscale md:flex">
        {LOGOS.map((logo) => (
          <img
            key={logo.name}
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className="h-9 w-auto max-w-[150px] object-contain"
          />
        ))}
      </div>

      {/* Mobile Marquee */}
      <div className="relative w-full overflow-hidden md:hidden">
        <div className="animate-marquee flex w-max items-center gap-3xl opacity-75 grayscale">
          {[...LOGOS, ...LOGOS].map((logo, idx) => (
            <img
              key={`${logo.name}-${idx}`}
              src={logo.src}
              alt={idx < LOGOS.length ? logo.name : ""}
              aria-hidden={idx >= LOGOS.length}
              className="h-8 w-auto max-w-[130px] shrink-0 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
