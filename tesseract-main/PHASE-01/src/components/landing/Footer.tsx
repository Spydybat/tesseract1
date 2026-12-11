"use client";

import React from "react";
import { DiscordIcon, InstagramIcon, TikTokIcon, XSocialIcon } from "./SocialIcons";
import type { ActiveModalType } from "./LandingModals";
import { TesractIcon } from "./TesractLogo";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Music", kind: "vertical" },
      { label: "Streamers", kind: "vertical" },
      { label: "Gaming", kind: "vertical" },
      { label: "Movies", kind: "vertical" },
      { label: "Brands", kind: "vertical" },
      { label: "Browse campaigns", kind: "discover" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", kind: "legal" },
      { label: "Creator Terms of Use", kind: "legal" },
      { label: "Brand Terms of Use", kind: "legal" },
      { label: "General Website Terms", kind: "legal" },
      { label: "Do Not Sell", kind: "legal" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact Us", kind: "contact" },
      { label: "Support", kind: "contact" },
      { label: "Careers", kind: "info" },
      { label: "Reviews", kind: "info" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", kind: "info" },
      { label: "Help Centre", kind: "info" },
      { label: "General Campaign Rules", kind: "info" },
      { label: "Community", kind: "info" },
    ],
  },
];

export function Footer({
  onOpenModal,
}: {
  onOpenModal: (modal: ActiveModalType) => void;
}) {
  const handleLinkClick = (label: string, kind: string) => {
    if (kind === "contact") {
      onOpenModal({ type: "contact", initialTab: "form" });
      return;
    }
    if (kind === "discover") {
      onOpenModal({
        type: "notice",
        badge: "Phase 2 Route (/discover)",
        title: "Browse Campaigns Coming in Phase 2",
        message:
          "The Clipper Campaign Discovery view (/discover) will be built in Phase 2 after approval of this Phase 1 Brand Landing Page.",
      });
      return;
    }
    onOpenModal({
      type: "notice",
      badge: "Public View Scope",
      title: label,
      message: `${label} is outside the Phase 1/Phase 2 Public View scope (/ and /discover).`,
    });
  };

  return (
    <footer className="px-xl md:px-lg pt-5xl md:pt-7xl flex flex-col items-center">
      {/*
        Centred brand presentation: the original TESRACT mark above the TESRACT
        wordmark. Replaces the old decorative watermark, which was rendered at
        25% opacity against the canvas and clipped by the footer card — leaving
        the brand name barely legible.
      */}
      <div className="pb-2xl md:pb-3xl flex flex-col items-center gap-xl">
        <TesractIcon className="size-16 rounded-[16px] md:size-20 md:rounded-[20px]" />
        <span className="text-[28px] font-extrabold tracking-[-0.035em] text-text-default md:text-[36px]">
          TESRACT
        </span>
      </div>

      <div className="bg-interface-surface-default border-interface-outline-default px-xl py-2xl md:px-3xl md:pb-2xl md:pt-5xl gap-3xl flex w-full max-w-[1200px] flex-col rounded-t-lg border border-b-0 shadow-xs">
        <nav aria-label="Footer" className="md:pl-2xl">
          <div className="gap-2xl grid grid-cols-2 md:flex md:gap-3xl">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="gap-lg flex flex-1 flex-col">
                <p className="text-text-default text-copy-body-strong">{col.title}</p>
                <ul className="gap-ml flex flex-col">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(link.label, link.kind)}
                        className="text-text-subtle hover:text-text-default text-copy-body-sm-regular cursor-pointer text-left transition-colors"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="border-interface-outline-default flex flex-col items-center justify-between gap-lg border-t pt-xl sm:flex-row md:pl-2xl">
          <p className="text-copy-body-sm-regular text-text-subtle">
            © 2026 TESRACT. All rights reserved.
          </p>

          <div className="flex items-center gap-lg text-icon-default">
            <button
              type="button"
              aria-label="TikTok"
              onClick={() => handleLinkClick("TESRACT on TikTok", "info")}
              className="hover:text-text-default cursor-pointer transition-colors"
            >
              <TikTokIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Instagram"
              onClick={() => handleLinkClick("TESRACT on Instagram", "info")}
              className="hover:text-text-default cursor-pointer transition-colors"
            >
              <InstagramIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="X"
              onClick={() => handleLinkClick("TESRACT on X", "info")}
              className="hover:text-text-default cursor-pointer transition-colors"
            >
              <XSocialIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Discord"
              onClick={() => handleLinkClick("TESRACT Discord Community", "info")}
              className="hover:text-text-default cursor-pointer transition-colors"
            >
              <DiscordIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
