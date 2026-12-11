"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, X } from "lucide-react";
import { ScrollReveal } from "./MotionPrimitives";
import { AntiFraudTrustSection } from "./AntiFraudTrustSection";

type SocialPlatform = "tiktok" | "instagram" | "youtube" | "x";

interface PipelinePost {
  handle: string;
  platform: SocialPlatform;
  avatar: string;
  clip: number;
}

/**
 * Pipeline submissions modeled after CLIPSTER's anti-fraud sequence.
 * Asset note: www.clipster.com.zip contains only post-35.mp4 among the original
 * 8 anti-fraud clip IDs (post-{68,36,38,78,37,25,71}.mp4 are absent from the archive).
 * Post #1 keeps post-35.mp4, and posts 2-8 use the remaining genuine .mp4/.jpg pairs
 * present in public/landing/hero-videos/ so every clip rotation renders live video.
 */
const PIPELINE_POSTS: PipelinePost[] = [
  { handle: "@animeclips", platform: "tiktok", avatar: "animeclips.png", clip: 35 },
  { handle: "@kira.edits", platform: "instagram", avatar: "kira-edits.png", clip: 41 },
  { handle: "@nightdrivefm", platform: "youtube", avatar: "nightdrivefm.png", clip: 43 },
  { handle: "@vee.drive", platform: "tiktok", avatar: "vee-drive.png", clip: 46 },
  { handle: "@lumen.cuts", platform: "instagram", avatar: "lumen-cuts.jpg", clip: 49 },
  { handle: "@loopdive", platform: "instagram", avatar: "loopdive.jpg", clip: 42 },
  { handle: "@art.byuknow", platform: "tiktok", avatar: "art-byuknow.jpg", clip: 50 },
  { handle: "@noir_xzyy", platform: "tiktok", avatar: "noir-xzyy.jpg", clip: 47 },
];

const POST_TIMES = [
  "just now",
  "1 min ago",
  "3 min ago",
  "6 min ago",
  "9 min ago",
  "12 min ago",
  "15 min ago",
  "18 min ago",
];

const CHECK_NAMES = ["AI scan", "Engagement", "Device match", "Trust score"];

const MOBILE_STEPS = [
  {
    title: "Submitted",
    copy: "A creator posts to your campaign and submits it for review.",
  },
  {
    title: "Checked",
    copy: "AI-enhanced checks look at every post from several angles, and against your brief.",
  },
  {
    title: "Decided",
    copy: "Likely fraud is rejected. Unclear cases go to a moderator, and cheaters get banned.",
  },
  {
    title: "Re-checked",
    copy: "Every live post is checked again on each refresh, 24/7.",
  },
];

const DESKTOP_STAGES = [
  {
    title: "Submitted",
    copy: "A creator posts to your campaign and submits it for review.",
    className: "left-[47px] w-[300px]",
  },
  {
    title: "Checked",
    copy: "AI-enhanced checks look at every post from several angles, and against your brief.",
    className: "left-[439px] w-[320px]",
  },
  {
    title: "Decided",
    copy: "Likely fraud is rejected. Unclear cases go to a moderator, and cheaters get banned.",
    className: "left-[851px] w-[300px]",
  },
];

const DESKTOP_ROW_Y = [178.5, 248.5, 318.5, 388.5];
const DESKTOP_OUT = { x: 346.5, y: 189 };
const DESKTOP_IN = { x: 851, y: 285 };
const DESKTOP_LOOP_START = { x: 927.5, y: 421 };
const DESKTOP_LOOP_END = { x: 197, y: 421 };
const DESKTOP_LOOP_D = `M${DESKTOP_LOOP_START.x} ${DESKTOP_LOOP_START.y} V453 Q${DESKTOP_LOOP_START.x} 473 ${
  DESKTOP_LOOP_START.x - 20
} 473 H${DESKTOP_LOOP_END.x + 20} Q${DESKTOP_LOOP_END.x} 473 ${DESKTOP_LOOP_END.x} 453 V${
  DESKTOP_LOOP_END.y
}`;

const DESKTOP_PORTS = [
  DESKTOP_OUT,
  ...DESKTOP_ROW_Y.flatMap((y) => [
    { x: 438.5, y },
    { x: 758.5, y },
  ]),
  DESKTOP_IN,
  DESKTOP_LOOP_START,
  DESKTOP_LOOP_END,
];

const MOBILE_ROW_Y = [65, 111, 157, 203];
const MOBILE_LOOP_D =
  "M290.75 200 V263.75 Q290.75 277.75 276.75 277.75 H51.75 Q37.75 277.75 37.75 263.75 V221.75";

function cubicCurve(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  return `M${x1} ${y1} C${x1 + 0.55 * dx} ${y1} ${x1 + 0.45 * dx} ${y2} ${x2} ${y2}`;
}

