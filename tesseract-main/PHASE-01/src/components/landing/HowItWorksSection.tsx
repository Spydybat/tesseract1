"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ScrollReveal } from "./MotionPrimitives";
import type { ActiveModalType } from "./LandingModals";

/**
 * Genuine MP4 + JPG poster assets available in public/landing/hero-videos/.
 * Note: Reference HTML originally listed post-{25,33,34,44,45,48}.mp4 which
 * are absent from www.clipster.com.zip; we cycle the 9 available MP4 videos
 * so every reel slot renders live video with a matching poster fallback.
 */
const REEL_CLIPS = [47, 41, 43, 46, 49, 42, 50, 39, 35].map((id) => ({
  id,
  src: `/landing/hero-videos/post-${id}.mp4`,
  poster: `/landing/hero-videos/post-${id}.jpg`,
}));

const SLOT_PITCH = 95;
const TOTAL_TRACK = SLOT_PITCH * REEL_CLIPS.length;
const SLIDE_CYCLE_MS = 2150;

const Y_TICKS = ["30K", "20K", "10K", "0"];
const X_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

const SPARKS = [
  { className: "left-0 top-0 size-[6px]", x: -10, y: -8 },
  { className: "right-0 top-0 size-[5px]", x: 10, y: -8 },
  { className: "bottom-0 right-0 size-[4px]", x: 9, y: 8 },
];

const CURVE_AREA_D =
  "M8.30317 42.2144L0.500127 45.6039V77.7139H182.059V21.7309L170.675 23.326C169.411 23.5031 168.23 24.0591 167.289 24.9207L159.979 31.6071C157.508 33.8677 153.701 33.8064 151.304 31.4674L146.345 26.6288C143.363 23.7188 138.829 23.0988 135.175 25.1012L131.843 26.9271C129.418 28.2562 126.374 27.2336 125.243 24.7097L121.116 15.4997C119.601 12.1193 114.968 11.7069 112.88 14.7666L112.544 15.2589C109.839 19.2233 105.121 21.3124 100.367 20.6507L95.4239 19.9627C92.8282 19.6014 90.279 20.8804 89.017 23.1772L80.655 38.3961C79.4236 40.6374 76.9622 41.915 74.4206 41.6322L63.6546 40.4346C59.7059 39.9953 55.7805 41.4392 53.0577 44.3326L52.1332 45.315C48.2502 49.4413 43.0929 52.1426 37.4898 52.9851L33.626 53.5661C32.0979 53.7959 30.6249 54.304 29.2802 55.0654L28.6663 55.413C25.436 57.2419 21.3326 55.9044 19.8006 52.5232L16.5734 45.401C15.1495 42.2585 11.4676 40.8398 8.30317 42.2144Z";

const CURVE_LINE_D =
  "M0.500127 45.4494L4.9299 43.533C8.09669 42.163 9.68009 41.478 11.1634 41.5576C12.4953 41.6291 13.7704 42.1204 14.8059 42.9611C15.9592 43.8973 16.6736 45.4676 18.1025 48.6082L19.5757 51.8462L19.5757 51.8462C19.7824 52.3004 19.8857 52.5275 19.9832 52.7092C21.5807 55.6883 25.2405 56.8816 28.287 55.4168C28.4728 55.3275 28.6901 55.2049 29.1247 54.9599L29.1249 54.9598C29.2841 54.87 29.3637 54.8251 29.4434 54.7817C30.6889 54.1028 32.0398 53.6385 33.4395 53.4083C33.529 53.3936 33.6194 53.38 33.8002 53.353L36.7314 52.914C37.4996 52.799 37.8837 52.7414 38.2564 52.6742C43.3104 51.7617 47.9664 49.3308 51.6039 45.7053C51.8721 45.438 52.1389 45.1557 52.6724 44.591L52.6725 44.5909C53.0525 44.1887 53.2425 43.9876 53.431 43.8041C56.0057 41.2971 59.5263 40.0053 63.1115 40.252C63.3739 40.27 63.649 40.3005 64.199 40.3614L71.9163 41.2165C74.339 41.4849 75.5504 41.6191 76.6442 41.3482C77.6109 41.1088 78.5073 40.6443 79.2602 39.9924C80.1122 39.2548 80.701 38.1877 81.8785 36.0534L88.1492 24.6874L88.1492 24.6873C88.9811 23.1794 89.3971 22.4254 89.9371 21.8491C90.9655 20.7517 92.3518 20.0571 93.8465 19.8905C94.6314 19.803 95.4844 19.9213 97.1903 20.1577L100.1 20.5611C100.378 20.5996 100.517 20.6188 100.646 20.6341C105.216 21.1718 109.716 19.1826 112.395 15.4413C112.47 15.3357 112.549 15.2202 112.707 14.9898L112.708 14.9883C112.862 14.7644 112.938 14.6524 112.994 14.5776C115.104 11.7449 119.459 12.1334 121.034 15.2947C121.076 15.3782 121.131 15.502 121.243 15.7495L124.579 23.1638L124.579 23.164C125.191 24.5253 125.498 25.2061 125.89 25.6875C127.043 27.1043 128.909 27.7313 130.684 27.2989C131.288 27.1519 131.943 26.7943 133.253 26.0792C135.106 25.0682 136.032 24.5627 136.945 24.2816C139.609 23.4617 142.499 23.8565 144.846 25.3608C145.65 25.8764 146.407 26.6118 147.921 28.0825L149.025 29.1558C151.171 31.2411 152.244 32.2837 153.456 32.7479C154.845 33.2801 156.378 33.3047 157.783 32.8176C159.01 32.3927 160.116 31.3851 162.328 29.37L166.423 25.6395C167.282 24.8569 167.711 24.4656 168.195 24.1633C168.624 23.895 169.084 23.6792 169.564 23.5206C170.106 23.3419 170.681 23.2616 171.832 23.101L182.059 21.6739";

