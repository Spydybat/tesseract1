import React from "react";

/**
 * TESRACT brand mark — the supplied "Glowing Glass Diamond" artwork, upscaled
 * 635->2048 (Lanczos) with rounded corners baked in (20% radius) so it reads as
 * a proper logo badge at small sizes.
 *
 * NOTE: the centre-hero hub (HeroSection) intentionally uses the PRISTINE
 * full-bleed asset (/landing/tesract-logo.png) and rounds it with CSS instead,
 * so its radius can stay concentric with its 30px white tile.
 */
export function TesractIcon({ className = "size-6" }: { className?: string }) {
  return (
    <img
      src="/landing/tesract-icon-square.png"
      alt=""
      width={2048}
      height={2048}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function TesractWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <TesractIcon className="size-[38px] rounded-[8px]" />
      <span className="text-[20px] font-extrabold tracking-[-0.035em] text-text-default">
        TESRACT
      </span>
    </span>
  );
}
