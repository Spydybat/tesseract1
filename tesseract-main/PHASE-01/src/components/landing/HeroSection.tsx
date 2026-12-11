"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ActiveModalType } from "./LandingModals";

const STATS = [
  { value: "$10M+", label: "paid to creators" },
  { value: "165B+", label: "views delivered" },
  { value: "460K+", label: "creators" },
  { value: "2,850+", label: "campaigns run" },
];

const HERO_WORDS = ["brand", "music", "app", "game", "story"];

interface DesktopCard {
  id: number;
  side: "left" | "right";
  x: number;
  y: number;
  w: number;
  h: number;
  radius: string;
  video: string;
  poster: string;
  demoMetric: string;
}

const DESKTOP_CARDS: DesktopCard[] = [
  {
    id: 41,
    side: "left",
    x: 435,
    y: 187,
    w: 71,
    h: 125,
    radius: "rounded-[11px]",
    video: "/landing/hero-videos/post-41.mp4",
    poster: "/landing/hero-videos/post-41.jpg",
    demoMetric: "250K views",
  },
  {
    id: 43,
    side: "left",
    x: 288,
    y: 35,
    w: 84,
    h: 150,
    radius: "rounded-[13px]",
    video: "/landing/hero-videos/post-43.mp4",
    poster: "/landing/hero-videos/post-43.jpg",
    demoMetric: "$450 earned",
  },
  {
    id: 46,
    side: "left",
    x: 126,
    y: 168,
    w: 98,
    h: 174,
    radius: "rounded-[15px]",
    video: "/landing/hero-videos/post-46.mp4",
    poster: "/landing/hero-videos/post-46.jpg",
    demoMetric: "1.2M views",
  },
  {
    id: 47,
    side: "left",
    x: -6,
    y: 14,
    w: 91,
    h: 162,
    radius: "rounded-[14px]",
    video: "/landing/hero-videos/post-47.mp4",
    poster: "/landing/hero-videos/post-47.jpg",
    demoMetric: "$320 earned",
  },
  {
    id: 49,
    side: "right",
    x: 935,
    y: 187,
    w: 71,
    h: 125,
    radius: "rounded-[11px]",
    video: "/landing/hero-videos/post-49.mp4",
    poster: "/landing/hero-videos/post-49.jpg",
    demoMetric: "$680 earned",
  },
  {
    id: 50,
    side: "right",
    x: 1068,
    y: 35,
    w: 84,
    h: 150,
    radius: "rounded-[13px]",
    video: "/landing/hero-videos/post-50.mp4",
    poster: "/landing/hero-videos/post-50.jpg",
    demoMetric: "540K views",
  },
  {
    id: 39,
    side: "right",
    x: 1216,
    y: 168,
    w: 98,
    h: 174,
    radius: "rounded-[15px]",
    video: "/landing/hero-videos/post-39.mp4",
    poster: "/landing/hero-videos/post-39.jpg",
    demoMetric: "870K views",
  },
  {
    id: 35,
    side: "right",
    x: 1354,
    y: 14,
    w: 91,
    h: 162,
    radius: "rounded-[14px]",
    video: "/landing/hero-videos/post-35.mp4",
    poster: "/landing/hero-videos/post-35.jpg",
    demoMetric: "410K views",
  },
];

const DEMO_BADGE_POOL = [
  "$450 earned",
  "870K views",
  "250K views",
  "$320 earned",
  "1.2M views",
  "540K views",
  "$680 earned",
  "410K views",
];