const VIEW_VALUES = ["2.6M", "4.1M", "1.8M", "3.4M", "5.2M", "2.9M", "6.4M", "1.5M", "4.7M"];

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

function DollarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.23452 1.69251C9.41838 1.69251 9.56775 1.84188 9.56775 2.02574V3.03843C10.0704 3.09322 10.5205 3.2214 10.9169 3.42368C11.4716 3.70109 11.9034 4.08474 12.2141 4.57292C12.4691 4.96453 12.6203 5.40796 12.666 5.90421C12.6828 6.0873 12.5312 6.23744 12.3474 6.23744H11.5493C11.3654 6.23744 11.2195 6.08671 11.1868 5.90584C11.1491 5.69757 11.0747 5.49164 10.9657 5.28814C10.7992 4.97756 10.544 4.72221 10.2001 4.52253C10.0164 4.40629 9.80542 4.3243 9.56775 4.2722V8.27421C9.75484 8.33597 9.94976 8.40046 10.1513 8.46764C10.7169 8.65622 11.2158 8.88936 11.6484 9.16662C12.0923 9.43294 12.4365 9.77714 12.6806 10.1988C12.9358 10.6204 13.0642 11.1584 13.0642 11.8129C13.0642 12.3678 12.9136 12.8952 12.614 13.3946C12.3254 13.8827 11.8921 14.2819 11.3152 14.5926C10.836 14.8505 10.2536 14.9991 9.56775 15.0428V15.9743C9.56775 16.1581 9.41838 16.3075 9.23452 16.3075H8.75337C8.56951 16.3075 8.42014 16.1581 8.42014 15.9743V15.0168C7.85929 14.9529 7.35417 14.8131 6.90516 14.5926C6.27264 14.2819 5.78458 13.8486 5.44057 13.2938C5.14977 12.8246 4.98154 12.292 4.93667 11.6959C4.92308 11.5128 5.07323 11.3644 5.25689 11.3643H6.05664C6.24022 11.3646 6.38602 11.5135 6.40775 11.6959C6.44706 12.0257 6.54664 12.3368 6.70522 12.629C6.91601 13.0061 7.2211 13.3111 7.62039 13.5441C7.85557 13.6712 8.12305 13.7564 8.42014 13.8107V9.31941C8.2833 9.27457 8.14471 9.22868 8.00401 9.18287C7.08297 8.87216 6.40489 8.48344 5.97212 8.01738C5.53975 7.5514 5.32354 6.94644 5.32354 6.20331C5.32359 5.57092 5.46745 5.01586 5.75592 4.53878C6.05554 4.06162 6.47845 3.69 7.0222 3.42368C7.43338 3.2182 7.89929 3.08835 8.42014 3.03518V2.02574C8.42014 1.84188 8.56951 1.69251 8.75337 1.69251H9.23452ZM9.56775 13.853C9.9066 13.8188 10.2063 13.7453 10.4667 13.627C10.8438 13.4496 11.1265 13.2112 11.3152 12.9118C11.5149 12.6122 11.6159 12.2731 11.6159 11.8959C11.6158 11.4411 11.5149 11.0743 11.3152 10.797C11.1266 10.5089 10.8659 10.2754 10.5333 10.098C10.2514 9.94774 9.92917 9.81501 9.56775 9.69653V13.853ZM8.42014 4.24131C8.20033 4.27569 7.99476 4.33438 7.80407 4.42337C7.48229 4.56763 7.22709 4.77829 7.03845 5.05569C6.86108 5.33296 6.77194 5.67085 6.77187 6.07001C6.77187 6.44689 6.8493 6.75224 7.00432 6.98518C7.17066 7.21806 7.40395 7.4186 7.70329 7.58499C7.91763 7.69216 8.15827 7.7891 8.42014 7.88571V4.24131Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TikTokGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="1 1 14 14"
      fill="currentColor"
      data-part="tiktok"
      className="size-5 text-text-default"
      aria-hidden="true"
    >
      <path d="M12.5529 3.9941C12.4584 3.94526 12.3664 3.89173 12.2773 3.83369C12.0181 3.66233 11.7804 3.46042 11.5694 3.23231C11.0415 2.62829 10.8444 2.01553 10.7717 1.58651H10.7747C10.714 1.23041 10.7391 1 10.7429 1H8.3385V10.2973C8.3385 10.4221 8.3385 10.5455 8.33325 10.6674C8.33325 10.6826 8.33179 10.6966 8.33091 10.7129C8.33091 10.7196 8.33091 10.7266 8.32946 10.7336C8.32946 10.7353 8.32946 10.7371 8.32946 10.7388C8.30411 11.0724 8.19718 11.3947 8.01806 11.6772C7.83895 11.9598 7.59314 12.194 7.30226 12.3593C6.9991 12.5317 6.65622 12.6222 6.30743 12.6218C5.1872 12.6218 4.27928 11.7083 4.27928 10.5802C4.27928 9.45208 5.1872 8.53862 6.30743 8.53862C6.51949 8.53843 6.73024 8.5718 6.93186 8.63749L6.93478 6.18937C6.3227 6.1103 5.70089 6.15895 5.10856 6.33223C4.51623 6.50551 3.96624 6.79967 3.49328 7.19615C3.07886 7.55622 2.73046 7.98586 2.46375 8.46571C2.36225 8.6407 1.97931 9.34387 1.93294 10.4851C1.90378 11.1329 2.09831 11.804 2.19105 12.0813V12.0872C2.24938 12.2505 2.47541 12.8078 2.84377 13.2777C3.1408 13.6546 3.49173 13.9857 3.88526 14.2603V14.2544L3.89109 14.2603C5.05508 15.0512 6.34564 14.9993 6.34564 14.9993C6.56904 14.9903 7.31742 14.9993 8.1673 14.5965C9.10992 14.15 9.64656 13.4848 9.64656 13.4848C9.98939 13.0873 10.262 12.6343 10.4527 12.1452C10.6703 11.5733 10.7429 10.8873 10.7429 10.6131V5.68072C10.772 5.69822 11.1605 5.95517 11.1605 5.95517C11.1605 5.95517 11.7202 6.3139 12.5934 6.54751C13.2199 6.71376 14.0639 6.74875 14.0639 6.74875V4.36187C13.7682 4.39396 13.1677 4.30063 12.5529 3.9941Z" />
    </svg>
  );
}

function InstagramGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="1 1 14 14"
      fill="currentColor"
      data-part="instagram"
      className="size-5 text-text-default"
      aria-hidden="true"
    >
      <path d="M12.5773 4.26391V4.26438C12.5773 4.72838 12.201 5.10416 11.7375 5.10416C11.2739 5.10416 10.8977 4.72792 10.8977 4.26438C10.8977 3.80037 11.2739 3.42459 11.7375 3.42459C12.201 3.42506 12.5768 3.80037 12.5773 4.26391ZM8.00023 10.3338C6.71138 10.3338 5.66667 9.28909 5.66667 8.00023C5.66667 6.71138 6.71138 5.66667 8.00023 5.66667C9.28909 5.66667 10.3338 6.71138 10.3338 8.00023C10.3338 9.28862 9.28955 10.3333 8.00117 10.3333H8.0007L8.00023 10.3338ZM8.00023 4.40582C6.0149 4.40582 4.40582 6.01537 4.40582 8.00023C4.40582 9.9851 6.01537 11.5946 8.00023 11.5946C9.98556 11.5946 11.5946 9.9851 11.5946 8.00023C11.5946 6.0149 9.98556 4.40535 8.00023 4.40535L8.00023 4.40582ZM8.00023 2.26038C9.86886 2.26038 10.0915 2.26971 10.8295 2.30192C11.2978 2.30753 11.7431 2.39622 12.1553 2.55307L12.1287 2.5442C12.7421 2.7832 13.2182 3.25934 13.4521 3.85686L13.4577 3.87273C13.6052 4.25831 13.6929 4.70411 13.6985 5.16952V5.17185C13.7317 5.91034 13.7392 6.13207 13.7392 8.00117C13.7392 9.87026 13.7303 10.0925 13.6962 10.8305C13.6873 11.2992 13.5982 11.7445 13.4418 12.1567L13.4507 12.1296C13.3302 12.4452 13.1519 12.714 12.9264 12.9353L12.926 12.9358C12.7052 13.1617 12.4363 13.34 12.1361 13.4535L12.1212 13.4586C11.7342 13.6061 11.287 13.6939 10.8197 13.6995H10.8174C10.0743 13.7326 9.85532 13.7401 7.98296 13.7401C6.10967 13.7401 5.8912 13.7312 5.14851 13.6971C4.67797 13.6883 4.23077 13.5991 3.81671 13.4427L3.84425 13.4516C3.52869 13.333 3.25981 13.1542 3.04041 12.9278L3.03995 12.9274C2.81168 12.708 2.63242 12.4386 2.51992 12.1371L2.51525 12.1226C2.36821 11.7361 2.27905 11.2894 2.27018 10.8225V10.8188C2.24404 10.0836 2.2347 9.85672 2.2347 7.99323C2.2347 6.12881 2.24404 5.90147 2.27018 5.15738C2.27905 4.68731 2.36774 4.24057 2.52412 3.82698L2.51525 3.85452C2.63056 3.53756 2.81028 3.26775 3.03948 3.04975L3.04041 3.04881C3.25888 2.81915 3.52822 2.64036 3.83025 2.52973L3.84472 2.52506C4.2289 2.37661 4.67284 2.28745 5.13684 2.27952H5.14011C5.88373 2.25338 6.10266 2.24451 7.97456 2.24451L8.00023 2.26038ZM8.00023 1C6.09846 1 5.86132 1.00887 5.11443 1.04201C4.50058 1.05508 3.91848 1.17365 3.37978 1.37951L3.41526 1.36784C2.92978 1.55317 2.51619 1.82812 2.17542 2.17449L2.17495 2.17495C1.82718 2.51572 1.5527 2.92978 1.37531 3.39192L1.36738 3.41526C1.17319 3.91848 1.05462 4.50105 1.04201 5.10883V5.11443C1.007 5.86132 1 6.09846 1 8.00023C1 9.902 1.00887 10.1391 1.04201 10.886C1.05508 11.4999 1.17365 12.082 1.37951 12.6207L1.36784 12.5852C1.73942 13.5286 2.47184 14.261 3.39098 14.6242L3.41526 14.6326C3.91848 14.8263 4.50105 14.9449 5.10883 14.958H5.11443C5.86132 14.993 6.09846 15 8.00023 15C9.902 15 10.1391 14.9911 10.886 14.958C11.4999 14.9444 12.082 14.8263 12.6207 14.6205L12.5852 14.6326C13.5286 14.261 14.261 13.5286 14.6242 12.6095L14.6326 12.5852C14.8268 12.082 14.9449 11.4994 14.958 10.8916V10.886C14.993 10.1391 15 9.902 15 8.00023C15 6.09846 14.9911 5.86132 14.958 5.11443C14.9444 4.50058 14.8263 3.91848 14.6205 3.37978L14.6326 3.41526C14.4468 2.92978 14.1724 2.51619 13.8255 2.17542L13.825 2.17495C13.4843 1.82718 13.0702 1.5527 12.6081 1.37531L12.5847 1.36738C12.0815 1.17319 11.499 1.05462 10.8912 1.04201H10.8856C10.1387 1.007 9.90154 1 7.99977 1H8.00023Z" />
    </svg>
  );
}

function PointerCursorGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      data-part="cursor"
      aria-hidden="true"
      className="pointer-events-none absolute left-[56%] top-[42%] z-10 size-[44px] origin-[35%_22%] -translate-x-[35%] -translate-y-[22%] opacity-0"
    >
      <defs>
        <filter
          id="hiw-pointer-shadow"
          x="0"
          y="0"
          width="9.84503"
          height="10.4992"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow dx="0" dy="0.587898" stdDeviation="0.235159" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      <g transform="translate(3.0784 3.2795)" filter="url(#hiw-pointer-shadow)">
        <path
          d="M2.39784 7.21247C2.23323 7.00082 2.02746 6.57166 1.66885 6.03667C1.46308 5.74272 0.957488 5.18422 0.804635 4.89615C0.694446 4.72109 0.662472 4.50793 0.71645 4.30825C0.808727 3.92859 1.16887 3.67674 1.55714 3.72035C1.85744 3.78067 2.13342 3.92786 2.35081 4.14364C2.50259 4.2866 2.64221 4.44195 2.76822 4.60808C2.86228 4.72566 2.8858 4.77269 2.99162 4.9079C3.09744 5.04312 3.16799 5.17834 3.11508 4.97845C3.07392 4.6845 3.00338 4.19067 2.90343 3.74974C2.82701 3.41464 2.80937 3.36173 2.73882 3.10893C2.66827 2.85614 2.62712 2.6445 2.55069 2.35642C2.48083 2.07339 2.42589 1.78689 2.38608 1.49809C2.31198 1.12872 2.36589 0.745121 2.53894 0.410481C2.74434 0.217279 3.04566 0.166287 3.3032 0.281143C3.56223 0.472408 3.75536 0.739499 3.85583 1.04541C4.0099 1.42189 4.11272 1.81736 4.16154 2.22121C4.2556 2.80911 4.43785 3.66744 4.44373 3.84381C4.44373 3.62629 4.40257 3.16772 4.44373 2.96196C4.4845 2.74745 4.63359 2.56943 4.83762 2.49164C5.0127 2.43792 5.19791 2.42584 5.37849 2.45637C5.56076 2.49447 5.72221 2.59931 5.83117 2.75032C5.96737 3.09329 6.04296 3.45732 6.05457 3.82617C6.07031 3.50317 6.12559 3.18332 6.21918 2.87378C6.31742 2.73535 6.46088 2.63555 6.62483 2.59158C6.81919 2.55605 7.01837 2.55605 7.21273 2.59158C7.3721 2.64487 7.51152 2.74533 7.6125 2.87965C7.737 3.19144 7.81236 3.52066 7.8359 3.85557C7.8359 3.93787 7.87705 3.62629 8.00639 3.42052C8.0736 3.22099 8.24216 3.07247 8.44857 3.03091C8.65497 2.98935 8.86787 3.06106 9.00707 3.21903C9.14627 3.37701 9.19061 3.59724 9.1234 3.79678C9.1234 4.17891 9.1234 4.16127 9.1234 4.41995C9.1234 4.67862 9.1234 4.9079 9.1234 5.12543C9.10198 5.46945 9.05481 5.81139 8.9823 6.14837C8.87999 6.4465 8.73759 6.72933 8.55902 6.98906C8.27356 7.30651 8.0377 7.66526 7.85942 8.05316C7.81518 8.24588 7.79543 8.4434 7.80063 8.64106C7.80004 8.82368 7.82376 9.00557 7.87117 9.18193C7.63081 9.20734 7.38843 9.20734 7.14806 9.18193C6.91878 9.14665 6.63659 8.68809 6.56016 8.547C6.52235 8.47124 6.44495 8.42336 6.36028 8.42336C6.2756 8.42336 6.19821 8.47124 6.16039 8.547C6.03105 8.7704 5.74298 9.17605 5.5431 9.19956C5.1492 9.24659 4.3379 9.19956 3.6971 9.19956C3.6971 9.19956 3.80292 8.61167 3.56188 8.40002C3.32084 8.18838 3.07392 7.94146 2.89167 7.77685L2.39784 7.21247Z"
          fill="white"
          stroke="black"
          strokeWidth="0.440924"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.38329 7.53344V5.50414C7.38329 5.38267 7.28459 5.2842 7.16283 5.2842C7.04107 5.2842 6.94237 5.38267 6.94237 5.50414V7.53344C6.94237 7.65491 7.04107 7.75338 7.16283 7.75338C7.28459 7.75338 7.38329 7.65491 7.38329 7.53344Z"
          fill="black"
        />
        <path
          d="M6.21925 7.53269L6.20749 5.50235C6.20679 5.38118 6.10752 5.28351 5.98576 5.28421C5.86401 5.2849 5.76588 5.38371 5.76658 5.50488L5.77833 7.53522C5.77904 7.6564 5.87831 7.75407 6.00006 7.75337C6.12182 7.75267 6.21995 7.65387 6.21925 7.53269Z"
          fill="black"
        />
        <path
          d="M4.59078 5.50701L4.60254 7.53315C4.60325 7.65549 4.70253 7.75409 4.82428 7.75337C4.94604 7.75266 5.04416 7.65291 5.04345 7.53057L5.0317 5.50443C5.03099 5.38209 4.93171 5.28349 4.80995 5.28421C4.6882 5.28492 4.59007 5.38467 4.59078 5.50701Z"
          fill="black"
        />
      </g>
    </svg>
  );
}

function EyeGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      data-chip-icon="true"
      className="size-4 shrink-0 text-[#00A3FF]"
      aria-hidden="true"
    >
      <path
        d="M2 7.5C2.5 5.57143 5.42857 3 8 3C10.5714 3 13.5 5.57143 14 7.5C13.5 9.42857 10.5714 12 8 12C5.42857 12 2.5 9.42857 2 7.5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 9C8.82843 9 9.5 8.32843 9.5 7.5C9.5 6.67157 8.82843 6 8 6C7.17157 6 6.5 6.67157 6.5 7.5C6.5 8.32843 7.17157 9 8 9Z"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Visual 1: Automated campaign creation card + animated pointer click choreography.
 */