function formatNumber(n: number): string {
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

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const STOP_SIGNAL = Symbol("pipeline-stop");

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

interface AnimationRunner {
  later: (ms: number, fn: () => void) => void;
  wait: (ms: number) => Promise<void>;
  play: (
    el: Element | null,
    keyframes: Keyframe[],
    duration: number,
    opts?: { delay?: number; easing?: string; end?: "commit" | "release" }
  ) => void;
  frames: (duration: number, onFrame: (progress: number) => void) => Promise<void>;
  stop: () => void;
}

function createRunner(): AnimationRunner {
  let stopped = false;
  const anims = new Set<Animation>();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const rejectors = new Set<() => void>();

  const later = (ms: number, fn: () => void) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!stopped) fn();
    }, ms);
    timers.add(id);
  };

  return {
    later,
    wait: (ms) =>
      new Promise<void>((resolve, reject) => {
        if (stopped) return reject(STOP_SIGNAL);
        const abort = () => reject(STOP_SIGNAL);
        rejectors.add(abort);
        later(ms, () => {
          rejectors.delete(abort);
          resolve();
        });
      }),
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
    frames: (duration, onFrame) =>
      new Promise<void>((resolve, reject) => {
        if (stopped) return reject(STOP_SIGNAL);
        const start = performance.now();
        const abort = () => reject(STOP_SIGNAL);
        rejectors.add(abort);
        const step = () => {
          if (stopped) return;
          const progress = Math.min(1, (performance.now() - start) / duration);
          onFrame(progress);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            rejectors.delete(abort);
            resolve();
          }
        };
        requestAnimationFrame(step);
      }),
    stop: () => {
      stopped = true;
      timers.forEach(clearTimeout);
      timers.clear();
      rejectors.forEach((rej) => rej());
      rejectors.clear();
      anims.forEach((a) => a.cancel());
      anims.clear();
    },
  };
}

interface PipelineState {
  posts: PipelinePost[];
  selected: string | null;
  flagged: string | null;
}