// Mobile simplified 4-card balanced network (390px wide, 280px tall stage)
const MOBILE_CARDS = [
  {
    id: 43,
    side: "left" as const,
    x: 14,
    y: 22,
    w: 62,
    h: 110,
    video: "/landing/hero-videos/post-43.mp4",
    poster: "/landing/hero-videos/post-43.jpg",
    demoMetric: "$450 earned",
  },
  {
    id: 41,
    side: "left" as const,
    x: 28,
    y: 154,
    w: 58,
    h: 102,
    video: "/landing/hero-videos/post-41.mp4",
    poster: "/landing/hero-videos/post-41.jpg",
    demoMetric: "250K views",
  },
  {
    id: 50,
    side: "right" as const,
    x: 314,
    y: 22,
    w: 62,
    h: 110,
    video: "/landing/hero-videos/post-50.mp4",
    poster: "/landing/hero-videos/post-50.jpg",
    demoMetric: "870K views",
  },
  {
    id: 49,
    side: "right" as const,
    x: 304,
    y: 154,
    w: 58,
    h: 102,
    video: "/landing/hero-videos/post-49.mp4",
    poster: "/landing/hero-videos/post-49.jpg",
    demoMetric: "$320 earned",
  },
];

function buildDesktopBezier(card: DesktopCard) {
  // Connect cleanly from outer edges of the 210x210 hub (center x=720, y=150)
  const anchor = card.side === "left" ? { x: 615, y: 150 } : { x: 825, y: 150 };
  const targetX = card.side === "left" ? card.x + card.w : card.x;
  const targetY = card.y + card.h / 2;
  const midX = (anchor.x + targetX) / 2;
  return `M${anchor.x} ${anchor.y}C${midX} ${anchor.y} ${midX} ${targetY} ${targetX} ${targetY}`;
}

