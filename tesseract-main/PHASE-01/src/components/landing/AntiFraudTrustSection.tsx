"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

type SocialPlatform = "tiktok" | "instagram" | "youtube" | "x";

interface TrustStep {
  title: string;
  copy: string;
}

const TRUST_STEPS: TrustStep[] = [
  {
    title: "Data from the platforms, not screenshots",
    copy: "Creators connect their accounts, so views and engagement come straight from the platform.",
  },
  {
    title: "Every creator builds a track record",
    copy: "Each checked post adds to a creator’s history, so consistent creators earn trust over time.",
  },
  {
    title: "What’s caught once is blocked everywhere",
    copy: "A new fraud pattern found on one campaign is blocked across every campaign, right away.",
  },
];

interface LayoutPositions {
  placeholder: string;
  connectCard: string;
  post: string;
  fromCard: string;
  cursor: string;
  recentCard: string;
  recordCard: string;
  campaignCard: string;
  otherCard: string;
  recentAlone: string;
  campaignAlone: string;
}

const DESKTOP_LAYOUT: LayoutPositions = {
  placeholder: "left-[399px] top-[39px]",
  connectCard: "left-[69px] top-[79px]",
  post: "left-[399px] top-[39px]",
  fromCard: "left-[327px] top-[235px]",
  cursor: "left-[294px] top-[174px]",
  recentCard: "left-[49px] top-[46px]",
  recordCard: "left-[353px] top-[143px]",
  campaignCard: "left-[58px] top-[50px]",
  otherCard: "left-[332px] top-[95px]",
  recentAlone: "translate(111px, 14px)",
  campaignAlone: "translate(111px, 14px)",
};

const MOBILE_LAYOUT: LayoutPositions = {
  placeholder: "left-[251.25px] top-[20px]",
  connectCard: "left-[20px] top-[132.5px]",
  post: "left-[251.25px] top-[20px]",
  fromCard: "left-[193.25px] bottom-[20px]",
  cursor: "left-[245px] top-[227.5px]",
  recentCard: "left-[20px] top-[20px]",
  recordCard: "left-[185.25px] bottom-[20px]",
  campaignCard: "left-[20px] top-[20px]",
  otherCard: "left-[173.25px] bottom-[20px]",
  recentAlone: "translate(42px, 60px)",
  campaignAlone: "translate(51px, 60px)",
};

const PLATFORMS: { platform: SocialPlatform; name: string }[] = [
  { platform: "tiktok", name: "TikTok" },
  { platform: "instagram", name: "Instagram" },
  { platform: "youtube", name: "YouTube" },
  { platform: "x", name: "X" },
];

const RECENT_POSTS = [
  { clip: 41, when: "2 days ago", score: 98 },
  { clip: 52, when: "5 days ago", score: 97 },
  { clip: 94, when: "2 weeks ago", score: 84 },
  { clip: 66, when: "3 weeks ago", score: 96 },
];

const TRACK_RECORD_THUMBS = [73, 66, 94, 99, 52, 57, 82, 101, 46, 41];
const CAMPAIGN_POST_THUMBS = [53, 95, 61, 84, 103, 75, 58, 48];
const CAUGHT_INDICES = new Set([1, 4, 6]);

const OTHER_CAMPAIGNS = [
  { cover: "campaign-assassins-creed.png", name: "Assassins Creed" },
  { cover: "campaign-yeat.png", name: "Yeat - Back Home" },
  { cover: "campaign-michael-jackson.png", name: "Michael Jackson" },
  { cover: "campaign-ohnepixel.png", name: "OhnePixel" },
  { cover: "campaign-taylor-swift.png", name: "Taylor Swift" },
];

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

interface TrustRunner {
  later: (ms: number, fn: () => void) => void;
  play: (
    el: Element | null,
    keyframes: Keyframe[],
    duration: number,
    opts?: { delay?: number; easing?: string; end?: "commit" | "release" }
  ) => void;
  frames: (duration: number, onFrame: (progress: number) => void) => void;
  stop: () => void;
}