function usePipelineDiagram({ width, canGrow = false }: { width: number; canGrow?: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [state, setState] = useState<PipelineState>(() => ({
    posts: PIPELINE_POSTS,
    selected: PIPELINE_POSTS[0].handle,
    flagged: null,
  }));
  const stateRef = useRef(state);
  const updateState = (updater: (prev: PipelineState) => PipelineState) => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    setState(next);
  };

  useEffect(() => {
    const frame = frameRef.current;
    const card = cardRef.current;
    if (!frame || !card) return;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const ratio = entry.contentRect.width / width;
      card.style.transform = `scale(${canGrow ? ratio : Math.min(1, ratio)})`;
    });
    ro.observe(frame);
    return () => ro.disconnect();
  }, [width, canGrow]);

  useEffect(() => {
    const root = cardRef.current;
    if (!root) return;

    const getPart = <T extends Element = HTMLElement>(name: string) =>
      root.querySelector<T>(`[data-part="${name}"]`);
    const getAll = <T extends Element = HTMLElement>(name: string) =>
      Array.from(root.querySelectorAll<T>(`[data-part="${name}"]`));

    const setVideoState = (clipId: number, active: boolean) => {
      const clipBox = getAll("clip").find((el) => el.dataset.clip === String(clipId));
      const video = clipBox?.querySelector("video");
      if (!video) return;
      if (active) {
        if (video.preload === "none") {
          video.preload = "auto";
          video.load();
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const preloadClip = (clipId: number) => {
      const clipBox = getAll("clip").find((el) => el.dataset.clip === String(clipId));
      const video = clipBox?.querySelector("video");
      if (video && video.preload === "none") {
        video.preload = "auto";
        video.load();
      }
    };

    const showOnlyClip = (clipId: number) => {
      getAll("clip").forEach((el) => {
        const active = el.dataset.clip === String(clipId);
        el.style.opacity = active ? "1" : "0";
        el.style.zIndex = active ? "1" : "0";
        setVideoState(Number(el.dataset.clip), active);
      });
    };

    if (reducedMotion) {
      showOnlyClip(PIPELINE_POSTS[0].clip);
      return () => {
        getAll<HTMLVideoElement>("clip video").forEach((v) => v.pause());
      };
    }

    const moveDot = (dot: SVGElement | null, pt: { x: number; y: number }) => {
      dot?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    };

    const glideAlongPath = (
      runner: AnimationRunner,
      dot: SVGElement | null,
      path: SVGPathElement,
      ms: number,
      ease: (t: number) => number,
      from = 0,
      to = path.getTotalLength()
    ) =>
      runner.frames(ms, (p) => {
        moveDot(dot, path.getPointAtLength(from + (to - from) * ease(p)));
      });

    const glideStraight = (
      runner: AnimationRunner,
      dot: SVGElement | null,
      from: { x: number; y: number },
      to: { x: number; y: number },
      ms: number
    ) =>
      runner.frames(ms, (p) => {
        moveDot(dot, { x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p });
      });

    const stopLengthCache = new WeakMap<SVGPathElement, number>();
    const getStopLen = (path: SVGPathElement) => {
      const cached = stopLengthCache.get(path);
      if (cached !== undefined) return cached;
      const stopX = Number(path.dataset.stopX ?? 0);
      let lo = 0;
      let hi = path.getTotalLength();
      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x > stopX) lo = mid;
        else hi = mid;
      }
      stopLengthCache.set(path, lo);
      return lo;
    };

    const runRecheckLoop = async (runner: AnimationRunner) => {
      const loopPath = getPart<SVGPathElement>("loop");
      const mainDot = getPart<SVGElement>("pulse");
      const loopChip = getPart("loop-chip");
      if (!loopPath || !mainDot || !loopChip) return;

      const fullLen = loopPath.getTotalLength();
      const midLen = getStopLen(loopPath);

      moveDot(mainDot, loopPath.getPointAtLength(0));
      mainDot.style.opacity = "1";
      runner.play(loopChip, [{ transform: "scale(1)" }, { transform: "scale(1.06)" }], 300, {
        delay: 450,
      });

      await glideAlongPath(runner, mainDot, loopPath, 750, easeOutCubic, 0, midLen);

      runner.play(
        getPart("loop-icon"),
        [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
        280,
        { easing: "cubic-bezier(0.65, 0, 0.35, 1)", end: "release" }
      );
      runner.play(
        getPart("loop-flash"),
        [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }],
        280,
        { end: "release" }
      );

      await runner.wait(280);
      runner.play(loopChip, [{ transform: "scale(1.06)" }, { transform: "scale(1)" }], 300);
      await glideAlongPath(runner, mainDot, loopPath, 700, easeInOutCubic, midLen, fullLen);
      mainDot.style.opacity = "0";
    };

    const runCheckCycle = async (runner: AnimationRunner, isFraudCycle: boolean) => {
      const fanPaths = getAll<SVGPathElement>("fan");
      const convPaths = getAll<SVGPathElement>("conv");
      const wires = [...fanPaths, ...convPaths];
      const dots = [getPart<SVGElement>("pulse"), ...getAll<SVGElement>("pulse-split")].filter(
        Boolean
      ) as SVGElement[];

      root.querySelectorAll("[data-part]").forEach((el) =>
        el.getAnimations().forEach((a) => a.cancel())
      );

      wires.forEach((path) => {
        const len = path.getTotalLength();
        path.style.opacity = "";
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      });
      convPaths.forEach((p) => delete p.dataset.bad);

      getAll("check").forEach((c) => {
        c.dataset.state = "idle";
        delete c.dataset.fail;
        delete c.dataset.dim;
      });
      getAll("check-fill").forEach((fill) => {
        fill.style.width = "0%";
      });

      const outcome = getPart("outcome");
      if (outcome) {
        outcome.dataset.state = "approved";
        outcome.style.opacity = "0";
        outcome.style.transform = "scale(1)";
      }

      ["chip-checked", "chip-real", "scan"].forEach((name) => {
        const el = getPart(name);
        if (el) el.style.opacity = "0";
      });
      dots.forEach((dot) => {
        dot.style.opacity = "0";
      });

      const loopChip = getPart("loop-chip");
      if (loopChip) loopChip.style.transform = "scale(1)";

      const currentPost = stateRef.current.posts[0];
      await runner.wait(120);

      // Step 1: Fan wires draw + dots split into 4 AI checks
      fanPaths.forEach((path, idx) => {
        const dot = dots[idx];
        const endPt = path.getPointAtLength(path.getTotalLength());
        if (dot) {
          moveDot(dot, path.getPointAtLength(0));
          runner.later(80 * idx, () => {
            runner.play(dot, [{ opacity: 0 }, { opacity: 1 }], 150);
            glideAlongPath(runner, dot, path, 500, easeOutCubic)
              .then(() =>
                glideStraight(runner, dot, endPt, { x: endPt.x + 24, y: endPt.y }, 160)
              )
              .catch(() => {});
          });
        }
        runner.play(
          path,
          [{ strokeDashoffset: path.style.strokeDashoffset }, { strokeDashoffset: 0 }],
          500,
          { delay: 80 * idx }
        );
      });

      await runner.wait(500);

      // Step 2: Evaluate each check sequentially
      const checkCards = getAll("check");
      for (const [idx, card] of checkCards.entries()) {
        const isBadCheck = isFraudCycle && idx === 1;
        card.dataset.state = "checking";

        if (isFraudCycle && idx === 3) {
          card.dataset.dim = "";
          await runner.wait(140);
          continue;
        }

        if (isBadCheck) card.dataset.fail = "";
        const targetWidth = isBadCheck ? "58%" : "100%";
        runner.play(
          card.querySelector('[data-part="check-fill"]'),
          [{ width: "0%" }, { width: targetWidth }],
          240,
          { easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
        );
        await runner.wait(250);
        card.dataset.state = isBadCheck ? "bad" : "pass";
        if (isBadCheck) {
          updateState((prev) => ({ ...prev, flagged: currentPost.handle }));
        }
        await runner.wait(30);
      }

      await runner.wait(110);

      // Step 3: Converge wires to Decided stage
      const drawConv = (path: SVGPathElement, delay = 0) =>
        runner.play(
          path,
          [{ strokeDashoffset: path.style.strokeDashoffset }, { strokeDashoffset: 0 }],
          400,
          { delay }
        );

      if (isFraudCycle && convPaths[1]) {
        convPaths[1].dataset.bad = "";
        drawConv(convPaths[1], 0);
      } else {
        convPaths.forEach((p, idx) => drawConv(p, 40 * idx));
      }

      convPaths.forEach((path, idx) => {
        const dot = dots[idx];
        if (!dot) return;
        if (isFraudCycle && idx !== 1) {
          dot.style.opacity = "0";
          return;
        }
        const startPt = path.getPointAtLength(0);
        const leadIn = { x: startPt.x - 24, y: startPt.y };
        const endPt = path.getPointAtLength(path.getTotalLength());
        moveDot(dot, leadIn);
        runner.later(isFraudCycle ? 0 : 40 * idx, () => {
          glideStraight(runner, dot, leadIn, startPt, 90)
            .then(() => glideAlongPath(runner, dot, path, 400, easeOutCubic))
            .then(() =>
              glideStraight(runner, dot, endPt, { x: endPt.x + 24, y: endPt.y }, 120)
            )
            .then(() => {
              dot.style.opacity = "0";
            })
            .catch(() => {});
        });
      });

      await runner.wait(420);

      // Step 4: Reveal Approved / Rejected outcome
      if (outcome) {
        if (isFraudCycle) outcome.dataset.state = "rejected";
        runner.play(
          outcome,
          [
            { opacity: 0, transform: "scale(0.9)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          420,
          { easing: EASE_SPRING }
        );
      }

      await runner.wait(300);

      const tile = getPart("tile");
      if (isFraudCycle) {
        runner.play(tile, [{ opacity: 1 }, { opacity: 0.55 }], 600);
        await runner.wait(1800);
        return;
      }

      // Step 5: Live laser scan sweep + counter increment on approved clips
      const scan = getPart("scan");
      if (scan) {
        scan.style.opacity = "1";
        runner.play(
          scan,
          [
            { transform: "translateY(-100px)", opacity: 0 },
            { transform: "translateY(-92px)", opacity: 1, offset: 0.06 },
            { transform: "translateY(171px)", opacity: 1 },
          ],
          1000,
          { easing: "cubic-bezier(0.45, 0, 0.9, 0.6)", end: "release" }
        );
      }

      const viewsEl = getPart("views");
      const baseViews = Number(viewsEl?.textContent?.replace(/\D/g, "")) || 1284302;
      const viewBump = 1500 + Math.floor(2500 * Math.random());
      await runner
        .frames(1000, (p) => {
          if (viewsEl) {
            viewsEl.textContent = formatNumber(Math.round(baseViews + viewBump * easeOutCubic(p)));
          }
        })
        .catch(() => {});

      if (scan) scan.style.opacity = "0";

      const checkedLabel = getPart("chip-checked-label");
      if (checkedLabel) checkedLabel.textContent = "Checked just now";
      const popKeyframes = [
        { opacity: 0, transform: "scale(0.9)" },
        { opacity: 1, transform: "scale(1)" },
      ];
      runner.play(getPart("chip-checked"), popKeyframes, 380, { easing: EASE_SPRING });
      runner.play(getPart("chip-real"), popKeyframes, 380, { easing: EASE_SPRING, delay: 90 });

      await runRecheckLoop(runner);
    };

    const advanceQueue = async (runner: AnimationRunner) => {
      const scaleFactor = root.getBoundingClientRect().width / root.offsetWidth || 1;
      const rowTops = new Map(
        getAll("row").map((el) => [el.dataset.handle, el.getBoundingClientRect().top])
      );
      const finishedPost = stateRef.current.posts[0];

      updateState((prev) => ({
        posts: [...prev.posts.slice(1), prev.posts[0]],
        selected: prev.posts[1]?.handle ?? null,
        flagged: null,
      }));

      // Allow React commit before measuring shifted row positions
      await runner.wait(16);

      getAll("row").forEach((rowEl) => {
        if (rowEl.dataset.handle === finishedPost.handle) {
          runner.play(
            rowEl,
            [{ opacity: 0, transform: "translateY(16px)", offset: 0 }],
            400,
            { delay: 120, end: "release" }
          );
          return;
        }
        const prevTop = rowTops.get(rowEl.dataset.handle);
        const deltaY = prevTop === undefined ? 0 : (prevTop - rowEl.getBoundingClientRect().top) / scaleFactor;
        if (deltaY) {
          runner.play(
            rowEl,
            [{ transform: `translateY(${deltaY}px)` }, { transform: "none" }],
            420,
            { end: "release" }
          );
        }
      });

      const nextPost = stateRef.current.posts[0];
      const nextClip = getAll("clip").find((c) => c.dataset.clip === String(nextPost.clip));
      if (nextClip) {
        setVideoState(nextPost.clip, true);
        getAll("clip").forEach((c) => {
          c.style.zIndex = c === nextClip ? "1" : "0";
        });
        runner.play(nextClip, [{ opacity: 0 }, { opacity: 1 }], 360);
        runner.later(380, () => {
          getAll("clip").forEach((c) => {
            if (c !== nextClip) {
              c.style.opacity = "0";
              setVideoState(Number(c.dataset.clip), false);
            }
          });
        });
      }

      const tile = getPart("tile");
      if (tile) {
        tile.dataset.platform = nextPost.platform;
        if (tile.style.opacity && tile.style.opacity !== "1") {
          runner.play(tile, [{ opacity: Number(tile.style.opacity) }, { opacity: 1 }], 360);
        }
      }

      const viewsEl = getPart("views");
      if (viewsEl) {
        viewsEl.textContent = formatNumber(200000 + Math.floor(1400000 * Math.random()));
      }

      const upcomingPost = stateRef.current.posts[1];
      if (upcomingPost) preloadClip(upcomingPost.clip);

      [...wiresOnly(root), getPart("chip-checked"), getPart("chip-real"), getPart("outcome")].forEach(
        (el) => runner.play(el, [{ opacity: 0 }], 240)
      );
      getAll("check-fill").forEach((fill) => runner.play(fill, [{ width: "0%" }], 240));

      await runner.wait(420);
    };

    const wiresOnly = (container: HTMLElement) => [
      ...Array.from(container.querySelectorAll('[data-part="fan"]')),
      ...Array.from(container.querySelectorAll('[data-part="conv"]')),
    ];

    let activeRunner: AnimationRunner | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (activeRunner) return;
          const runner = createRunner();
          activeRunner = runner;
          const cur = stateRef.current.posts[0];
          const nxt = stateRef.current.posts[1];
          showOnlyClip(cur.clip);
          if (nxt) preloadClip(nxt.clip);

          (async () => {
            let cycle = 0;
            try {
              for (;;) {
                cycle += 1;
                await runCheckCycle(runner, cycle % 3 === 0);
                await advanceQueue(runner);
              }
            } catch (err) {
              if (err !== STOP_SIGNAL) throw err;
            }
          })();
        } else if (activeRunner) {
          activeRunner.stop();
          activeRunner = null;
          getAll<HTMLVideoElement>("clip video").forEach((v) => v.pause());
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      activeRunner?.stop();
      getAll<HTMLVideoElement>("clip video").forEach((v) => v.pause());
    };
  }, [reducedMotion]);

  return { state, frameRef, cardRef };
}

function PlatformMaskIcon({
  platform,
  className = "",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const maskUrl = `url(/landing/anti-fraud/platform-${platform}.svg) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-current ${className}`}
      style={{ mask: maskUrl, WebkitMask: maskUrl }}
    />
  );
}

function PulseDot({
  x,
  y,
  r,
  part = "pulse",
}: {
  x: number;
  y: number;
  r: number;
  part?: string;
}) {
  return (
    <g data-part={part} transform={`translate(${x} ${y})`} opacity={part === "pulse" ? 1 : 0}>
      <circle r={2 * r} className="fill-[#00A3FF]/30 blur-[3px]" />
      <circle r={r} className="fill-[#00A3FF]" />
    </g>
  );
}

function LiveVideoTile({
  initialPost,
  className = "",
}: {
  initialPost: PipelinePost;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      data-part="tile"
      data-platform={initialPost.platform}
      className={`group/tile shadow-[0_10px_28px_rgba(7,9,13,0.16)] bg-[#07090D] h-[272px] w-[153px] overflow-hidden rounded-[18px] ${className}`}
    >
      {PIPELINE_POSTS.map((post, idx) => (
        <div
          key={post.handle}
          data-part="clip"
          data-clip={post.clip}
          className="absolute inset-0"
          style={{ opacity: idx === 0 ? 1 : 0 }}
        >
          <video
            src={`/landing/hero-videos/post-${post.clip}.mp4`}
            poster={`/landing/hero-videos/post-${post.clip}.jpg`}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload={idx <= 1 ? "auto" : "none"}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      ))}

      <div
        data-part="scan"
        className="bg-[#10B981] absolute left-0 top-[100px] z-[2] h-[2px] w-full shadow-[0_0_10px_1px_#10B981]"
      />
      <div className="pointer-events-none absolute left-0 top-[152px] z-[2] h-[120px] w-full bg-gradient-to-b from-transparent to-[rgba(15,13,15,0.72)]" />

      <div className="gap-sm absolute left-[8px] top-[8px] z-[3] flex items-center rounded-full bg-[rgba(15,13,15,0.55)] px-[10px] py-[5px] backdrop-blur-[6px]">
        <span className="bg-[#00A3FF] size-[7px] rounded-full motion-safe:animate-pulse" />
        <span className="text-[12px] font-medium leading-normal text-white">Live</span>
      </div>

      <div className="gap-xs absolute left-[10px] top-[221px] z-[3] flex flex-col whitespace-nowrap leading-normal text-white">
        <span data-part="views" className="text-[16px] font-semibold tabular-nums">
          1,284,302
        </span>
        <span className="text-[12px] text-white/85">views</span>
      </div>

      <div className="bg-interface-surface-raised border-[#00A3FF] text-text-default absolute left-[121px] top-[240px] z-[3] flex size-[22px] items-center justify-center rounded-full border-[1.03px]">
        {(["tiktok", "instagram", "youtube", "x"] as SocialPlatform[]).map((platform) => (
          <PlatformMaskIcon
            key={platform}
            platform={platform}
            className={`hidden size-[12.375px] ${
              platform === "tiktok"
                ? "group-data-[platform=tiktok]/tile:block"
                : platform === "instagram"
                  ? "group-data-[platform=instagram]/tile:block"
                  : platform === "youtube"
                    ? "group-data-[platform=youtube]/tile:block"
                    : "group-data-[platform=x]/tile:block"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function OutcomeBadge({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-part="outcome"
      data-state="approved"
      className={`group/outcome flex origin-left ${className}`}
    >
      <span className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#007A45] px-4 py-2 text-[14px] font-medium leading-normal text-white shadow-[0_8px_22px_rgba(0,122,69,0.28)] group-data-[state=rejected]/outcome:hidden">
        <Check className="size-4 stroke-[2.4]" />
        Approved
      </span>
      <span className="hidden w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-4 py-2 text-[14px] font-medium leading-normal text-white shadow-[0_8px_22px_rgba(220,38,38,0.28)] group-data-[state=rejected]/outcome:inline-flex">
        <X className="size-4 stroke-[2.4]" />
        Rejected
      </span>
    </div>
  );
}

function RecheckedPill() {
  return (
    <div
      data-part="loop-chip"
      className="bg-interface-surface-raised border-[#007A45]/45 shadow-[0_6px_18px_rgba(7,9,13,0.12)] gap-sm py-s relative flex items-center overflow-hidden rounded-full border-[1px] px-[10px]"
    >
      <span
        data-part="loop-flash"
        className="bg-[#10B981]/20 pointer-events-none absolute inset-0 opacity-0"
      />
      <span data-part="loop-icon" className="relative block size-[14px]">
        <img src="/landing/anti-fraud/refresh.svg" alt="" width={14} height={14} />
      </span>
      <span className="text-text-positive relative whitespace-nowrap text-[14px] font-medium leading-[20px]">
        Re-checked
      </span>
    </div>
  );
}

function AntiFraudPipelineDesktop() {
  const { state, frameRef, cardRef } = usePipelineDiagram({ width: 1200 });

  return (
    <div ref={frameRef} className="relative aspect-[1200/558] w-full">
      <div
        ref={cardRef}
        className="bg-interface-surface-default border-interface-outline-default shadow-[0_12px_36px_rgba(7,9,13,0.10)] absolute left-0 top-0 origin-top-left rounded-2xl border-[1px]"
        style={{ width: 1200, height: 558 }}
      >
        <div className="absolute -inset-px">
          {DESKTOP_STAGES.map((stage) => (
            <div
              key={stage.title}
              className={`gap-sm absolute top-[43px] flex flex-col ${stage.className}`}
            >
              <h3 className="text-text-default text-[18px] font-semibold leading-normal tracking-[-0.18px]">
                {stage.title}
              </h3>
              <p className="text-text-subtle text-copy-body-sm-regular">{stage.copy}</p>
            </div>
          ))}

          {/* Connecting Curves & Animated Pulse Dots */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
            width={1200}
            height={558}
            viewBox="0 0 1200 558"
            fill="none"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {DESKTOP_ROW_Y.map((y) => (
              <path
                key={`fan-${y}`}
                data-part="fan"
                className="stroke-interface-outline-strong"
                d={cubicCurve(DESKTOP_OUT.x, DESKTOP_OUT.y, 438.5, y)}
              />
            ))}
            {DESKTOP_ROW_Y.map((y) => (
              <path
                key={`conv-${y}`}
                data-part="conv"
                className="stroke-interface-outline-strong data-[bad]:stroke-[#DC2626] data-[bad]:[stroke-width:2]"
                d={cubicCurve(758.5, y, DESKTOP_IN.x, DESKTOP_IN.y)}
              />
            ))}
            <path
              data-part="loop"
              data-stop-x={563.5}
              className="stroke-interface-outline-strong"
              d={DESKTOP_LOOP_D}
            />
            {DESKTOP_PORTS.map((pt) => (
              <circle
                key={`${pt.x}-${pt.y}`}
                cx={pt.x}
                cy={pt.y}
                r={2.75}
                className="fill-interface-surface-raised stroke-interface-outline-strong"
              />
            ))}
            <PulseDot x={759} y={473} r={3} />
            {[1, 2, 3].map((idx) => (
              <PulseDot key={idx} part="pulse-split" x={759} y={473} r={3} />
            ))}
          </svg>

          {/* Queue Card */}
          <div
            aria-hidden="true"
            className="bg-interface-surface-raised border-interface-outline-default shadow-[0_8px_24px_rgba(7,9,13,0.08)] gap-s p-md absolute left-[47px] top-[149px] flex h-[272px] w-[300px] flex-col overflow-hidden rounded-[20px] border-[1px] [&>*:nth-child(2)]:opacity-80 [&>*:nth-child(3)]:opacity-60 [&>*:nth-child(4)]:opacity-45 [&>*:nth-child(n+5)]:opacity-0"
          >
            {state.posts.map((post, idx) => {
              const isSelected = state.selected === post.handle;
              const isFlagged = state.flagged === post.handle;
              const timeLabel = POST_TIMES[idx] ?? POST_TIMES[POST_TIMES.length - 1];
              return (
                <div
                  key={post.handle}
                  data-part="row"
                  data-handle={post.handle}
                  data-selected={isSelected || undefined}
                  data-flagged={isFlagged || undefined}
                  className="data-[selected]:bg-interface-surface-default data-[selected]:border-interface-outline-default data-[selected]:shadow-[0_4px_12px_rgba(7,9,13,0.06)] data-[flagged]:border-[#DC2626]! data-[flagged]:bg-[#DC2626]/[0.07]! gap-ml px-ml group flex h-[60px] shrink-0 items-center overflow-hidden rounded-[14px] border-[1px] border-transparent transition-[opacity,background-color,border-color,box-shadow] duration-300"
                >
                  <img
                    src={`/landing/anti-fraud/avatar-${post.avatar}`}
                    alt=""
                    width={32}
                    height={32}
                    className="size-[32px] shrink-0 rounded-full object-cover"
                  />
                  <div className="gap-xs flex min-w-px flex-1 flex-col overflow-hidden whitespace-nowrap">
                    <span className="text-text-default text-copy-body-sm-strong">{post.handle}</span>
                    <span className="text-text-subtle text-[12px] leading-normal">{timeLabel}</span>
                  </div>
                  <div className="bg-interface-surface-default border-interface-outline-default group-data-[selected]:bg-interface-surface-raised group-data-[selected]:border-[#00A3FF] text-icon-default flex size-[28px] shrink-0 items-center justify-center rounded-full border-[0.875px] group-data-[selected]:border-[1.3px] group-data-[selected]:text-[#0055AA]">
                    <PlatformMaskIcon platform={post.platform} className="size-[15.75px]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 AI Check Cards */}
          <div
            aria-hidden="true"
            className="absolute left-[439px] top-[149px] flex flex-col gap-[10px]"
          >
            {CHECK_NAMES.map((name, idx) => {
              const initialChecking = idx === CHECK_NAMES.length - 1;
              return (
                <div
                  key={name}
                  data-part="check"
                  data-state={initialChecking ? "checking" : "pass"}
                  className="bg-interface-surface-raised border-interface-outline-default shadow-[0_8px_24px_rgba(7,9,13,0.08)] data-[fail]:border-[#DC2626] gap-lg group flex h-[60px] w-[320px] items-center rounded-[14px] border-[1px] px-[18px] transition-[opacity,border-color] duration-300 data-[dim]:opacity-40"
                >
                  <div className="gap-md flex min-w-px flex-1 flex-col overflow-hidden">
                    <span className="text-text-default whitespace-nowrap text-[14px] font-semibold leading-normal">
                      {name}
                    </span>
                    <div className="bg-interface-outline-default h-[4px] w-[170px] overflow-hidden rounded-[2px]">
                      <div
                        data-part="check-fill"
                        className="bg-[#10B981] group-data-[fail]:bg-[#DC2626] h-full rounded-[2px]"
                        style={{ width: initialChecking ? "72%" : "100%" }}
                      />
                    </div>
                  </div>
                  <div className="whitespace-nowrap text-[13px] font-medium leading-normal">
                    <span className="text-text-positive gap-sm hidden items-center group-data-[state=pass]:flex">
                      <Check className="size-[16px]" />
                      Pass
                    </span>
                    <span className="text-text-subtle hidden group-data-[state=checking]:block">
                      Checking
                    </span>
                    <span className="text-[#DC2626] hidden group-data-[state=bad]:block">
                      Fake engagement
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Decided Video Tile + Outcome Chips */}
          <LiveVideoTile
            initialPost={PIPELINE_POSTS[0]}
            className="absolute left-[851px] top-[149px]"
          />
          <OutcomeBadge className="absolute left-[982px] top-[171px] z-[2]" />

          <div aria-hidden="true" className="absolute left-[982px] top-[221px] z-[2]">
            <div
              data-part="chip-checked"
              className="bg-interface-surface-raised shadow-[0_8px_20px_rgba(7,9,13,0.12)] gap-sm pr-ml flex origin-left items-center rounded-full py-[7px] pl-[10px]"
            >
              <Check className="text-text-positive size-[14px]" />
              <span
                data-part="chip-checked-label"
                className="text-text-default whitespace-nowrap text-[12px] font-medium leading-normal"
              >
                Checked 2 min ago
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="absolute left-[982px] top-[261px] z-[2]">
            <div
              data-part="chip-real"
              className="bg-interface-surface-raised shadow-[0_8px_20px_rgba(7,9,13,0.12)] gap-sm pr-ml flex origin-left items-center rounded-full py-[7px] pl-[10px]"
            >
              <Check className="text-text-positive size-[14px]" />
              <span className="text-text-default whitespace-nowrap text-[12px] font-medium leading-normal">
                Real views counted
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute left-[563.5px] top-[458px] -translate-x-1/2"
          >
            <RecheckedPill />
          </div>

          <p className="text-text-subtle text-copy-body-sm-regular absolute left-[563.5px] top-[497px] -translate-x-1/2 whitespace-nowrap text-center">
            Every live post is checked again on each refresh, 24/7.
          </p>
        </div>
      </div>
    </div>
  );
}

function AntiFraudPipelineMobile() {
  const { state, frameRef, cardRef } = usePipelineDiagram({ width: 353, canGrow: true });

  return (
    <div className="flex w-full flex-col gap-[32px]">
      <div className="mx-auto w-full max-w-[441px]">
        <div ref={frameRef} aria-hidden="true" className="relative aspect-[353/287] w-full">
          <div
            ref={cardRef}
            className="bg-interface-surface-default border-interface-outline-default shadow-[0_10px_28px_rgba(7,9,13,0.10)] absolute left-0 top-0 origin-top-left rounded-xl border-[1px]"
            style={{ width: 353, height: 287 }}
          >
            <div className="absolute -inset-x-px" style={{ top: -27, height: 313 }}>
              <svg
                className="pointer-events-none absolute inset-0 overflow-visible"
                width={353}
                height={313}
                viewBox="0 0 353 313"
                fill="none"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {MOBILE_ROW_Y.map((y) => (
                  <path
                    key={`m-fan-${y}`}
                    data-part="fan"
                    className="stroke-interface-outline-strong"
                    d={cubicCurve(55, 65, 95, y)}
                  />
                ))}
                {MOBILE_ROW_Y.map((y) => (
                  <path
                    key={`m-conv-${y}`}
                    data-part="conv"
                    className="stroke-interface-outline-strong data-[bad]:stroke-[#DC2626] data-[bad]:[stroke-width:2]"
                    d={cubicCurve(227, y, 247, 123.5)}
                  />
                ))}
                <path
                  data-part="loop"
                  data-stop-x={164.5}
                  className="stroke-interface-outline-strong"
                  d={MOBILE_LOOP_D}
                />
                <PulseDot x={268} y={277.75} r={3} />
                {[1, 2, 3].map((idx) => (
                  <PulseDot key={idx} part="pulse-split" x={268} y={277.75} r={3} />
                ))}
              </svg>

              {/* Compact Avatar Column */}
              <div className="absolute left-[19px] top-[47px] flex flex-col gap-[10px] [&>*:nth-child(2)]:opacity-80 [&>*:nth-child(3)]:opacity-60 [&>*:nth-child(4)]:opacity-45 [&>*:nth-child(n+5)]:opacity-0">
                {state.posts.map((post) => {
                  const isSelected = state.selected === post.handle;
                  const isFlagged = state.flagged === post.handle;
                  return (
                    <div
                      key={post.handle}
                      data-part="row"
                      data-handle={post.handle}
                      data-selected={isSelected || undefined}
                      data-flagged={isFlagged || undefined}
                      className="data-[selected]:ring-[#00A3FF] data-[flagged]:ring-[#DC2626]! size-[36px] shrink-0 rounded-full transition-[opacity,box-shadow] duration-300 data-[selected]:ring-2"
                    >
                      <img
                        src={`/landing/anti-fraud/avatar-${post.avatar}`}
                        alt=""
                        width={36}
                        height={36}
                        className="size-full rounded-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Compact Check Cards */}
              <div className="absolute left-[95px] top-[47px] flex flex-col gap-[10px]">
                {CHECK_NAMES.map((name, idx) => {
                  const initialChecking = idx === CHECK_NAMES.length - 1;
                  return (
                    <div
                      key={name}
                      data-part="check"
                      data-state={initialChecking ? "checking" : "pass"}
                      className="bg-interface-surface-raised border-interface-outline-default shadow-[0_6px_16px_rgba(7,9,13,0.08)] data-[fail]:border-[#DC2626] gap-md group flex h-[36px] w-[132px] items-center rounded-[10px] border-[1px] px-[10px] transition-[opacity,border-color] duration-300 data-[dim]:opacity-40"
                    >
                      <div className="flex min-w-px flex-1 flex-col gap-[5px] overflow-hidden">
                        <span className="text-text-default whitespace-nowrap text-[11px] font-semibold leading-normal">
                          {name}
                        </span>
                        <div className="bg-interface-outline-default h-[3px] w-[70px] overflow-hidden rounded-[2px]">
                          <div
                            data-part="check-fill"
                            className="bg-[#10B981] group-data-[fail]:bg-[#DC2626] h-full"
                            style={{ width: initialChecking ? "68%" : "100%" }}
                          />
                        </div>
                      </div>
                      <Check className="text-text-positive hidden size-[12px] shrink-0 group-data-[state=pass]:block" />
                      <span className="text-text-subtle hidden text-[11px] font-medium leading-normal group-data-[state=checking]:block">
                        …
                      </span>
                      <X className="text-[#DC2626] hidden size-[12px] shrink-0 group-data-[state=bad]:block" />
                    </div>
                  );
                })}
              </div>

              {/* Scaled Live Tile + Outcome */}
              <div className="absolute left-[247px] top-[47px] origin-top-left scale-[0.5621]">
                <LiveVideoTile initialPost={PIPELINE_POSTS[0]} className="relative" />
              </div>
              <div className="absolute left-[290px] top-[206px] z-[2] origin-top -translate-x-1/2 scale-[0.8]">
                <OutcomeBadge />
              </div>
              <div className="absolute left-[164.5px] top-[262px] -translate-x-1/2">
                <RecheckedPill />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Numbered Mobile Step List */}
      <ol className="flex flex-col">
        {MOBILE_STEPS.map((step, idx) => (
          <li
            key={step.title}
            className="border-interface-outline-default gap-ml flex border-b py-[14px] last:border-b-0"
          >
            <span className="bg-text-default text-interface-surface-raised flex size-[20px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold leading-normal">
              {idx + 1}
            </span>
            <div className="gap-s flex min-w-px flex-1 flex-col">
              <h3 className="text-text-default text-[16px] font-semibold leading-normal">
                {step.title}
              </h3>
              <p className="text-text-subtle text-copy-body-sm-regular">{step.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AntiFraudSection() {
  return (
    <section className="px-xl md:px-lg py-5xl md:py-7xl flex scroll-mt-[96px] justify-center">
      <div className="gap-3xl md:gap-7xl flex w-full max-w-[1200px] flex-col items-center md:my-[28px]">
        {/* Section Header */}
        <ScrollReveal>
          <header className="gap-ml md:gap-2xl flex max-w-[780px] flex-col items-center text-center">
            <h2 className="text-text-default font-bold text-[32px] leading-[1.3] tracking-[-0.03em] md:text-[48px]">
              <span className="block">Every view is checked.</span>
              <span className="block">
                Only <span className="text-text-brand">real</span> ones get paid.
              </span>
            </h2>
            <p className="text-text-subtle text-copy-body-regular md:text-[20px] md:leading-[30px] md:font-medium">
              Every post is checked the moment it&apos;s submitted, then re-checked for as long as it&apos;s live. Anything suspicious is stopped before it reaches your budget.
            </p>
          </header>
        </ScrollReveal>

        {/* Desktop Interactive Pipeline */}
        <ScrollReveal delayMs={80} className="hidden w-full max-w-[1200px] md:block">
          <AntiFraudPipelineDesktop />
        </ScrollReveal>

        {/* Mobile Interactive Pipeline + Steps */}
        <div className="w-full md:hidden">
          <AntiFraudPipelineMobile />
        </div>

        {/* Interactive 3-Step Trust Showcase */}
        <ScrollReveal delayMs={120} className="w-full">
          <AntiFraudTrustSection />
        </ScrollReveal>
      </div>
    </section>
  );
}