function buildMobileBezier(card: (typeof MOBILE_CARDS)[number]) {
  const anchor = card.side === "left" ? { x: 147, y: 140 } : { x: 243, y: 140 };
  const targetX = card.side === "left" ? card.x + card.w : card.x;
  const targetY = card.y + card.h / 2;
  const midX = (anchor.x + targetX) / 2;
  return `M${anchor.x} ${anchor.y}C${midX} ${anchor.y} ${midX} ${targetY} ${targetX} ${targetY}`;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function HeroSection({
  onOpenModal,
}: {
  onOpenModal: (modal: ActiveModalType) => void;
}) {
  const [statIndex, setStatIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedWord, setTypedWord] = useState(`${HERO_WORDS[0]}.`);

  // Desktop network refs (mutated directly in rAF for 60fps zero-rerender performance)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const trailPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotPoolRefs = useRef<(SVGGElement | null)[]>([]);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardOutlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chipTextRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hubGlowRef = useRef<HTMLDivElement | null>(null);

  // Mobile network refs
  const mobilePathRefs = useRef<(SVGPathElement | null)[]>([]);
  const mobileTrailRefs = useRef<(SVGPathElement | null)[]>([]);
  const mobileDotRefs = useRef<(SVGGElement | null)[]>([]);
  const mobileCardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardOutlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileChipRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Rotate HeroStatTicker every 3.2s
  useEffect(() => {
    const id = window.setInterval(() => {
      setStatIndex((prev) => (prev + 1) % STATS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // Typewriter cycling for HeroTitle
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const cycle = async () => {
      let idx = 0;
      while (!cancelled) {
        await sleep(2200);
        if (cancelled) break;
        const current = `${HERO_WORDS[idx]}.`;
        for (let len = current.length; len >= 0; len--) {
          if (cancelled) return;
          setTypedWord(current.slice(0, len));
          await sleep(42);
        }
        idx = (idx + 1) % HERO_WORDS.length;
        setWordIndex(idx);
        const next = `${HERO_WORDS[idx]}.`;
        for (let len = 1; len <= next.length; len++) {
          if (cancelled) return;
          setTypedWord(next.slice(0, len));
          await sleep(62);
        }
      }
    };
    cycle();
    return () => {
      cancelled = true;
    };
  }, []);

  // Desktop Content Distribution Network Animation (simultaneous balanced Left/Right Bezier dots + trails + highlights + badges)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      // Keep default badges visible in reduced motion
      [1, 6].forEach((idx) => {
        const chip = chipRefs.current[idx];
        if (chip) chip.style.opacity = "1";
      });
      return;
    }

    const timeouts = new Set<number>();
    const rafs = new Set<number>();
    let disposed = false;

    const busy = DESKTOP_CARDS.map(() => false);
    const lastHitAt = DESKTOP_CARDS.map((_, i) => performance.now() - i * 400);
    const freeDotIndices = [0, 1, 2, 3];
    let dotsInFlight = 0;
    let alternateSide = true;
    let metricCursor = 0;

    // Show initial two badges right away like the reference screenshot
    [1, 6].forEach((idx) => {
      const chip = chipRefs.current[idx];
      if (chip) {
        chip.style.opacity = "1";
        chip.style.transform = "translateY(0) scale(1)";
      }
    });

    const scheduleTimeout = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        if (!disposed) fn();
      }, ms);
      timeouts.add(id);
      return id;
    };

    const pickVisibleCard = (side: "left" | "right", preferUpper?: boolean): number | null => {
      const vw = document.documentElement.clientWidth;
      const candidates = DESKTOP_CARDS.map((c, idx) => ({ c, idx })).filter(({ c, idx }) => {
        if (c.side !== side || busy[idx]) return false;
        if (preferUpper !== undefined) {
          const isUpper = c.y + c.h / 2 < 150;
          if (isUpper !== preferUpper) return false;
        }
        const slot = cardSlotRefs.current[idx];
        if (!slot) return false;
        const rect = slot.getBoundingClientRect();
        return rect.left >= -20 && rect.right <= vw + 20;
      });
      if (!candidates.length) return null;
      // Prefer least-recently-hit card for smooth balanced variety
      candidates.sort((a, b) => lastHitAt[a.idx] - lastHitAt[b.idx]);
      return candidates[0].idx;
    };

    const launchDotToCard = (cardIdx: number) => {
      const dotIdx = freeDotIndices.pop();
      const pathEl = bgPathRefs.current[cardIdx];
      const trailEl = trailPathRefs.current[cardIdx];
      const dotEl = dotIdx !== undefined ? dotPoolRefs.current[dotIdx] : null;
      if (dotIdx === undefined || !pathEl || !trailEl || !dotEl) {
        if (dotIdx !== undefined) freeDotIndices.push(dotIdx);
        busy[cardIdx] = false;
        dotsInFlight = Math.max(0, dotsInFlight - 1);
        return;
      }

      const len = pathEl.getTotalLength();
      const travelMs = Math.max(850, (len / 280) * 1000);
      const startTime = performance.now();

      // Pulse center hub glow softly on emit
      if (hubGlowRef.current) {
        hubGlowRef.current.animate(
          [{ opacity: 0.45, transform: "scale(1)" }, { opacity: 1, transform: "scale(1.06)" }, { opacity: 0.45, transform: "scale(1)" }],
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }

      trailEl.style.strokeDasharray = `48 ${len + 48}`;
      trailEl.style.strokeDashoffset = "48";
      trailEl.style.opacity = "1";

      const frame = (now: number) => {
        if (disposed) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / travelMs);
        const dist = easeInOutCubic(progress) * len;
        const pt = pathEl.getPointAtLength(dist);

        dotEl.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
        dotEl.style.opacity = String(Math.min(1, elapsed / 120));
        trailEl.style.strokeDashoffset = String(48 - dist);

        if (progress < 1) {
          const id = requestAnimationFrame(frame);
          rafs.add(id);
        } else {
          // Dot arrived at destination card
          dotEl.style.opacity = "0";
          trailEl.style.opacity = "0";
          freeDotIndices.push(dotIdx);
          dotsInFlight = Math.max(0, dotsInFlight - 1);

          const cardEl = cardInnerRefs.current[cardIdx];
          const outlineEl = cardOutlineRefs.current[cardIdx];
          const chipEl = chipRefs.current[cardIdx];
          const chipTextEl = chipTextRefs.current[cardIdx];

          if (cardEl) {
            cardEl.animate(
              [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
              { duration: 420, easing: "ease-in-out" }
            );
          }

          if (outlineEl) {
            outlineEl.animate(
              [
                { opacity: 1, transform: "scale(1)" },
                { opacity: 0, transform: "scale(1.15)" },
              ],
              { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
          }

          if (chipEl) {
            if (chipTextEl) {
              chipTextEl.textContent =
                metricCursor % 3 === 0
                  ? DESKTOP_CARDS[cardIdx].demoMetric
                  : DEMO_BADGE_POOL[metricCursor % DEMO_BADGE_POOL.length];
              metricCursor += 1;
            }
            chipEl.style.opacity = "1";
            chipEl.style.transform = "translateY(0) scale(1)";
            chipEl.animate(
              [
                { opacity: 0, transform: "translateY(5px) scale(0.84)" },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );

            scheduleTimeout(2300, () => {
              chipEl.animate([{ opacity: 1 }, { opacity: 0 }], {
                duration: 240,
                easing: "ease-out",
              }).onfinish = () => {
                if (!disposed) {
                  chipEl.style.opacity = "0";
                }
              };
            });
          }

          scheduleTimeout(2700, () => {
            busy[cardIdx] = false;
          });
        }
      };

      const id = requestAnimationFrame(frame);
      rafs.add(id);
    };

    const dispatchPair = () => {
      if (disposed) return;
      const availableSlots = 4 - dotsInFlight;
      if (availableSlots > 0) {
        const left =
          pickVisibleCard("left", alternateSide) ?? pickVisibleCard("left");
        const right =
          pickVisibleCard("right", !alternateSide) ?? pickVisibleCard("right");
        alternateSide = !alternateSide;

        const chosen = [left, right]
          .filter((x): x is number => x !== null)
          .slice(0, availableSlots);

        chosen.forEach((idx, n) => {
          busy[idx] = true;
          lastHitAt[idx] = performance.now();
          dotsInFlight += 1;
          scheduleTimeout(n * 220, () => launchDotToCard(idx));
        });
      }
      scheduleTimeout(950 + Math.random() * 450, dispatchPair);
    };

    // Start immediately so moving dots are visible right after load
    scheduleTimeout(250, dispatchPair);

    return () => {
      disposed = true;
      timeouts.forEach((t) => window.clearTimeout(t));
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  // Mobile Simplified Network Animation (moving dots along curved paths to 4 balanced cards)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let disposed = false;
    const rafs = new Set<number>();
    const timeouts = new Set<number>();

    const animateMobileDot = (dotSlot: number, startCard: number) => {
      let cardIdx = startCard;
      const runLeg = () => {
        if (disposed) return;
        const pathEl = mobilePathRefs.current[cardIdx];
        const trailEl = mobileTrailRefs.current[cardIdx];
        const dotEl = mobileDotRefs.current[dotSlot];
        if (!pathEl || !trailEl || !dotEl) return;

        const len = pathEl.getTotalLength();
        const travelMs = 1050;
        const start = performance.now();

        trailEl.style.strokeDasharray = `28 ${len + 28}`;
        trailEl.style.strokeDashoffset = "28";
        trailEl.style.opacity = "1";

        const tick = (now: number) => {
          if (disposed) return;
          const elapsed = now - start;
          const p = Math.min(1, elapsed / travelMs);
          const dist = easeInOutCubic(p) * len;
          const pt = pathEl.getPointAtLength(dist);

          dotEl.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
          dotEl.style.opacity = String(Math.min(1, elapsed / 100));
          trailEl.style.strokeDashoffset = String(28 - dist);

          if (p < 1) {
            const id = requestAnimationFrame(tick);
            rafs.add(id);
          } else {
            dotEl.style.opacity = "0";
            trailEl.style.opacity = "0";

            const cardEl = mobileCardInnerRefs.current[cardIdx];
            const outlineEl = mobileCardOutlineRefs.current[cardIdx];
            const chipEl = mobileChipRefs.current[cardIdx];

            cardEl?.animate(
              [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
              { duration: 380, easing: "ease-in-out" }
            );
            outlineEl?.animate(
              [
                { opacity: 1, transform: "scale(1)" },
                { opacity: 0, transform: "scale(1.14)" },
              ],
              { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
            if (chipEl) {
              chipEl.style.opacity = "1";
              const tid = window.setTimeout(() => {
                if (!disposed) chipEl.style.opacity = "0";
              }, 1700);
              timeouts.add(tid);
            }

            // Alternate between cards on the same side
            cardIdx = cardIdx === 0 ? 1 : cardIdx === 1 ? 0 : cardIdx === 2 ? 3 : 2;
            const nextId = window.setTimeout(runLeg, 450);
            timeouts.add(nextId);
          }
        };
        const id = requestAnimationFrame(tick);
        rafs.add(id);
      };

      runLeg();
    };

    const t1 = window.setTimeout(() => animateMobileDot(0, 0), 200);
    const t2 = window.setTimeout(() => animateMobileDot(1, 2), 650);
    timeouts.add(t1);
    timeouts.add(t2);

    return () => {
      disposed = true;
      timeouts.forEach((t) => window.clearTimeout(t));
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  return (
    <section id="top" className="relative md:pb-lg flex flex-col items-center overflow-hidden">
      {/* Soft Ambient Blue Gradient Lighting */}
      <div
        aria-hidden="true"
        className="animate-ambient-breathe pointer-events-none absolute left-1/2 top-[-120px] h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,163,255,0.14)_0%,rgba(0,85,170,0.06)_42%,transparent_72%)] blur-2xl"
      />

      <div className="px-lg relative z-10 flex w-full flex-col items-center">
        {/* Stat Ticker Pill */}
        <div
          style={{ animationDelay: "40ms" }}
          className="animate-hero-enter relative mt-[90px] flex flex-col items-center md:mt-[70px] md:h-[96px]"
        >
          <div className="relative md:mt-[46px]">
            <ul className="sr-only">
              {STATS.map((s) => (
                <li key={s.value}>
                  {s.value} {s.label}
                </li>
              ))}
            </ul>
            <div className="grid justify-items-center overflow-hidden py-1" aria-hidden="true">
              {STATS.map((s, idx) => {
                const isCurrent = idx === statIndex;
                const isOutgoing = idx === (statIndex - 1 + STATS.length) % STATS.length;
                return (
                  <p
                    key={s.value}
                    className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)] gap-md py-sm pl-sm pr-lg flex items-center whitespace-nowrap rounded-full border transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:1/1] ${
                      isCurrent
                        ? "translate-y-0 scale-100 opacity-100 blur-none"
                        : isOutgoing
                        ? "-translate-y-[calc(100%+8px)] scale-95 opacity-0 blur-[4px]"
                        : "translate-y-[calc(100%+8px)] scale-95 opacity-0 blur-[4px] transition-none"
                    }`}
                  >
                    <img
                      src="/landing/stat-badge.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="size-[22px] md:size-6"
                    />
                    <span className="text-text-default text-copy-body-sm-strong md:text-copy-body-strong">
                      {s.value}
                    </span>
                    <span className="text-text-subtle text-copy-body-sm-regular md:text-copy-body-regular">
                      {s.label}
                    </span>
                  </p>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hero Heading */}
        <h1
          style={{ animationDelay: "120ms" }}
          className="animate-hero-enter text-text-default mt-xl text-center font-bold text-[min(40px,calc((100vw-32px)/9))] leading-[1.1] tracking-[-0.035em] md:mt-2xl md:text-[58px] md:leading-[1.06] lg:text-[68px]"
        >
          <span className="block">Thousands of creators,</span>
          <span className="block">
            posting your{" "}
            <span className="text-text-brand inline-flex items-baseline" data-word={HERO_WORDS[wordIndex]}>
              <span>{typedWord}</span>
              <span className="bg-brand-accent mx-[0.04em] inline-block h-[0.82em] w-[0.06em] animate-pulse align-baseline" />
            </span>
          </span>
        </h1>

        <p
          style={{ animationDelay: "200ms" }}
          className="animate-hero-enter text-text-subtle text-copy-body-regular md:text-[20px] md:leading-[30px] mt-lg max-w-[580px] text-center"
        >
          Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.
        </p>

        {/* Hero CTA Buttons */}
        <div
          style={{ animationDelay: "280ms" }}
          className="animate-hero-enter mt-2xl flex w-full max-w-[360px] flex-col items-center justify-center gap-md sm:w-auto sm:max-w-none sm:flex-row"
        >
          <button
            type="button"
            onClick={() =>
              onOpenModal({
                type: "notice",
                badge: "Coming Soon",
                title: "Campaign Launch Portal Coming Soon",
                message:
                  "Account access and live campaign creation will be available in a future phase. Explore the interactive dashboard preview below to see how campaigns are configured.",
              })
            }
            className="bg-button-primary-default hover:bg-button-primary-hover text-button-primary-label w-full cursor-pointer rounded-md px-2xl py-ml text-copy-body-strong shadow-[0_8px_24px_rgba(0,85,170,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,163,255,0.28)] active:scale-[0.98] sm:w-auto"
          >
            Launch a campaign
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ type: "contact", initialTab: "form" })}
            className="bg-interface-surface-default hover:bg-interface-surface-highlighted border-interactive-secondary-outline-default text-text-default w-full cursor-pointer rounded-md border px-2xl py-ml text-copy-body-strong transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] sm:w-auto"
          >
            Contact us
          </button>
        </div>
      </div>

      {/* Desktop & Tablet Content Distribution Network Stage (fixed 1440px centered so SVG & cards align pixel-for-pixel) */}
      <div className="mt-4xl relative hidden w-full overflow-hidden md:block">
        <div
          ref={stageRef}
          className="animate-hero-enter relative left-1/2 h-[360px] w-[1440px] -translate-x-1/2"
          style={{ animationDelay: "320ms" }}
        >
          {/* Curved Bézier Connection Network + Glowing Blue Trails + Moving Dots */}
          <svg
            width={1440}
            height={360}
            viewBox="0 0 1440 360"
            fill="none"
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="tessNetOrbGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#00A3FF" />
                <stop offset="100%" stopColor="#00A3FF" stopOpacity="0" />
              </radialGradient>
              <filter id="tessBeamGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 1: Subtle light-blue dotted background connection curves */}
            {DESKTOP_CARDS.map((card, i) => {
              const d = buildDesktopBezier(card);
              return (
                <path
                  key={`bg-${card.id}`}
                  ref={(el) => {
                    bgPathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#0055AA"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Layer 2: Brighter active glowing blue Bézier trails */}
            {DESKTOP_CARDS.map((card, i) => {
              const d = buildDesktopBezier(card);
              return (
                <path
                  key={`trail-${card.id}`}
                  ref={(el) => {
                    trailPathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#00A3FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#tessBeamGlow)"
                  style={{ opacity: 0 }}
                />
              );
            })}

            {/* Layer 3: Pool of 4 glowing blue dots traveling simultaneously along paths */}
            {[0, 1, 2, 3].map((dotIdx) => (
              <g
                key={`dot-${dotIdx}`}
                ref={(el) => {
                  dotPoolRefs.current[dotIdx] = el;
                }}
                style={{ opacity: 0 }}
              >
                <circle r="13" fill="url(#tessNetOrbGlow)" opacity="0.85" />
                <circle r="5" fill="#00A3FF" />
                <circle r="2.2" fill="#FFFFFF" />
              </g>
            ))}
          </svg>

          {/* 8 Staggered Vertical 9:16 Reel Cards */}
          {DESKTOP_CARDS.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => {
                cardSlotRefs.current[i] = el;
              }}
              style={{
                left: `${card.x}px`,
                top: `${card.y}px`,
                width: `${card.w}px`,
                height: `${card.h}px`,
              }}
              className="absolute"
            >
              <div
                style={{ animationDelay: `${i * 420}ms` }}
                className="animate-float-gentle relative size-full"
              >
                <div
                  ref={(el) => {
                    cardInnerRefs.current[i] = el;
                  }}
                  className={`bg-[#0E0E11] relative size-full overflow-hidden shadow-[0_10px_24px_0_var(--color-elevation-level-2-color)] ${card.radius}`}
                >
                  <img
                    src={card.poster}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                  <video
                    src={card.video}
                    poster={card.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="relative z-10 size-full object-cover"
                  />
                </div>

                {/* Arrival Glow Outline Ring */}
                <div
                  ref={(el) => {
                    cardOutlineRefs.current[i] = el;
                  }}
                  style={{ opacity: 0 }}
                  className={`border-brand-accent pointer-events-none absolute inset-0 border-2 shadow-[0_0_24px_rgba(0,163,255,0.55)] ${card.radius}`}
                />

                {/* Floating Demo Metric Pill Badge */}
                <div
                  ref={(el) => {
                    chipRefs.current[i] = el;
                  }}
                  style={{ opacity: 0 }}
                  title="Demo preview metric"
                  className={`bg-white/95 border-[#EAEAEB] shadow-[0_8px_22px_rgba(7,9,13,0.14)] pointer-events-none absolute top-[16px] z-20 flex items-center gap-1.5 whitespace-nowrap rounded-full border px-md py-xs text-copy-caption font-semibold text-[#0E0E11] backdrop-blur-xs ${
                    card.side === "left"
                      ? "left-[calc(100%-22px)]"
                      : "right-[calc(100%-22px)]"
                  }`}
                >
                  <span className="bg-[#00A3FF] inline-block size-2 shrink-0 rounded-full shadow-[0_0_8px_#00A3FF]" />
                  <span
                    ref={(el) => {
                      chipTextRefs.current[i] = el;
                    }}
                  >
                    {card.demoMetric}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Central 210x210 Concentric Glowing Blue TESRACT Hub */}
          <div className="pointer-events-none absolute left-[615px] top-[45px] z-20 size-[210px]">
            {/* Continuous pulse wave */}
            <div className="animate-hub-ripple border-[#00A3FF]/25 bg-[#00A3FF]/10 absolute inset-0 rounded-[56px] border" />
            {/* Outer translucent blue halo */}
            <div className="border-[#00A3FF]/15 bg-[#00A3FF]/6 absolute inset-0 rounded-[56px] border" />
            {/* Middle translucent blue halo */}
            <div className="border-[#00A3FF]/25 bg-[#00A3FF]/10 absolute inset-[23px] rounded-[46px] border" />
            {/* Ambient emission glow boosted on dot dispatch */}
            <div
              ref={hubGlowRef}
              className="shadow-[0_16px_42px_0_rgba(0,163,255,0.36)] absolute inset-[47px] rounded-[30px] transition-opacity"
            />
            {/* Clean white inner surface matching light theme with TESRACT geometric hypercube */}
            <div className="border-[#EAEAEB] bg-white absolute inset-[47px] flex items-center justify-center rounded-[30px] border shadow-[0_12px_30px_rgba(0,85,170,0.18)]">
              <img
                src="/landing/tesract-logo.png"
                alt="TESRACT Hub"
                width={92}
                height={92}
                className="size-[92px] rounded-[18px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Simplified Balanced Network Stage (<768px) */}
      <div className="mt-2xl relative h-[280px] w-full max-w-[390px] overflow-hidden md:hidden">
        <svg
          width={390}
          height={280}
          viewBox="0 0 390 280"
          fill="none"
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="tessMobOrbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#00A3FF" />
              <stop offset="100%" stopColor="#00A3FF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {MOBILE_CARDS.map((card, i) => {
            const d = buildMobileBezier(card);
            return (
              <g key={`mob-path-${card.id}`}>
                <path
                  ref={(el) => {
                    mobilePathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#0055AA"
                  strokeOpacity="0.2"
                  strokeWidth="1.35"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                />
                <path
                  ref={(el) => {
                    mobileTrailRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#00A3FF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
              </g>
            );
          })}

          {[0, 1].map((dotIdx) => (
            <g
              key={`mob-dot-${dotIdx}`}
              ref={(el) => {
                mobileDotRefs.current[dotIdx] = el;
              }}
              style={{ opacity: 0 }}
            >
              <circle r="10" fill="url(#tessMobOrbGlow)" opacity="0.85" />
              <circle r="4" fill="#00A3FF" />
              <circle r="1.6" fill="#FFFFFF" />
            </g>
          ))}
        </svg>

        {/* Mobile Central Hub */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex size-[116px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <div className="animate-hub-ripple border-[#00A3FF]/25 bg-[#00A3FF]/10 absolute inset-0 rounded-[32px] border" />
          <div className="border-[#00A3FF]/20 bg-[#00A3FF]/8 absolute inset-[10px] rounded-[26px] border" />
          <div className="border-[#EAEAEB] relative flex size-[72px] items-center justify-center rounded-[20px] border bg-white shadow-[0_12px_28px_rgba(0,163,255,0.28)]">
            <img
              src="/landing/tesract-logo.png"
              alt="TESRACT Hub"
              width={58}
              height={58}
              className="size-[58px] rounded-[13px]"
            />
          </div>
        </div>

        {/* Mobile 4 Balanced Reel Cards */}
        {MOBILE_CARDS.map((card, i) => (
          <div
            key={card.id}
            style={{
              left: `${card.x}px`,
              top: `${card.y}px`,
              width: `${card.w}px`,
              height: `${card.h}px`,
            }}
            className="absolute"
          >
            <div
              style={{ animationDelay: `${i * 400}ms` }}
              className="animate-float-gentle relative size-full"
            >
              <div
                ref={(el) => {
                  mobileCardInnerRefs.current[i] = el;
                }}
                className="bg-[#0E0E11] relative size-full overflow-hidden rounded-[10px] shadow-md"
              >
                <img
                  src={card.poster}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <video
                  src={card.video}
                  poster={card.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="relative z-10 size-full object-cover"
                />
              </div>

              <div
                ref={(el) => {
                  mobileCardOutlineRefs.current[i] = el;
                }}
                style={{ opacity: 0 }}
                className="border-brand-accent pointer-events-none absolute inset-0 rounded-[10px] border-2 shadow-[0_0_16px_rgba(0,163,255,0.5)]"
              />

              <div
                ref={(el) => {
                  mobileChipRefs.current[i] = el;
                }}
                style={{ opacity: i === 0 || i === 2 ? 1 : 0 }}
                className={`border-[#EAEAEB] pointer-events-none absolute -top-2.5 z-20 flex items-center gap-1 whitespace-nowrap rounded-full border bg-white/95 px-md py-xxs text-[10px] font-semibold text-[#0E0E11] shadow-sm transition-opacity duration-300 ${
                  card.side === "left" ? "left-1" : "right-1"
                }`}
              >
                <span className="bg-[#00A3FF] inline-block size-1.5 rounded-full shadow-[0_0_6px_#00A3FF]" />
                {card.demoMetric}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