function createTrustRunner(): TrustRunner {
  let stopped = false;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const anims = new Set<Animation>();

  return {
    later: (ms, fn) => {
      const id = setTimeout(() => {
        timers.delete(id);
        if (!stopped) fn();
      }, ms);
      timers.add(id);
    },
    play: (el, keyframes, duration, { delay = 0, easing = EASE_OUT, end = "commit" } = {}) => {
      if (!el || stopped) return;
      const anim = el.animate(keyframes, { duration, delay, easing, fill: "both" });
      anims.add(anim);
      if (end === "commit" && el instanceof HTMLElement) {
        const last = keyframes[keyframes.length - 1];
        Object.entries(last).forEach(([k, val]) => {
          if (k !== "offset" && k !== "easing" && k !== "composite" && val != null) {
            el.style.setProperty(
              k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`),
              String(val)
            );
          }
        });
      }
      anim.finished
        .then(() => {
          anim.cancel();
          anims.delete(anim);
        })
        .catch(() => anims.delete(anim));
    },
    frames: (duration, onFrame) => {
      if (stopped) return;
      const start = performance.now();
      const step = () => {
        if (stopped) return;
        const p = Math.min(1, (performance.now() - start) / duration);
        onFrame(p);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    stop: () => {
      stopped = true;
      timers.forEach(clearTimeout);
      timers.clear();
      anims.forEach((a) => a.cancel());
      anims.clear();
    },
  };
}

function getPart<T extends Element = HTMLElement>(root: Element, name: string): T | null {
  return root.querySelector<T>(`[data-part="${name}"]`);
}

function getParts<T extends Element = HTMLElement>(root: Element, name: string): T[] {
  return Array.from(root.querySelectorAll<T>(`[data-part="${name}"]`));
}

function hidePart(el: HTMLElement | null, extraStyle: Partial<CSSStyleDeclaration> = {}) {
  if (!el) return;
  el.style.opacity = "0";
  Object.assign(el.style, extraStyle);
}

function countUp(
  runner: TrustRunner,
  el: HTMLElement | null,
  target: number,
  duration: number
) {
  if (!el) return;
  el.textContent = "0";
  runner.frames(duration, (p) => {
    el.textContent = formatCount(Math.round(target * easeOutCubic(p)));
  });
}

function resetVisualDOM(container: HTMLElement) {
  container.querySelectorAll("[data-part]").forEach((el) => {
    el.getAnimations().forEach((a) => a.cancel());
    el.removeAttribute("style");
  });
  container.querySelectorAll<HTMLElement>("[data-end]").forEach((el) => {
    el.textContent = el.dataset.end ?? "";
  });
  container.querySelectorAll<HTMLElement>("[data-end-state]").forEach((el) => {
    el.dataset.state = el.dataset.endState;
  });
}

function ShieldMaskIcon({ className = "" }: { className?: string }) {
  const mask = "url(/landing/anti-fraud/trust/shield.svg) center / contain no-repeat";
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-current ${className}`}
      style={{ mask, WebkitMask: mask }}
    />
  );
}

function PlatformMaskIcon({
  platform,
  className = "",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const mask = `url(/landing/anti-fraud/platform-${platform}.svg) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-current ${className}`}
      style={{ mask, WebkitMask: mask }}
    />
  );
}

/**
 * State 1 Visual (CLIPSTER Step 1): Connect accounts choreography + live vertical video preview + Views/Likes counter.
 * Video note: Reference JS specifies post-30.mp4 (absent from www.clipster.com.zip; only post-30.jpg exists).
 * Uses genuine archive asset /landing/hero-videos/post-41.mp4 + post-41.jpg poster so live playback works cleanly.
 */
function ConnectAccountsVisual({ layout }: { layout: LayoutPositions }) {
  return (
    <>
      <div
        data-part="placeholder"
        className={`bg-interface-surface-canvas border-interface-outline-default absolute h-[302px] w-[170px] rounded-[18px] border border-dashed opacity-0 ${layout.placeholder}`}
      />

      <div
        data-part="connect-card"
        className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_12px_30px_rgba(7,9,13,0.12)] gap-s absolute z-[2] flex w-[292px] flex-col rounded-[20px] border p-[18px] ${layout.connectCard}`}
      >
        <div className="gap-s pb-md flex flex-col whitespace-nowrap leading-normal">
          <span className="text-text-default text-[15px] font-semibold">
            Connect your accounts
          </span>
          <span className="text-text-subtle text-[12px]">
            Views and likes are read from the platform.
          </span>
        </div>

        {PLATFORMS.map(({ platform, name }, idx) => (
          <div key={platform} className="gap-ml py-md flex items-center">
            <span
              className={`text-icon-default flex size-[32px] shrink-0 items-center justify-center rounded-full ${
                idx === 0
                  ? "bg-interface-surface-raised border-[#00A3FF] border-[1.5px] text-[#0055AA]"
                  : "bg-interface-surface-default border-interface-outline-default border"
              }`}
            >
              <PlatformMaskIcon platform={platform} className="size-[18px]" />
            </span>
            <span className="text-text-default flex-1 text-[14px] font-medium leading-normal">
              {name}
            </span>
            {idx === 0 ? (
              <span
                data-part="connect-action"
                data-state="ok"
                data-end-state="ok"
                className="group"
              >
                <span
                  data-part="connect-button"
                  className="bg-interface-surface-default border-interface-outline-default text-text-default hidden rounded-[8px] border px-3 py-1 text-[12px] font-semibold group-data-[state=idle]:block"
                >
                  Connect
                </span>
                <span className="bg-interface-surface-default border-interface-outline-default text-text-subtle hidden items-center gap-1 rounded-[8px] border px-3 py-1 text-[12px] font-semibold group-data-[state=loading]:inline-flex">
                  <Loader2 className="size-3 animate-spin text-[#0055AA]" />
                  Connect
                </span>
                <span
                  data-part="connected"
                  className="text-text-positive gap-s hidden items-center whitespace-nowrap text-[13px] font-medium leading-normal group-data-[state=ok]:flex"
                >
                  <Check className="size-[14px]" />
                  Connected
                </span>
              </span>
            ) : (
              <span className="bg-interface-surface-default border-interface-outline-default text-text-default rounded-[8px] border px-2.5 py-1 text-[12px] font-semibold">
                Connect
              </span>
            )}
          </div>
        ))}
      </div>

      <div
        data-part="post"
        className={`bg-[#07090D] shadow-[0_12px_30px_rgba(7,9,13,0.16)] absolute z-[1] h-[302px] w-[170px] overflow-hidden rounded-[18px] ${layout.post}`}
      >
        <video
          src="/landing/hero-videos/post-41.mp4"
          poster="/landing/hero-videos/post-41.jpg"
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div
        data-part="from-card"
        className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_14px_32px_rgba(7,9,13,0.14)] p-lg absolute z-[3] flex w-[228px] flex-col gap-[10px] rounded-[16px] border ${layout.fromCard}`}
      >
        <div className="gap-md flex items-center">
          <span className="bg-interface-surface-raised border-[#00A3FF] text-text-default flex size-[22px] items-center justify-center rounded-full border-[1.03px]">
            <PlatformMaskIcon platform="tiktok" className="size-[12.375px]" />
          </span>
          <span className="text-text-subtle whitespace-nowrap text-[12px] font-medium leading-normal">
            From TikTok · just now
          </span>
        </div>
        {[
          { label: "Views", value: 1284302, name: "views" },
          { label: "Likes", value: 96410, name: "likes" },
        ].map((metric) => (
          <div key={metric.name} className="flex items-center justify-between leading-normal">
            <span className="text-text-subtle text-[13px]">{metric.label}</span>
            <span
              data-part={metric.name}
              data-end={formatCount(metric.value)}
              className="text-text-default text-[15px] font-semibold tabular-nums"
            >
              {formatCount(metric.value)}
            </span>
          </div>
        ))}
      </div>

      <div
        data-part="cursor"
        className={`pointer-events-none absolute z-[5] size-[22px] opacity-0 ${layout.cursor}`}
      >
        <img src="/landing/anti-fraud/trust/cursor.svg" alt="" width={22} height={22} />
      </div>
    </>
  );
}

function playConnectAccounts(runner: TrustRunner, container: HTMLElement) {
  const video = container.querySelector("video");
  if (video) {
    if (video.preload === "none") {
      video.preload = "auto";
      video.load();
    }
    video.play().catch(() => {});
  }

  const action = getPart(container, "connect-action");
  if (action) action.dataset.state = "idle";

  runner.play(
    getPart(container, "connect-card"),
    [
      { opacity: 0, transform: "translateY(16px)" },
      { opacity: 1, transform: "none" },
    ],
    520
  );
  runner.play(getPart(container, "placeholder"), [{ opacity: 0 }, { opacity: 1 }], 400, {
    delay: 120,
  });
  hidePart(getPart(container, "post"));
  hidePart(getPart(container, "from-card"));

  const viewsEl = getPart(container, "views");
  const likesEl = getPart(container, "likes");
  if (viewsEl) viewsEl.textContent = "0";
  if (likesEl) likesEl.textContent = "0";

  const cursor = getPart(container, "cursor");
  runner.play(
    cursor,
    [
      { opacity: 0, transform: "translate(90px, 120px)" },
      { opacity: 1, transform: "translate(90px, 120px)", offset: 0.25 },
      { opacity: 1, transform: "translate(0, 0)" },
    ],
    900,
    { delay: 300, easing: "cubic-bezier(0.45, 0, 0.2, 1)" }
  );

  runner.later(1220, () =>
    runner.play(
      getPart(container, "connect-button"),
      [{ transform: "scale(1)" }, { transform: "scale(0.94)" }, { transform: "scale(1)" }],
      200,
      { easing: "ease-out", end: "release" }
    )
  );
  runner.later(1300, () => {
    if (action) action.dataset.state = "loading";
  });
  runner.later(1900, () => {
    if (action) action.dataset.state = "ok";
    runner.play(
      getPart(container, "connected"),
      [
        { opacity: 0, transform: "scale(0.7)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      420,
      { easing: EASE_SPRING }
    );
    runner.play(
      cursor,
      [
        { opacity: 1, transform: "translate(0, 0)" },
        { opacity: 0, transform: "translate(10px, 10px)" },
      ],
      300,
      { delay: 200 }
    );
  });

  runner.later(2150, () => {
    runner.play(getPart(container, "placeholder"), [{ opacity: 1 }, { opacity: 0 }], 300);
    runner.play(
      getPart(container, "post"),
      [
        { opacity: 0, transform: "translateX(24px)" },
        { opacity: 1, transform: "none" },
      ],
      560
    );
  });

  runner.later(2550, () => {
    runner.play(
      getPart(container, "from-card"),
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "none" },
      ],
      460
    );
    runner.later(150, () => {
      countUp(runner, viewsEl, 1284302, 900);
      countUp(runner, likesEl, 96410, 900);
    });
  });
}

/**
 * State 2 Visual (CLIPSTER Step 2): Creator profile + Recent posts real-view score bars + overlapping Track record 10-clip grid.
 */
function TrackRecordVisual({ layout }: { layout: LayoutPositions }) {
  return (
    <>
      <div
        data-part="recent-card"
        data-alone={layout.recentAlone}
        className={`bg-interface-surface-canvas border-interface-outline-default shadow-[0_12px_30px_rgba(7,9,13,0.10)] gap-sm absolute z-[1] flex w-[318px] flex-col rounded-[20px] border p-[18px] ${layout.recentCard}`}
      >
        <div className="pb-sm flex items-center gap-[10px]">
          <img
            src="/landing/anti-fraud/avatar-loopdive.jpg"
            alt="@loopdive"
            width={36}
            height={36}
            className="size-[36px] rounded-full object-cover"
          />
          <div className="text-text-default gap-xs flex flex-col leading-normal">
            <span className="text-[15px] font-semibold">@loopdive</span>
            <span className="text-[12px] text-text-subtle">Creator since March</span>
          </div>
        </div>

        <div className="text-text-default pb-xs pt-s flex justify-between text-[11px] font-medium uppercase leading-normal tracking-[0.44px]">
          <span>Recent posts</span>
          <span>Real views</span>
        </div>

        {RECENT_POSTS.map((post) => (
          <div key={post.when} data-part="recent-row" className="py-s flex items-center gap-[10px]">
            <span className="relative h-[39px] w-[22px] shrink-0 overflow-hidden rounded-[5px]">
              <img
                src={`/landing/hero-videos/post-${post.clip}.jpg`}
                alt=""
                className="size-full object-cover"
              />
            </span>
            <span className="text-text-default w-[86px] text-[13px] font-medium leading-normal">
              {post.when}
            </span>
            <span className="bg-interface-outline-default h-[6px] w-[112px] overflow-hidden rounded-[3px]">
              <span
                data-part="score-fill"
                data-score={post.score}
                className={`block h-full rounded-[3px] ${
                  post.score < 90 ? "bg-[#F59E0B]" : "bg-[#10B981]"
                }`}
                style={{ width: `${post.score}%` }}
              />
            </span>
            <span className="text-text-default text-[13px] font-semibold leading-normal tabular-nums">
              {post.score}%
            </span>
          </div>
        ))}
      </div>

      <div
        data-part="record-card"
        className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_14px_34px_rgba(7,9,13,0.12)] gap-ml p-lg absolute z-[2] flex w-[236px] flex-col rounded-[20px] border ${layout.recordCard}`}
      >
        <div className="text-text-subtle flex justify-between font-medium leading-normal">
          <span className="text-[11px] uppercase tracking-[0.44px]">Track record</span>
          <span data-part="record-count" data-end="42 checked" className="text-[12px]">
            42 checked
          </span>
        </div>

        <div className="gap-sm flex flex-wrap">
          {TRACK_RECORD_THUMBS.map((clipId, idx) => (
            <span
              key={`${clipId}-${idx}`}
              data-part="record-thumb"
              className={`relative h-[62px] w-[35px] overflow-hidden rounded-[6px] ${
                idx === 6 ? "border-[#F59E0B] border-2" : ""
              }`}
            >
              <img
                src={`/landing/hero-videos/post-${clipId}.jpg`}
                alt=""
                className="size-full object-cover"
              />
            </span>
          ))}
        </div>

        <div data-part="record-clean" className="gap-sm text-text-default flex items-center">
          <Check className="text-text-positive size-[14px]" />
          <span className="text-[12px] font-medium leading-normal">41 of 42 posts clean</span>
        </div>
      </div>
    </>
  );
}

function playTrackRecord(runner: TrustRunner, container: HTMLElement) {
  const recentCard = getPart(container, "recent-card");
  const recordCard = getPart(container, "record-card");
  const aloneTransform = recentCard?.dataset.alone ?? "translate(111px, 14px)";

  runner.play(
    recentCard,
    [
      { opacity: 0, transform: "translate(111px, 30px)" },
      { opacity: 1, transform: aloneTransform },
    ],
    520
  );

  getParts(container, "recent-row").forEach((row, idx) => {
    runner.play(row, [{ opacity: 0 }, { opacity: 1 }], 300, { delay: 200 + 80 * idx });
  });

  getParts(container, "score-fill").forEach((bar, idx) => {
    runner.play(
      bar,
      [{ width: "0%" }, { width: `${bar.dataset.score ?? 95}%` }],
      350,
      { delay: 320 + 80 * idx, easing: "cubic-bezier(0.4, 0, 0.2, 1)", end: "release" }
    );
  });

  hidePart(recordCard, { transform: "translate(-40px, 16px)" });
  const recordCount = getPart(container, "record-count");
  if (recordCount) recordCount.textContent = "41 checked";
  const thumbs = getParts(container, "record-thumb");
  thumbs.forEach((th) => hidePart(th));

  runner.later(1500, () => {
    runner.play(
      recentCard,
      [{ transform: aloneTransform }, { transform: "none" }],
      640
    );
    runner.play(
      recordCard,
      [
        { opacity: 0, transform: "translate(-40px, 16px)" },
        { opacity: 1, transform: "none" },
      ],
      640,
      { delay: 120 }
    );
    thumbs.forEach((th, idx) => {
      runner.play(
        th,
        [
          { opacity: 0, transform: "scale(0.6)" },
          { opacity: 1, transform: "none" },
        ],
        280,
        { delay: 380 + 25 * idx }
      );
    });
    runner.later(380 + (thumbs.length - 1) * 25, () => {
      if (recordCount) recordCount.textContent = "42 checked";
    });
  });
}

/**
 * State 3 Visual (CLIPSTER Step 3): Campaign verification scan grid + overlapping Blocked across other campaigns card.
 */
function CaughtBlockedVisual({ layout }: { layout: LayoutPositions }) {
  return (
    <>
      <div
        data-part="campaign-card"
        data-alone={layout.campaignAlone}
        className={`bg-interface-surface-canvas border-interface-outline-default shadow-[0_12px_30px_rgba(7,9,13,0.10)] absolute z-[1] flex w-[300px] flex-col gap-[14px] rounded-[20px] border p-[18px] ${layout.campaignCard}`}
      >
        <div className="flex items-start justify-between">
          <div className="gap-md flex items-center">
            <span className="shadow-[0_4px_10px_rgba(7,9,13,0.12)] relative size-[36px] shrink-0 overflow-hidden rounded-[8px]">
              <img
                src="/landing/anti-fraud/trust/campaign-joe-rogan.png"
                alt="Joe Rogan [CLIPPING]"
                className="size-full object-cover"
              />
            </span>
            <div className="gap-xs flex flex-col leading-normal">
              <span className="text-text-subtle text-[11px] font-bold uppercase tracking-[0.66px]">
                Campaign
              </span>
              <span className="text-text-default text-[14px] font-semibold">
                Joe Rogan [CLIPPING]
              </span>
            </div>
          </div>

          <span
            data-part="campaign-status"
            data-state="caught"
            data-end-state="caught"
            className="group text-[12px] font-medium leading-normal"
          >
            <span className="text-text-default hidden group-data-[state=analyzing]:block">
              Analyzing…
            </span>
            <span className="text-[#DC2626] gap-s hidden items-center group-data-[state=caught]:flex">
              <ShieldMaskIcon className="size-[14px]" />
              Caught
            </span>
          </span>
        </div>

        <div className="flex flex-wrap justify-between gap-y-[8px]">
          {CAMPAIGN_POST_THUMBS.map((clipId, idx) => (
            <span
              key={clipId}
              data-part="campaign-post"
              data-state={CAUGHT_INDICES.has(idx) ? "caught" : "clean"}
              data-end-state={CAUGHT_INDICES.has(idx) ? "caught" : "clean"}
              className="shadow-[0_4px_10px_rgba(7,9,13,0.12)] data-[state=current]:border-text-default data-[state=caught]:border-[#DC2626] group relative h-[100px] w-[56px] overflow-hidden rounded-[9px] transition-opacity duration-300 data-[state=caught]:border-2 data-[state=current]:border-2 data-[state=clean]:opacity-35 data-[state=waiting]:opacity-35"
            >
              <img
                src={`/landing/hero-videos/post-${clipId}.jpg`}
                alt=""
                className="size-full object-cover"
              />
              <span
                data-part="campaign-badge-ok"
                className="bg-[#10B981] absolute left-[34px] top-[4px] hidden size-[18px] items-center justify-center rounded-full group-data-[state=checked]:flex"
              >
                <Check className="size-[12px] text-white stroke-[2.5]" />
              </span>
              <span
                data-part="campaign-badge-caught"
                className="bg-[#DC2626] text-white absolute left-[32px] top-[2px] hidden size-[18px] items-center justify-center rounded-full group-data-[state=caught]:flex"
              >
                <ShieldMaskIcon className="size-[12px]" />
              </span>
              <span
                data-part="campaign-sweep"
                className="bg-[#10B981] absolute left-0 top-0 hidden h-[2px] w-full shadow-[0_0_8px_#10B981] group-data-[state=current]:block"
              />
            </span>
          ))}
        </div>

        <div
          data-part="campaign-footer"
          data-state="caught"
          data-end-state="caught"
          className="group leading-normal"
        >
          <span
            data-part="campaign-progress"
            className="text-text-default hidden text-[12px] font-medium group-data-[state=analyzing]:block"
          >
            0 of 8 checked
          </span>
          <span className="text-text-default gap-sm hidden items-center text-[13px] font-medium group-data-[state=caught]:flex">
            <ShieldMaskIcon className="text-[#DC2626] size-[14px]" />
            Pattern found: fake engagement
          </span>
        </div>
      </div>

      <div
        data-part="other-card"
        className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_14px_34px_rgba(7,9,13,0.12)] px-lg absolute z-[2] flex w-[248px] flex-col rounded-[20px] border pb-[12px] pt-[14px] ${layout.otherCard}`}
      >
        <div className="pb-md gap-xs flex flex-col leading-normal">
          <span className="text-text-default text-[11px] font-bold uppercase tracking-[0.66px]">
            Other campaigns
          </span>
          <span className="text-text-subtle text-[12px]">Same pattern, blocked on each</span>
        </div>

        {OTHER_CAMPAIGNS.map((camp) => (
          <div
            key={camp.name}
            className="border-interface-outline-default flex items-center justify-between border-b py-[7px]"
          >
            <span className="gap-md flex items-center">
              <span className="relative size-[24px] shrink-0 overflow-hidden rounded-[6px]">
                <img
                  src={`/landing/anti-fraud/trust/${camp.cover}`}
                  alt=""
                  className="size-full object-cover"
                />
              </span>
              <span className="text-text-default text-[12px] font-medium leading-normal">
                {camp.name}
              </span>
            </span>
            <span
              data-part="blocked"
              className="text-[#DC2626] gap-s flex origin-right items-center text-[12px] font-medium leading-normal"
            >
              <ShieldMaskIcon className="size-[14px]" />
              Blocked
            </span>
          </div>
        ))}

        <span data-part="other-more" className="text-text-subtle pt-[10px] text-[12px] leading-normal">
          and every new campaign
        </span>
      </div>
    </>
  );
}

function playCaughtBlocked(runner: TrustRunner, container: HTMLElement) {
  const campaignCard = getPart(container, "campaign-card");
  const otherCard = getPart(container, "other-card");
  const aloneTransform = campaignCard?.dataset.alone ?? "translate(111px, 14px)";
  const statusEl = getPart(container, "campaign-status");
  const footerEl = getPart(container, "campaign-footer");
  const progressEl = getPart(container, "campaign-progress");
  const postEls = getParts(container, "campaign-post");

  if (statusEl) statusEl.dataset.state = "analyzing";
  if (footerEl) footerEl.dataset.state = "analyzing";
  if (progressEl) progressEl.textContent = "0 of 8 checked";
  postEls.forEach((p) => {
    p.dataset.state = "waiting";
  });

  runner.play(
    campaignCard,
    [
      { opacity: 0, transform: "translate(111px, 30px)" },
      { opacity: 1, transform: aloneTransform },
    ],
    520
  );
  hidePart(otherCard);

  postEls.forEach((postEl, idx) => {
    runner.later(450 + 190 * idx, () => {
      postEl.dataset.state = "current";
      runner.play(
        postEl.querySelector('[data-part="campaign-sweep"]'),
        [{ transform: "translateY(0)" }, { transform: "translateY(98px)" }],
        170,
        { easing: "linear", end: "release" }
      );
      runner.later(180, () => {
        postEl.dataset.state = "checked";
        runner.play(
          postEl.querySelector('[data-part="campaign-badge-ok"]'),
          [
            { opacity: 0, transform: "scale(0.5)" },
            { opacity: 1, transform: "none" },
          ],
          240,
          { easing: EASE_SPRING, end: "release" }
        );
        if (progressEl) progressEl.textContent = `${idx + 1} of 8 checked`;
      });
    });
  });

  const scanFinishMs = 450 + 190 * postEls.length;
  runner.later(scanFinishMs + 250, () => {
    postEls.forEach((postEl, idx) => {
      const caught = CAUGHT_INDICES.has(idx);
      postEl.dataset.state = caught ? "caught" : "clean";
      if (caught) {
        runner.play(
          postEl.querySelector('[data-part="campaign-badge-caught"]'),
          [
            { opacity: 0, transform: "scale(0.5)" },
            { opacity: 1, transform: "none" },
          ],
          380,
          { easing: EASE_SPRING, end: "release" }
        );
        runner.play(
          postEl,
          [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
          380,
          { end: "release" }
        );
      }
    });
    if (statusEl) statusEl.dataset.state = "caught";
    if (footerEl) footerEl.dataset.state = "caught";
    runner.play(footerEl, [{ opacity: 0 }, { opacity: 1 }], 300, { end: "release" });
  });

  runner.later(scanFinishMs + 1100, () => {
    runner.play(campaignCard, [{ transform: aloneTransform }, { transform: "none" }], 640);
    runner.play(
      otherCard,
      [
        { opacity: 0, transform: "translate(-40px, 16px)" },
        { opacity: 1, transform: "none" },
      ],
      640,
      { delay: 120 }
    );
    getParts(container, "blocked").forEach((badge, idx) => {
      runner.play(
        badge,
        [
          { opacity: 0, transform: "scale(0.8)" },
          { opacity: 1, transform: "none" },
        ],
        380,
        { delay: 560 + 110 * idx, easing: EASE_SPRING }
      );
    });
    runner.play(getPart(container, "other-more"), [{ opacity: 0 }, { opacity: 1 }], 400, {
      delay: 560 + 110 * OTHER_CAMPAIGNS.length + 100,
    });
  });
}

const SLIDE_PLAYERS = [playConnectAccounts, playTrackRecord, playCaughtBlocked];

function useTrustShowcase() {
  const bandRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const runnerRef = useRef<TrustRunner | null>(null);
  const barAnimRef = useRef<Animation | null>(null);
  const inViewRef = useRef(false);

  const goTo = (nextIdx: number) => {
    setActive((nextIdx + TRUST_STEPS.length) % TRUST_STEPS.length);
  };

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowIn = Boolean(entry?.isIntersecting);
        if (nowIn !== inViewRef.current) {
          inViewRef.current = nowIn;
          if (nowIn) {
            setEntered(true);
            setReplayCount((c) => c + 1);
          } else {
            runnerRef.current?.stop();
            barAnimRef.current?.pause();
            band.querySelectorAll("video").forEach((v) => v.pause());
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(band);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const band = bandRef.current;
    if (!band || !entered) return;

    const fills = Array.from(band.querySelectorAll<HTMLElement>('[data-part="step-fill"]'));
    fills.forEach((fill, idx) => {
      fill.getAnimations().forEach((a) => a.cancel());
      fill.style.transform = idx === active && reducedMotion ? "scaleX(1)" : "scaleX(0)";
    });

    const visuals = Array.from(band.querySelectorAll<HTMLElement>("[data-visual]"));
    runnerRef.current?.stop();
    visuals.forEach(resetVisualDOM);
    band.querySelectorAll("video").forEach((v) => v.pause());
    barAnimRef.current = null;

    if (reducedMotion) {
      if (active === 0) {
        const v = visuals[0]?.querySelector("video");
        if (v) v.play().catch(() => {});
      }
      return;
    }

    const runner = createTrustRunner();
    runnerRef.current = runner;
    const activeVisual = visuals[active];
    if (activeVisual) SLIDE_PLAYERS[active]?.(runner, activeVisual);

    const activeFill = fills[active];
    if (!activeFill) return () => runner.stop();

    const barAnim = activeFill.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 7000, easing: "linear", fill: "forwards" }
    );
    barAnimRef.current = barAnim;
    if (!inViewRef.current) barAnim.pause();
    barAnim.onfinish = () => setActive((prev) => (prev + 1) % TRUST_STEPS.length);

    return () => {
      barAnim.onfinish = null;
      barAnim.cancel();
      runner.stop();
    };
  }, [active, entered, reducedMotion, replayCount]);

  useEffect(() => () => runnerRef.current?.stop(), []);

  return { bandRef, active, goTo };
}

function DesktopTrustShowcase() {
  const { bandRef, active, goTo } = useTrustShowcase();

  return (
    <div className="flex w-full flex-col items-center gap-[48px]">
      <h3 className="text-text-default text-center text-[36px] font-bold leading-[1.1] tracking-[-0.9px]">
        Checks that get sharper
        <br />
        with every campaign
      </h3>

      <div ref={bandRef} className="flex w-full max-w-[1200px] items-center gap-[56px]">
        {/* Left Step Selectors + Animated Active Underline */}
        <div className="flex min-w-0 flex-1 flex-col">
          {TRUST_STEPS.map((step, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={step.title}
                type="button"
                aria-current={isSelected ? "step" : undefined}
                onClick={() => goTo(idx)}
                className="py-xl flex w-full cursor-pointer flex-col gap-[10px] rounded-xs text-left focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-4"
              >
                <span className="bg-interface-outline-default h-[2px] w-full overflow-hidden rounded-[1px]">
                  <span
                    data-part="step-fill"
                    className="bg-[#0055AA] block h-full w-full origin-left will-change-transform [transform:scaleX(0)]"
                  />
                </span>
                <span
                  className={`text-[20px] font-semibold leading-normal tracking-[-0.2px] transition-colors duration-300 ${
                    isSelected ? "text-text-default" : "text-text-subtle hover:text-text-default"
                  }`}
                >
                  {step.title}
                </span>
                <span
                  aria-hidden={!isSelected}
                  className={`grid transition-[grid-template-rows,opacity] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="text-text-subtle text-copy-body-regular overflow-hidden">
                    {step.copy}
                  </span>
                </span>
              </button>
            );
          })}

          <div className="gap-md flex pt-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => goTo(active - 1)}
              className="bg-interface-surface-default border-interface-outline-default hover:bg-interface-surface-highlighted inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2"
            >
              <ChevronLeft className="size-4 text-text-default" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => goTo(active + 1)}
              className="bg-interface-surface-default border-interface-outline-default hover:bg-interface-surface-highlighted inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2"
            >
              <ChevronRight className="size-4 text-text-default" />
            </button>
          </div>
        </div>

        {/* Right Interactive 640x440 Visual Panel */}
        <div
          aria-hidden="true"
          className="bg-interface-surface-default border-interface-outline-default shadow-[0_12px_36px_rgba(7,9,13,0.10)] relative h-[440px] w-[640px] shrink-0 overflow-hidden rounded-[28px] border-[1px]"
        >
          {[ConnectAccountsVisual, TrackRecordVisual, CaughtBlockedVisual].map((VisualComp, idx) => (
            <div
              key={idx}
              data-visual="true"
              data-active={idx === active}
              className={`absolute -inset-px transition-opacity duration-[240ms] ${
                idx === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              style={{ transitionTimingFunction: EASE_OUT }}
            >
              <VisualComp layout={DESKTOP_LAYOUT} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileTrustShowcase() {
  const { bandRef, active, goTo } = useTrustShowcase();
  const stageOuterRef = useRef<HTMLDivElement>(null);
  const stageInnerRef = useRef<HTMLDivElement>(null);
  const activeStep = TRUST_STEPS[active];

  useEffect(() => {
    const outer = stageOuterRef.current;
    const inner = stageInnerRef.current;
    if (!outer || !inner) return;

    let prevWidth = -1;
    let rafId = 0;

    const ro = new ResizeObserver(() => {
      if (outer.offsetWidth === prevWidth) return;
      prevWidth = outer.offsetWidth;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scale = (prevWidth - 32) / 401.25;
        const x = 15 - 20 * scale;
        const y = 15 - 20 * scale;
        const height = 32 + 510 * scale;
        inner.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        outer.style.height = `${height}px`;
      });
    });

    ro.observe(outer);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-[20px]">
      <h3 className="text-text-default text-center text-[28px] font-bold leading-[1.1] tracking-[-0.7px]">
        Checks that get sharper
        <br />
        with every campaign
      </h3>

      <div ref={bandRef} className="flex flex-col gap-[20px]">
        <div
          ref={stageOuterRef}
          aria-hidden="true"
          className="bg-interface-surface-default border-interface-outline-default shadow-[0_10px_28px_rgba(7,9,13,0.10)] relative h-[440px] w-full overflow-hidden rounded-xl border-[1px]"
        >
          <div
            ref={stageInnerRef}
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: 441.25, height: 550, transform: "translate(-1px, -1px) scale(0.8)" }}
          >
            {[ConnectAccountsVisual, TrackRecordVisual, CaughtBlockedVisual].map(
              (VisualComp, idx) => (
                <div
                  key={idx}
                  data-visual="true"
                  data-active={idx === active}
                  className={`absolute inset-0 transition-opacity duration-[240ms] ${
                    idx === active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  style={{ transitionTimingFunction: EASE_OUT }}
                >
                  <VisualComp layout={MOBILE_LAYOUT} />
                </div>
              )
            )}
          </div>
        </div>

        {/* Segment Progress Bars + Arrows */}
        <div className="gap-md flex items-center">
          <div className="gap-sm flex flex-1">
            {TRUST_STEPS.map((step, idx) => (
              <button
                key={step.title}
                type="button"
                aria-label={`Step ${idx + 1}: ${step.title}`}
                aria-current={idx === active ? "step" : undefined}
                onClick={() => goTo(idx)}
                className="py-ml flex-1 cursor-pointer"
              >
                <span className="bg-interface-outline-default block h-[3px] w-full overflow-hidden rounded-[2px]">
                  <span
                    data-part="step-fill"
                    className="bg-[#0055AA] block h-full w-full origin-left will-change-transform [transform:scaleX(0)]"
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="gap-md flex">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => goTo(active - 1)}
              className="bg-interface-surface-default border-interface-outline-default hover:bg-interface-surface-highlighted inline-flex size-8 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95"
            >
              <ChevronLeft className="size-4 text-text-default" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => goTo(active + 1)}
              className="bg-interface-surface-default border-interface-outline-default hover:bg-interface-surface-highlighted inline-flex size-8 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95"
            >
              <ChevronRight className="size-4 text-text-default" />
            </button>
          </div>
        </div>

        <div aria-live="polite" className="gap-md flex flex-col">
          <span className="text-text-subtle text-[12px] font-medium leading-normal tracking-[0.24px]">
            {active + 1} of {TRUST_STEPS.length}
          </span>
          <span className="text-text-default text-[20px] font-semibold leading-[1.25] tracking-[-0.2px]">
            {activeStep.title}
          </span>
          <span className="text-text-subtle text-[15px] leading-[1.5]">{activeStep.copy}</span>
        </div>
      </div>
    </div>
  );
}

export function AntiFraudTrustSection() {
  return (
    <div className="mt-2xl w-full">
      <div className="hidden lg:block">
        <DesktopTrustShowcase />
      </div>
      <div className="lg:hidden">
        <MobileTrustShowcase />
      </div>
    </div>
  );
}
