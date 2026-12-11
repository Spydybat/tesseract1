"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Gamepad2,
  Menu,
  Music,
  Radio,
  X,
} from "lucide-react";
import { TesseractWordmark } from "./TesseractLogo";
import type { ActiveModalType } from "./LandingModals";

const INDUSTRIES = [
  {
    id: "music",
    label: "Music",
    desc: "Break tracks & drive TikTok/Spotify streams",
    icon: Music,
  },
  {
    id: "streamers",
    label: "Streamers",
    desc: "Turn live broadcasts into daily short-form reach",
    icon: Radio,
  },
  {
    id: "gaming",
    label: "Gaming",
    desc: "Scale launches, trailers & community clips",
    icon: Gamepad2,
  },
  {
    id: "movies",
    label: "Movies",
    desc: "Drive box-office buzz with verified edits",
    icon: Clapperboard,
  },
  {
    id: "brands",
    label: "Brands",
    desc: "Performance-backed UGC & clipping at scale",
    icon: Briefcase,
  },
];

interface LandingNavProps {
  onOpenModal: (modal: ActiveModalType) => void;
}

export function LandingNav({ onOpenModal }: LandingNavProps) {
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIndustriesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const handleIndustrySelect = (label: string, desc: string) => {
    setIndustriesOpen(false);
    setMobileMenuOpen(false);
    onOpenModal({
      type: "notice",
      badge: "Industry Vertical",
      title: `TESSARACT for ${label}`,
      message: `${desc}. Dedicated industry sub-pages are outside the Phase 1 Public View scope (Phase 1 covers /, Phase 2 covers /discover).`,
    });
  };

  const handleDiscoverClick = () => {
    setIndustriesOpen(false);
    setMobileMenuOpen(false);
    onOpenModal({
      type: "notice",
      badge: "Phase 2 Route (/discover)",
      title: "Clipper Discovery Page Coming in Phase 2",
      message:
        "The Clipper-facing Campaign Discovery experience (/discover) will be implemented in Phase 2 right after you approve this Phase 1 Brand Landing Page (/).",
    });
  };

  const handleBookCall = () => {
    setIndustriesOpen(false);
    setMobileMenuOpen(false);
    onOpenModal({ type: "contact", initialTab: "call" });
  };

  return (
    <>
      <header className="px-lg pt-lg md:pt-2xl fixed inset-x-0 top-0 z-40">
        {/* Desktop & Tablet Floating Navbar */}
        <div className="bg-interface-surface-default/80 border-interface-outline-default shadow-[0_2px_15px_0_var(--color-elevation-level-2-color)] md:px-xl lg:px-2xl py-lg mx-auto hidden w-full max-w-[1200px] items-center justify-between rounded-md border backdrop-blur-md md:flex">
          {/* LEFT: Logo + Industries dropdown */}
          <div className="md:gap-lg lg:gap-3xl flex items-center">
            <a
              href="#top"
              aria-label="TESSARACT, home"
              className="flex shrink-0 items-center rounded-xs focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-4"
            >
              <TesseractWordmark />
            </a>

            <nav aria-label="Primary">
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  aria-expanded={industriesOpen}
                  aria-haspopup="menu"
                  onClick={() => setIndustriesOpen((prev) => !prev)}
                  className="text-text-subtle hover:text-text-default hover:bg-interactive-secondary-bg-hover inline-flex cursor-pointer items-center gap-s whitespace-nowrap rounded-sm px-ml py-md text-copy-body-sm-strong transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2"
                >
                  Industries
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 transition-transform duration-200 ${
                      industriesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {industriesOpen && (
                  <div
                    role="menu"
                    aria-label="Industries"
                    className="animate-modal-pop bg-interface-surface-default border-interface-outline-default absolute left-0 top-[calc(100%+10px)] z-50 w-[300px] rounded-md border p-md shadow-xl"
                  >
                    <div className="flex flex-col gap-xs">
                      {INDUSTRIES.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleIndustrySelect(item.label, item.desc)}
                            className="hover:bg-interface-surface-highlighted flex w-full cursor-pointer items-start gap-ml rounded-xs p-md text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
                          >
                            <span className="bg-interface-surface-sunken text-text-brand flex size-8 shrink-0 items-center justify-center rounded-xs">
                              <Icon className="size-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="text-copy-body-sm-strong text-text-default block">
                                {item.label}
                              </span>
                              <span className="text-copy-caption text-text-subtle block">
                                {item.desc}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* RIGHT: For creators | Launch a campaign | Book a call */}
          <div className="flex items-center gap-md lg:gap-lg">
            <button
              type="button"
              onClick={handleDiscoverClick}
              className="text-text-subtle hover:text-text-default hover:bg-interactive-secondary-bg-hover inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm px-ml py-md text-copy-body-sm-strong transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2"
            >
              For creators
            </button>

            <span aria-hidden="true" className="bg-interface-outline-default h-6 w-px shrink-0" />

            <div className="flex items-center gap-sm lg:gap-md">
              <button
                type="button"
                className="bg-interface-surface-default border-interface-outline-strong/75 hover:border-interface-outline-strong hover:bg-interactive-secondary-bg-hover text-text-default inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-sm border px-lg lg:px-2xl py-md text-copy-body-sm-strong transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2"
              >
                Launch a campaign
              </button>

              <button
                type="button"
                onClick={handleBookCall}
                className="bg-[#00A3FF] hover:bg-[#008CE0] active:bg-[#0055AA] text-white inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-sm px-lg lg:px-2xl py-md text-copy-body-sm-strong shadow-[0_1px_2px_rgba(0,163,255,0.22)] hover:shadow-[0_4px_20px_rgba(0,163,255,0.38)] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0055AA] focus-visible:outline-offset-2"
              >
                Book a call
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Floating Navbar */}
        <div className="bg-interface-surface-default/80 border-interface-outline-default shadow-[0_2px_15px_0_var(--color-elevation-level-2-color)] gap-md py-md pl-lg pr-md mx-auto flex w-full items-center justify-between rounded-md border backdrop-blur-md md:hidden">
          <a
            href="#top"
            aria-label="TESSARACT, home"
            className="flex shrink-0 items-center"
          >
            <TesseractWordmark />
          </a>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="landing-mobile-menu"
            onClick={() => setMobileMenuOpen(true)}
            className="text-text-default hover:bg-interactive-secondary-bg-hover inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="landing-mobile-menu"
          className="bg-interface-surface-canvas fixed inset-0 z-50 flex flex-col overflow-y-auto md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="p-lg">
            <div className="bg-interface-surface-default/80 border-interface-outline-default shadow-[0_2px_15px_0_var(--color-elevation-level-2-color)] gap-md py-md pl-lg pr-md flex items-center justify-between rounded-md border backdrop-blur-md">
              <a
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="TESSARACT, home"
                className="flex items-center"
              >
                <TesseractWordmark />
              </a>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="text-text-default hover:bg-interface-surface-highlighted inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="px-xl py-lg flex flex-1 flex-col gap-xl">
            <div className="flex flex-col gap-s">
              <button
                type="button"
                aria-expanded={mobileIndustriesOpen}
                onClick={() => setMobileIndustriesOpen((p) => !p)}
                className="bg-interface-surface-default border-interface-outline-default flex w-full cursor-pointer items-center justify-between rounded-sm border px-lg py-ml text-copy-body-strong text-text-default"
              >
                Industries
                <ChevronDown
                  aria-hidden="true"
                  className={`size-4 transition-transform duration-200 ${
                    mobileIndustriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileIndustriesOpen && (
                <div className="bg-interface-surface-default border-interface-outline-default flex flex-col gap-xs rounded-sm border p-md">
                  {INDUSTRIES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleIndustrySelect(item.label, item.desc)}
                        className="hover:bg-interface-surface-highlighted flex w-full cursor-pointer items-center gap-ml rounded-xs px-md py-sm text-left"
                      >
                        <Icon className="text-text-brand size-4 shrink-0" />
                        <span className="text-copy-body-sm-strong text-text-default">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={handleDiscoverClick}
                className="bg-interface-surface-default border-interface-outline-default flex w-full cursor-pointer items-center justify-between rounded-sm border px-lg py-ml text-copy-body-strong text-text-default"
              >
                For creators
                <ChevronRight aria-hidden="true" className="text-icon-default size-4" />
              </button>
            </div>

            <div className="border-interface-outline-default mt-auto flex flex-col gap-ml border-t pt-xl">
              <p className="text-text-subtle text-copy-body-sm-regular">
                Launching a campaign? Start a brief or book a call with our team.
              </p>
              <div className="flex flex-col gap-md sm:flex-row">
                <button
                  type="button"
                  className="bg-interface-surface-default border-interface-outline-strong/75 hover:border-interface-outline-strong hover:bg-interactive-secondary-bg-hover text-text-default w-full cursor-pointer rounded-sm border px-2xl py-ml text-copy-body-strong transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
                >
                  Launch a campaign
                </button>
                <button
                  type="button"
                  onClick={handleBookCall}
                  className="bg-[#00A3FF] hover:bg-[#008CE0] active:bg-[#0055AA] text-white w-full cursor-pointer rounded-sm px-2xl py-ml text-copy-body-strong shadow-[0_1px_2px_rgba(0,163,255,0.22)] hover:shadow-[0_4px_20px_rgba(0,163,255,0.38)] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0055AA]"
                >
                  Book a call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