function CampaignFormVisual({
  onLaunchClick,
}: {
  onLaunchClick: (rate: string, budget: string) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [rate] = useState("700 / 1M");
  const [budget] = useState("5,000.00");

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const getPart = (name: string) =>
      root.querySelector<HTMLElement>(`[data-part="${name}"]`);

    const timings: Record<string, [number, number]> = {
      tiktok: [0, 294],
      instagram: [296, 599],
      rate: [599, 891],
      budget: [1121, 1418],
    };
    const easing = "cubic-bezier(0.5, 0, 0.5, 1)";
    const anims: Animation[] = [];

    const startChoreography = () => {
      Object.entries(timings).forEach(([part, [inStart, inEnd]]) => {
        const el = getPart(part);
        if (!el) return;
        const keyframes: Keyframe[] = [
          { opacity: 0, offset: 0 },
          ...(inStart > 0 ? [{ opacity: 0, offset: inStart / 3000, easing }] : []),
          { opacity: 1, offset: inEnd / 3000 },
          { opacity: 1, offset: 2180 / 3000, easing },
          { opacity: 0, offset: 2380 / 3000 },
          { opacity: 0, offset: 1 },
        ];
        anims.push(el.animate(keyframes, { duration: 3000, iterations: Infinity }));
      });

      const cursor = getPart("cursor");
      if (cursor) {
        anims.push(
          cursor.animate(
            [
              { opacity: 0, transform: "translate(46px, 40px) scale(1)", offset: 0 },
              {
                opacity: 0,
                transform: "translate(46px, 40px) scale(1)",
                offset: 1450 / 3000,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              },
              { opacity: 1, transform: "translate(0, 0) scale(1)", offset: 2050 / 3000 },
              {
                opacity: 1,
                transform: "translate(0, 0) scale(1)",
                offset: 2080 / 3000,
                easing,
              },
              {
                opacity: 1,
                transform: "translate(0, 0) scale(0.85)",
                offset: 2180 / 3000,
                easing,
              },
              { opacity: 1, transform: "translate(0, 0) scale(1)", offset: 2330 / 3000 },
              {
                opacity: 1,
                transform: "translate(0, 0) scale(1)",
                offset: 2550 / 3000,
                easing: "ease-in",
              },
              { opacity: 0, transform: "translate(30px, 54px) scale(1)", offset: 2900 / 3000 },
              { opacity: 0, transform: "translate(30px, 54px) scale(1)", offset: 1 },
            ],
            { duration: 3000, iterations: Infinity }
          )
        );
      }

      const launch = getPart("launch");
      if (launch) {
        anims.push(
          launch.animate(
            [
              { transform: "scale(1)", filter: "brightness(1)", offset: 0 },
              { transform: "scale(1)", filter: "brightness(1)", offset: 2080 / 3000, easing },
              { transform: "scale(0.96)", filter: "brightness(0.92)", offset: 2180 / 3000, easing },
              { transform: "scale(1)", filter: "brightness(1)", offset: 2330 / 3000 },
              { transform: "scale(1)", filter: "brightness(1)", offset: 1 },
            ],
            { duration: 3000, iterations: Infinity }
          )
        );
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (anims.length === 0) startChoreography();
        } else {
          anims.splice(0).forEach((anim) => anim.cancel());
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      anims.splice(0).forEach((anim) => anim.cancel());
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="bg-interface-surface-canvas relative h-[275px] w-full overflow-hidden rounded-[12px]"
    >
      <div className="absolute left-1/2 top-[19px] w-[265px] origin-top -translate-x-1/2 scale-[0.883]">
        <div className="bg-interface-surface-default border-interface-outline-default border-[1px] shadow-[0_12px_28px_rgba(7,9,13,0.12)] rounded-[20px] gap-ml px-lg py-ml flex flex-col">
          <div className="gap-ml flex items-start">
            <div className="gap-md flex flex-1 items-center">
              <img
                src="/landing/how-it-works-sony.png"
                alt="Sony Music"
                width={48}
                height={48}
                className="size-12 rounded-[12px] object-cover"
              />
              <div className="flex flex-col">
                <span className="text-text-default text-copy-body-sm-strong">Sony Music</span>
                <span className="text-text-subtle text-copy-caption">New campaign</span>
              </div>
            </div>
            <div className="gap-sm text-text-default flex items-center pt-0.5">
              <TikTokGlyph />
              <InstagramGlyph />
            </div>
          </div>

          <div className="flex w-full flex-col gap-1.5">
            <label
              htmlFor="hiw-rate-input"
              className="text-text-default text-copy-body-sm-strong flex items-center"
            >
              Rate
            </label>
            <div className="border-interface-outline-default bg-interface-surface-default flex w-full items-center gap-2 rounded-[10px] border-[1px] px-3 py-1.5">
              <span className="text-text-subtle flex shrink-0 items-center">
                <DollarIcon />
              </span>
              <input
                id="hiw-rate-input"
                type="text"
                readOnly
                tabIndex={-1}
                data-part="rate"
                value={rate}
                className="text-text-default text-copy-body-sm-regular w-full min-w-0 flex-1 bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-1.5">
            <label
              htmlFor="hiw-budget-input"
              className="text-text-default text-copy-body-sm-strong flex items-center"
            >
              Total budget
            </label>
            <div className="border-interface-outline-default bg-interface-surface-default flex w-full items-center gap-2 rounded-[10px] border-[1px] px-3 py-1.5">
              <span className="text-text-subtle flex shrink-0 items-center">
                <DollarIcon />
              </span>
              <input
                id="hiw-budget-input"
                type="text"
                readOnly
                tabIndex={-1}
                data-part="budget"
                value={budget}
                className="text-text-default text-copy-body-sm-regular w-full min-w-0 flex-1 bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="relative">
            <div data-part="launch">
              <button
                type="button"
                onClick={() => onLaunchClick(rate, budget)}
                className="bg-[#0055AA] hover:bg-[#003E80] active:bg-[#002D5E] text-copy-body-sm-strong w-full cursor-pointer rounded-[10px] px-3 py-2 text-center font-medium text-white shadow-[0_6px_16px_rgba(0,85,170,0.22)] transition-colors"
              >
                Launch campaign
              </button>
            </div>
            <PointerCursorGlyph />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 2: Horizontal 9-reel carousel with centered scale-up, live MP4 video
 * playback, and floating views chip with TESSARACT blue spark burst.
 */
function CreatorsReelVisual() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [viewIndex, setViewIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const posts = Array.from(root.querySelectorAll<HTMLElement>('[data-part="post"]'));
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>("video"));
    const chip = root.querySelector<HTMLElement>('[data-part="chip"]');

    const layoutTrack = (scrollX: number) => {
      posts.forEach((post, idx) => {
        const offset =
          ((((SLOT_PITCH * idx - scrollX + TOTAL_TRACK / 2) % TOTAL_TRACK) + TOTAL_TRACK) %
            TOTAL_TRACK) -
          TOTAL_TRACK / 2;
        const focus = Math.max(0, 1 - Math.abs(offset) / SLOT_PITCH);
        const scale = 1 + 0.14 * focus;
        post.style.transform = `translate(${offset - 42.5}px, -76px) scale(${scale.toFixed(4)})`;
        const z = focus > 0.5 ? "2" : "1";
        if (post.style.zIndex !== z) post.style.zIndex = z;
      });
    };

    layoutTrack(0);

    // Observe videos inside the carousel viewport to ensure active playback
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            if (video.preload === "none") {
              video.preload = "auto";
              video.load();
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root, threshold: 0.05 }
    );
    videos.forEach((v) => videoObserver.observe(v));

    if (reducedMotion) {
      if (chip) chip.style.opacity = "1";
      return () => {
        videoObserver.disconnect();
        videos.forEach((v) => v.pause());
      };
    }

    const activeAnims = new Set<Animation>();
    const trackAnim = (anim: Animation) => {
      activeAnims.add(anim);
      anim.finished.finally(() => activeAnims.delete(anim)).catch(() => {});
    };

    const popChipWithSparks = () => {
      if (!chip) return;
      chip.style.opacity = "1";
      trackAnim(
        chip.animate(
          [
            { opacity: 0, transform: "translateY(4px) scale(0.8)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        )
      );
      chip.querySelectorAll<HTMLElement>("[data-chip-spark]").forEach((spark, idx) => {
        const coords = SPARKS[idx] ?? SPARKS[0];
        trackAnim(
          spark.animate(
            [
              { opacity: 1, transform: "translate(0, 0) scale(0.4)" },
              { opacity: 0, transform: `translate(${coords.x}px, ${coords.y}px) scale(1)` },
            ],
            { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          )
        );
      });
      const icon = chip.querySelector<HTMLElement>("[data-chip-icon]");
      if (icon) {
        trackAnim(
          icon.animate(
            [
              { transform: "scale(1) rotate(0deg)" },
              { transform: "scale(1.2) rotate(15deg)" },
              { transform: "scale(1) rotate(0deg)" },
            ],
            { duration: 400, delay: 200, easing: "ease-in-out" }
          )
        );
      }
    };

    let rafId = 0;
    let isSectionVisible = false;
    let startTime = performance.now();
    let nextStep = 0;
    let chipVisible = false;

    const tick = (now: number) => {
      if (!isSectionVisible) return;
      const elapsed = now - startTime;
      const cycleIndex = Math.floor(elapsed / SLIDE_CYCLE_MS);
      const cycleElapsed = elapsed % SLIDE_CYCLE_MS;
      const slideElapsed = cycleElapsed - 1600;
      const slideProgress =
        slideElapsed > 0
          ? (() => {
              const t = Math.min(1, slideElapsed / 550);
              return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
            })()
          : 0;

      layoutTrack((cycleIndex + slideProgress) * SLOT_PITCH);

      const shouldShowChip = cycleElapsed >= 120 && cycleElapsed < 1300;
      if (shouldShowChip && !chipVisible && cycleIndex >= nextStep) {
        chipVisible = true;
        nextStep = cycleIndex + 1;
        setViewIndex((prev) => (prev + 1) % VIEW_VALUES.length);
        popChipWithSparks();
      } else if (!shouldShowChip && chipVisible && chip) {
        chipVisible = false;
        chip.style.opacity = "0";
        trackAnim(
          chip.animate(
            [
              { opacity: 1, transform: "none" },
              { opacity: 0, transform: "translateY(4px) scale(0.8)" },
            ],
            { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
          )
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!isSectionVisible) {
            isSectionVisible = true;
            startTime = performance.now();
            nextStep = 0;
            chipVisible = false;
            rafId = requestAnimationFrame(tick);
          }
        } else {
          isSectionVisible = false;
          cancelAnimationFrame(rafId);
          activeAnims.forEach((a) => a.cancel());
          if (chip) chip.style.opacity = "0";
          layoutTrack(0);
        }
      },
      { threshold: 0.1 }
    );

    sectionObserver.observe(root);
    return () => {
      sectionObserver.disconnect();
      videoObserver.disconnect();
      cancelAnimationFrame(rafId);
      activeAnims.forEach((a) => a.cancel());
      videos.forEach((v) => v.pause());
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="bg-interface-surface-canvas relative h-[275px] w-full overflow-hidden rounded-[12px]"
    >
      <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]">
        {REEL_CLIPS.map((clip, idx) => (
          <div
            key={clip.id}
            data-part="post"
            style={{
              transform: `translate(${
                ((((SLOT_PITCH * idx + TOTAL_TRACK / 2) % TOTAL_TRACK) - TOTAL_TRACK / 2) - 42.5)
              }px, -76px) scale(${idx === 0 ? 1.14 : 1})`,
              zIndex: idx === 0 ? 2 : 1,
            }}
            className="bg-[#1A1F29] absolute left-1/2 top-1/2 h-[152px] w-[85px] overflow-hidden rounded-[13px] shadow-[0_12px_29px_0_rgba(0,0,0,0.14)]"
          >
            <video
              src={clip.src}
              poster={clip.poster}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload={idx <= 2 || idx >= REEL_CLIPS.length - 2 ? "auto" : "metadata"}
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div data-part="chip" className={reducedMotion ? "opacity-100" : "opacity-0"}>
          <span className="relative block">
            <span className="bg-[#0E0E11] border-[#232A36] text-copy-body-sm-regular inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-white shadow-[0_8px_20px_rgba(7,9,13,0.22)]">
              <EyeGlyph />
              <span className="tabular-nums font-medium">{VIEW_VALUES[viewIndex]} views</span>
            </span>
            {SPARKS.map((spark) => (
              <span
                key={spark.className}
                data-chip-spark="true"
                className={`pointer-events-none absolute rounded-full bg-[#00A3FF] opacity-0 ${spark.className}`}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 3: Performance results card with animated KPI counters,
 * badge pop-in, and smooth SVG line/area chart draw in TESSARACT blue.
 */
function ResultsVisual() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const line = root.querySelector<SVGPathElement>('[data-part="line"]');
    const area = root.querySelector<SVGPathElement>('[data-part="area"]');
    const views = root.querySelector<HTMLElement>('[data-part="views"]');
    const posts = root.querySelector<HTMLElement>('[data-part="posts"]');
    const badge = root.querySelector<HTMLElement>('[data-part="badge"]');
    const deltas = Array.from(root.querySelectorAll<HTMLElement>('[data-part="delta"]'));

    if (!line || !area || !views || !posts || !badge) return;

    const totalLen = line.getTotalLength();
    line.style.strokeDasharray = String(totalLen);

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
    const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

    let rafId = 0;
    let isVisible = false;
    let origin = performance.now();

    const resetFinalState = () => {
      line.style.strokeDashoffset = "0";
      line.style.removeProperty("opacity");
      area.style.removeProperty("opacity");
      badge.style.removeProperty("opacity");
      badge.style.removeProperty("transform");
      deltas.forEach((d) => d.style.removeProperty("opacity"));
      views.textContent = "8.4M";
      posts.textContent = "320";
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      const elapsed = (now - origin) % 7000;
      const drawProgress =
        elapsed < 6300
          ? easeInOutCubic(clamp01(elapsed / 2600))
          : 1 - easeInOutCubic(clamp01((elapsed - 6300) / 700));
      const fadeOut = elapsed < 6300 ? 1 : 1 - clamp01((elapsed - 6300) / 700);
      const areaOpacity = easeOutCubic(clamp01((elapsed - 400) / 2200));
      const deltaOpacity = clamp01((elapsed - 2600) / 300);
      const badgeReveal = easeOutCubic(clamp01((elapsed - 2600) / 300));
      const counterProgress = elapsed < 6300 ? easeOutCubic(clamp01(elapsed / 2600)) : drawProgress;

      line.style.strokeDashoffset = String(totalLen * (1 - drawProgress));
      line.style.opacity = String(fadeOut);
      area.style.opacity = String(Math.min(areaOpacity, fadeOut));
      views.textContent = `${((7.2e6 + 1.2e6 * counterProgress) / 1e6).toFixed(1)}M`;
      posts.textContent = String(Math.round(220 + 100 * counterProgress));

      deltas.forEach((d) => {
        d.style.opacity = String(Math.min(deltaOpacity, fadeOut));
      });

      badge.style.opacity = String(Math.min(badgeReveal, fadeOut));
      badge.style.transform = `translateY(${4 * (1 - badgeReveal)}px) scale(${0.8 + 0.2 * badgeReveal})`;

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!isVisible) {
            isVisible = true;
            origin = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        } else {
          isVisible = false;
          cancelAnimationFrame(rafId);
          resetFinalState();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      resetFinalState();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="bg-interface-surface-canvas relative h-[275px] w-full overflow-hidden rounded-[12px]"
    >
      <div className="bg-interface-surface-default border-interface-outline-default border-[1px] shadow-[0_12px_28px_rgba(7,9,13,0.12)] rounded-[20px] absolute left-1/2 top-1/2 flex w-[232px] -translate-x-1/2 -translate-y-1/2 flex-col gap-[10.6px] px-[14px] py-[10.6px]">
        <div className="flex items-center justify-between">
          <span className="text-text-default text-[12.36px] font-medium leading-[17.66px]">
            Results
          </span>
          <div className="origin-right scale-[0.72]">
            <div data-part="badge" className="origin-right">
              <span className="inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full border border-[#007A45]/25 bg-[#007A45]/10 px-2.5 py-0.5 text-[12px] font-medium leading-[16px] text-[#007A45]">
                +18% over-delivered
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-[11px]">
          <div className="bg-interface-surface-default border-interface-outline-default relative h-[50px] flex-1 overflow-hidden rounded-[12px] border-[1px]">
            <span className="text-text-subtle absolute left-[7px] top-[4px] text-[8px] leading-[16px]">
              Views delivered
            </span>
            <span className="absolute left-[7px] top-[22px] flex items-center gap-[4px] whitespace-nowrap">
              <span
                data-part="views"
                className="text-text-default text-copy-body-sm-strong tabular-nums"
              >
                8.4M
              </span>
              <span data-part="delta" className="text-text-positive text-[8px] leading-[16px]">
                +1.2M
              </span>
            </span>
          </div>

          <div className="bg-interface-surface-default border-interface-outline-default relative h-[50px] flex-1 overflow-hidden rounded-[12px] border-[1px]">
            <span className="text-text-subtle absolute left-[7px] top-[4px] text-[8px] leading-[16px]">
              Total posts
            </span>
            <span className="absolute left-[7px] top-[22px] flex items-center gap-[4px] whitespace-nowrap">
              <span
                data-part="posts"
                className="text-text-default text-copy-body-sm-strong tabular-nums"
              >
                320
              </span>
              <span data-part="delta" className="text-text-positive text-[8px] leading-[16px]">
                +100
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-[5px]">
          <div className="bg-interface-surface-default border-interface-outline-default w-full rounded-[6.3px] border-[1px] p-[6.3px]">
            <div className="flex h-[78.66px] gap-[5px]">
              <div className="text-text-subtle flex h-full w-[8px] flex-col items-end justify-between text-[4px] leading-none">
                {Y_TICKS.map((tick) => (
                  <span key={tick}>{tick}</span>
                ))}
              </div>
              <div className="flex flex-1 flex-col">
                <svg
                  viewBox="0 0 182.559 77.714"
                  preserveAspectRatio="none"
                  fill="none"
                  className="h-[77.7px] w-full overflow-visible text-[#00A3FF]"
                >
                  <defs>
                    <linearGradient id="hiw-results-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#00A3FF" stopOpacity="0.34" />
                      <stop offset="1" stopColor="#00A3FF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="hiw-results-line"
                      x1="1.356"
                      y1="0"
                      x2="182.059"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#00A3FF" stopOpacity="0.45" />
                      <stop offset="1" stopColor="#0055AA" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  <g opacity="0.65">
                    <path data-part="area" d={CURVE_AREA_D} fill="url(#hiw-results-area)" />
                  </g>
                  <path
                    data-part="line"
                    d={CURVE_LINE_D}
                    stroke="url(#hiw-results-line)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-text-subtle mt-auto flex items-center text-[4px] leading-none">
                  {X_MONTHS.map((month) => (
                    <span key={month} className="flex-1 text-center">
                      {month}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <img
            src="/landing/how-it-works-platforms.svg"
            alt="Spotify and TikTok"
            width={29}
            height={12}
          />
        </div>
      </div>
    </div>
  );
}

export function HowItWorksSection({
  onOpenModal,
}: {
  onOpenModal: (modal: ActiveModalType) => void;
}) {
  return (
    <section className="px-xl md:px-lg py-5xl md:py-7xl flex scroll-mt-[96px] justify-center">
      <div className="gap-2xl md:gap-7xl flex w-full max-w-[1200px] flex-col items-center md:my-[28px]">
        <ScrollReveal>
          <h2 className="text-text-default text-center font-bold text-[32px] leading-[1.3] tracking-[-0.03em] md:text-[48px]">
            How it works
          </h2>
        </ScrollReveal>

        <ul className="gap-lg md:gap-2xl grid w-full md:grid-cols-3">
          {/* Card 1 */}
          <li className="h-full">
            <ScrollReveal delayMs={0} className="h-full">
              <div className="bg-interface-surface-default border-interface-outline-default shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)] hover:shadow-[0_12px_28px_rgba(0,163,255,0.08)] rounded-md border-[1px] p-xl md:p-2xl gap-xl md:gap-2xl flex h-full flex-col transition-shadow duration-300">
                <CampaignFormVisual
                  onLaunchClick={(rate, budget) =>
                    onOpenModal({
                      type: "notice",
                      badge: "Interactive Preview",
                      title: "Campaign Launch Coming Soon",
                      message: `Preview configuration (${rate} rate, $${budget} budget). Live campaign publishing requires account access, which will be introduced in a future phase.`,
                    })
                  }
                />
                <div className="gap-md flex flex-col">
                  <h3 className="text-text-default text-heading-h4 md:text-heading-h3">
                    Create your campaign
                  </h3>
                  <p className="text-text-subtle text-copy-body-sm-regular md:text-copy-body-regular">
                    Set your budget, explain what content you want and go live.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </li>

          {/* Card 2 */}
          <li className="h-full">
            <ScrollReveal delayMs={100} className="h-full">
              <div className="bg-interface-surface-default border-interface-outline-default shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)] hover:shadow-[0_12px_28px_rgba(0,163,255,0.08)] rounded-md border-[1px] p-xl md:p-2xl gap-xl md:gap-2xl flex h-full flex-col transition-shadow duration-300">
                <CreatorsReelVisual />
                <div className="gap-md flex flex-col">
                  <h3 className="text-text-default text-heading-h4 md:text-heading-h3">
                    Creators join and post
                  </h3>
                  <p className="text-text-subtle text-copy-body-sm-regular md:text-copy-body-regular">
                    Creators get notified, review your brief and start posting.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </li>

          {/* Card 3 */}
          <li className="h-full">
            <ScrollReveal delayMs={200} className="h-full">
              <div className="bg-interface-surface-default border-interface-outline-default shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)] hover:shadow-[0_12px_28px_rgba(0,163,255,0.08)] rounded-md border-[1px] p-xl md:p-2xl gap-xl md:gap-2xl flex h-full flex-col transition-shadow duration-300">
                <ResultsVisual />
                <div className="gap-md flex flex-col">
                  <h3 className="text-text-default text-heading-h4 md:text-heading-h3">
                    See your results
                  </h3>
                  <p className="text-text-subtle text-copy-body-sm-regular md:text-copy-body-regular">
                    Track views, TikTok sounds and Spotify streams in one place.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
