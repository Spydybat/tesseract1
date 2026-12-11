"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { TesseractWordmark } from "./TesseractLogo";

interface CountryOption {
  code: string;
  iso: string;
  name: string;
  dial: string;
}

const COUNTRIES: CountryOption[] = [
  { code: "IN", iso: "IN", name: "India", dial: "+91" },
  { code: "US", iso: "US", name: "United States", dial: "+1" },
  { code: "GB", iso: "GB", name: "United Kingdom", dial: "+44" },
  { code: "AE", iso: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "CA", iso: "CA", name: "Canada", dial: "+1" },
  { code: "AU", iso: "AU", name: "Australia", dial: "+61" },
  { code: "SG", iso: "SG", name: "Singapore", dial: "+65" },
  { code: "DE", iso: "DE", name: "Germany", dial: "+49" },
  { code: "FR", iso: "FR", name: "France", dial: "+33" },
  { code: "NL", iso: "NL", name: "Netherlands", dial: "+31" },
  { code: "ES", iso: "ES", name: "Spain", dial: "+34" },
  { code: "IT", iso: "IT", name: "Italy", dial: "+39" },
  { code: "BR", iso: "BR", name: "Brazil", dial: "+55" },
  { code: "JP", iso: "JP", name: "Japan", dial: "+81" },
  { code: "KR", iso: "KR", name: "South Korea", dial: "+82" },
];

interface FormValues {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  company: string;
  website: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  countryCode: "IN",
  phone: "",
  company: "",
  website: "",
};

const STORAGE_KEY = "tesseract_book_call_draft_v1";

function loadInitialValues(): FormValues {
  if (typeof window === "undefined") return INITIAL_VALUES;
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<FormValues>;
      return { ...INITIAL_VALUES, ...parsed };
    }
  } catch {
    // Ignore storage restrictions
  }
  return INITIAL_VALUES;
}

function AmbientGlow({
  width,
  height,
  color,
  opacity,
  className = "",
}: {
  width: number;
  height: number;
  color: string;
  opacity: number;
  className?: string;
}) {
  const gradId = useId();
  const cx = width / 2;
  const cy = height / 2;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx={cx} cy={cy} rx={cx} ry={cy} fill={`url(#${gradId})`} />
      <defs>
        <radialGradient
          id={gradId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform={`translate(${cx} ${cy}) scale(${cx} ${cy})`}
        >
          <stop stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function LeftBrandPanel() {
  const chartDots: [number, number][] = [
    [16.4, 38.4],
    [48.0, 29.4],
    [79.7, 17.0],
    [111.3, 5.7],
  ];

  return (
    <div className="bg-[#F6F6F7] border-[#EAEAEB] relative w-full shrink-0 overflow-hidden rounded-2xl border md:h-full md:w-[340px] md:rounded-[20px] md:border-0 lg:w-[480px]">
      {/* Desktop / Tablet Full Composition */}
      <div className="px-6 pt-6 pb-5 md:px-7 md:pt-8 md:pb-0 lg:px-10 lg:pt-12 lg:pb-0 flex h-full flex-col">
        <div>
          <div className="origin-top-left md:scale-[1.15] lg:scale-[1.375]">
            <TesseractWordmark />
          </div>

          <h2 className="text-[#0E0E11] mt-6 md:mt-8 lg:mt-10 font-bold text-[28px] leading-[1.12] tracking-[-0.035em] lg:text-[44px] lg:leading-[48px]">
            Talk to a
            <br />
            campaign expert
          </h2>

          <p className="text-[#4D5562] mt-3 md:mt-4 lg:mt-5 max-w-[392px] text-[14px] leading-[1.55] md:text-[15px] lg:text-[16px] lg:leading-[24px]">
            A member of our team will walk you through how TESSARACT works and help you plan a campaign around your release, product or brand.
          </p>
        </div>

        {/* Layered Floating UI Composition (Desktop/Tablet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-6 hidden min-h-[265px] flex-1 md:block lg:mt-auto lg:h-[330px] lg:flex-none"
        >
          <div className="md:origin-bottom-left md:scale-[0.72] lg:scale-100 absolute inset-x-0 bottom-0 h-[330px]">
            {/* Ambient TESSARACT blue glows */}
            <AmbientGlow
              width={420}
              height={300}
              color="#00A3FF"
              opacity={0.22}
              className="absolute left-[-60px] top-[90px]"
            />
            <AmbientGlow
              width={400}
              height={300}
              color="#0055AA"
              opacity={0.18}
              className="absolute left-[180px] top-[110px]"
            />
            <AmbientGlow
              width={300}
              height={220}
              color="#003E80"
              opacity={0.14}
              className="absolute left-[100px] top-[180px]"
            />

            {/* Bottom Floating CTA Pill (CLIPSTER: left-[71px] top-[243px]) */}
            <div className="bg-white absolute left-[71px] top-[243px] flex items-center gap-4 rounded-full py-1 pr-1 pl-3 shadow-[0_10px_28px_0_rgba(7,9,13,0.12)]">
              <span className="text-[#0E0E11] text-[11px] font-medium leading-[1.3] whitespace-nowrap">
                Plan my next campaign
              </span>
              <span className="bg-[#00A3FF] flex size-6 items-center justify-center rounded-full shadow-[0_2px_10px_rgba(0,163,255,0.35)]">
                <ArrowRight className="size-4 text-white" />
              </span>
            </div>

            {/* Floating Live Post Chart Card (CLIPSTER: left-[272px] top-[139px]) */}
            <div
              className="animate-float-gentle bg-white border-[#EAEAEB] absolute left-[272px] top-[139px] flex flex-col gap-1.5 rounded-[8px] border p-2 shadow-[0_10px_28px_0_rgba(7,9,13,0.12)]"
              style={{ animationDelay: "1.1s" }}
            >
              <span className="flex items-center gap-1">
                <span className="size-[4.5px] rounded-full bg-[#00A3FF] animate-pulse" />
                <span className="text-[#0E0E11] text-[8px] font-semibold leading-[1.4]">
                  Live post
                </span>
              </span>
              <svg width="114.739" height="48.6087" viewBox="0 0 114.739 48.6087" fill="none">
                <path
                  d="M0.565334 41.826L16.3914 38.4347L32.2175 33.913L48.0436 29.3912L63.8697 21.4782L79.6958 16.9564L95.5219 10.1738L111.348 5.6521"
                  stroke="#007A45"
                  strokeWidth="1.13043"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-chart-draw"
                />
                {chartDots.map(([cx, cy]) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy={cy}
                    r="2.82609"
                    fill="white"
                    stroke="#007A45"
                    strokeWidth="1.13043"
                  />
                ))}
              </svg>
            </div>

            {/* Floating Verified Views Badge (CLIPSTER: left-[341px] top-[207px]) */}
            <div
              className="animate-float-gentle bg-[#07090D] absolute left-[341px] top-[207px] flex flex-col gap-0.5 rounded-[10px] p-2 shadow-[0_12px_28px_rgba(7,9,13,0.22)]"
              style={{ animationDelay: "0.5s" }}
            >
              <span className="text-[16px] font-medium leading-[24px] text-white tabular-nums">
                165B+
              </span>
              <span className="text-[8px] leading-[1.3] text-white">
                views delivered
              </span>
            </div>

            {/* Floating Avatar + Conversation Message Card (CLIPSTER: left-[46px] top-[8px]) */}
            <div className="animate-float-gentle absolute left-[46px] top-[8px] flex items-end gap-2">
              <span className="bg-[#00A3FF] flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-white shadow-[0_6px_16px_rgba(0,163,255,0.3)]">
                <span className="text-[11px] font-semibold leading-[1.3] text-white">T</span>
              </span>
              <div className="bg-white border-[#EAEAEB] flex flex-col gap-1 rounded-t-2xl rounded-br-2xl rounded-bl-[8px] border px-3 pt-2 pb-3 shadow-[0_10px_28px_0_rgba(7,9,13,0.12)]">
                <span className="text-[#0055AA] text-[11px] font-semibold leading-[1.3]">
                  TESSARACT campaign team
                </span>
                <span className="text-[#0E0E11] w-[227px] text-[13px] leading-[18px]">
                  Tell us about your release: markets, timing, budget. We&rsquo;ll map out the campaign with you.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Mobile Layered Strip (< md) */}
        <div
          aria-hidden="true"
          className="mt-4 flex flex-wrap items-center gap-2 md:hidden"
        >
          <div className="bg-white border-[#EAEAEB] flex items-center gap-2 rounded-full border py-1 pr-2 pl-2.5 shadow-xs">
            <span className="bg-[#00A3FF] flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-white">
              T
            </span>
            <span className="text-[11px] font-medium text-[#0E0E11]">
              Plan my next campaign
            </span>
          </div>
          <div className="bg-[#07090D] flex items-center gap-1.5 rounded-full px-2.5 py-1 text-white">
            <span className="size-1.5 rounded-full bg-[#00A3FF]" />
            <span className="text-[11px] font-semibold tabular-nums">165B+</span>
            <span className="text-[10px] text-white/75">views verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function validateField(name: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  switch (name) {
    case "fullName":
      if (!trimmed) return "Enter your full name";
      if (trimmed.length < 2) return "Enter at least 2 characters";
      return undefined;
    case "email":
      if (!trimmed) return "Enter your email address";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Enter a valid email address";
      }
      return undefined;
    case "phone": {
      if (!trimmed) return "Enter your phone number";
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        return "Enter a valid phone number";
      }
      return undefined;
    }
    case "company":
      if (!trimmed) return "Enter your company or artist name";
      return undefined;
    case "website": {
      if (!trimmed) return "Enter your website";
      const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      try {
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes(".")) {
          return "Enter a valid website (e.g., yourcompany.com)";
        }
      } catch {
        return "Enter a valid website (e.g., yourcompany.com)";
      }
      return undefined;
    }
    default:
      return undefined;
  }
}

export function BookCallModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const countryListboxId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const countryTriggerRef = useRef<HTMLButtonElement>(null);
  const countryMenuRef = useRef<HTMLDivElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const closeTimerRef = useRef<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const [values, setValues] = useState<FormValues>(loadInitialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<"details" | "next-step">("details");
  const [creatorNoticeOpen, setCreatorNoticeOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [selectedDemoSlot, setSelectedDemoSlot] = useState("Tue · 11:00 AM IST");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const countryDropdownOpenRef = useRef(false);
  const [dropdownRect, setDropdownRect] = useState<{
    top: number;
    left: number;
    openUpward: boolean;
  } | null>(null);

  useEffect(() => {
    countryDropdownOpenRef.current = countryDropdownOpen;
  }, [countryDropdownOpen]);

  const triggerClose = useCallback(() => {
    if (closeTimerRef.current !== null) return;
    setIsClosing(true);
    setCountryDropdownOpen(false);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setIsClosing(false);
      setStep("details");
      setErrors({});
      onClose();
    }, 180);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  // Save answers as user types
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      // Ignore storage restrictions
    }
  }, [values]);

  // Outside click / resize / scroll positioning for unclipped country dropdown
  useEffect(() => {
    if (!countryDropdownOpen) return;

    const updatePosition = () => {
      const btn = countryTriggerRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const menuHeight = 256;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const openUpward = spaceBelow < menuHeight && rect.top > menuHeight + 12;
      setDropdownRect({
        top: openUpward ? rect.top - 6 : rect.bottom + 6,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - 280)),
        openUpward,
      });
    };

    updatePosition();

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        !countryTriggerRef.current?.contains(target) &&
        !countryMenuRef.current?.contains(target)
      ) {
        setCountryDropdownOpen(false);
      }
    };

    window.addEventListener("resize", updatePosition);
    scrollAreaRef.current?.addEventListener("scroll", updatePosition);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);

    return () => {
      window.removeEventListener("resize", updatePosition);
      scrollAreaRef.current?.removeEventListener("scroll", updatePosition);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [countryDropdownOpen]);

  // Body scroll lock, wheel guard on backdrop, Escape handling, and focus management while open
  useEffect(() => {
    if (!open) return;
    scrollAreaRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus();

    const prevDocOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const overlayEl = overlayRef.current;
    const onWheel = (e: WheelEvent) => {
      if (
        !modalBoxRef.current?.contains(e.target as Node) &&
        !countryMenuRef.current?.contains(e.target as Node)
      ) {
        e.preventDefault();
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (
        !modalBoxRef.current?.contains(e.target as Node) &&
        !countryMenuRef.current?.contains(e.target as Node)
      ) {
        e.preventDefault();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (countryDropdownOpenRef.current) {
          setCountryDropdownOpen(false);
          countryTriggerRef.current?.focus();
          return;
        }
        triggerClose();
      }
    };
    overlayEl?.addEventListener("wheel", onWheel, { passive: false });
    overlayEl?.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevDocOverflow;
      document.body.style.overflow = prevBodyOverflow;
      overlayEl?.removeEventListener("wheel", onWheel);
      overlayEl?.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, triggerClose]);

  if (!open) return null;

  const activeCountry =
    COUNTRIES.find((c) => c.code === values.countryCode) ?? COUNTRIES[0];

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setCountryDropdownOpen(false);

    const fieldsToValidate: (keyof FormValues)[] = [
      "fullName",
      "email",
      "phone",
      "company",
      "website",
    ];
    const nextErrors: FormErrors = {};
    let hasError = false;

    for (const field of fieldsToValidate) {
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        hasError = true;
      }
    }

    setErrors(nextErrors);
    if (hasError) return;

    setStep("next-step");
    scrollAreaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputBaseClass = (hasErr: boolean) =>
    `h-[50px] w-full rounded-[12px] border px-4 text-[14px] text-[#0E0E11] placeholder:text-[#9CA3AF] outline-none transition-all ${
      hasErr
        ? "bg-white border-[#B81D1F] focus:border-[#B81D1F] focus:ring-2 focus:ring-[#B81D1F]/15"
        : "bg-[#FAFAFB] border-[#EAEAEB] focus:bg-white focus:border-[#00A3FF] focus:ring-2 focus:ring-[#00A3FF]/15"
    }`;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={`fixed inset-0 z-50 flex items-center justify-center overscroll-none md:p-[11px] xl:p-6 transition-opacity duration-180 ${
        isClosing ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Translucent dark backdrop */}
      <div
        aria-hidden="true"
        onClick={triggerClose}
        className={`bg-[#07090D]/60 absolute inset-0 backdrop-blur-sm transition-opacity duration-180 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Main Two-Column Rounded Container (~43% left / ~57% right) */}
      <div
        ref={modalBoxRef}
        className={`${
          isClosing ? "animate-modal-close" : "animate-modal-pop"
        } bg-white relative z-10 flex h-full w-full flex-col overflow-hidden shadow-[0_24px_80px_rgba(7,9,13,0.3)] md:h-[760px] md:max-h-full md:w-[1120px] md:max-w-full md:flex-row md:rounded-[24px] md:py-3 md:pl-3`}
      >
        {/* Mobile Top Close Bar */}
        <div className="border-[#EAEAEB] flex shrink-0 items-center justify-between border-b bg-white px-4 py-2 md:hidden">
          <TesseractWordmark />
          <button
            type="button"
            onClick={triggerClose}
            aria-label="Close modal"
            className="text-[#4D5562] hover:bg-[#F6F6F7] hover:text-[#0E0E11] inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable wrapper on small mobile; column split on tablet/desktop */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
          {/* LEFT PANEL (Brand Story + Floating Composition) */}
          <div className="p-4 pb-0 md:flex md:h-full md:p-0">
            <LeftBrandPanel />
          </div>

          {/* RIGHT PANEL (Booking Form) */}
          <div className="relative flex min-h-0 min-w-0 flex-1 flex-col bg-white">
            {/* Desktop/Tablet Top-Right Close Button (CLIPSTER: top-2xl right-2xl -> 24px) */}
            <button
              type="button"
              onClick={triggerClose}
              aria-label="Close modal"
              className="text-[#4D5562] hover:bg-[#F6F6F7] hover:text-[#0E0E11] absolute top-6 right-6 z-20 hidden size-9 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF] md:inline-flex"
            >
              <X className="size-5" />
            </button>

            <div className="shrink-0 px-4 pt-6 pb-3 md:pt-10 md:pl-8 md:pr-12 md:pb-4">
              <h1
                ref={headingRef}
                id={titleId}
                tabIndex={-1}
                className="text-[#0E0E11] text-[24px] leading-[36px] font-semibold tracking-[-0.025em] outline-none md:text-[30px] md:leading-[42px]"
              >
                Book a 30-minute call
              </h1>
            </div>

            <div
              ref={scrollAreaRef}
              className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 md:pb-10 md:pl-8 md:pr-12"
            >
              {/* Top Step Progress Bar (matching CLIPSTER quiz progress indicator) */}
              <div
                aria-hidden="true"
                className="bg-[#ECECEF] mb-6 h-[4px] w-full overflow-hidden rounded-full"
              >
                <div
                  className="bg-[#00A3FF] h-full rounded-full transition-all duration-300 ease-out"
                  style={{ width: step === "details" ? "7%" : "64%" }}
                />
              </div>

              {step === "details" ? (
                <div className="flex flex-col gap-4">
                  <p className="text-[#0E0E11] text-[17px] leading-[24px] font-semibold md:text-[18px]">
                    First, a few details
                  </p>

                  {/* Creator Notice Banner (borderless soft pill matching CLIPSTER) */}
                  <div className="bg-[#F5F5F6] rounded-[10px] px-4 py-3 text-[13px] leading-[1.45] text-[#4D5562]">
                    <span>Creator or clipper? This form is for brands. </span>
                    <button
                      type="button"
                      onClick={() => setCreatorNoticeOpen((p) => !p)}
                      className="text-[#0E0E11] hover:text-[#0055AA] inline cursor-pointer font-semibold underline decoration-[#0E0E11]/70 underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF]"
                    >
                      Start as a creator
                    </button>

                    {creatorNoticeOpen && (
                      <div
                        role="status"
                        className="border-[#00A3FF]/25 bg-white mt-2.5 flex items-start gap-2.5 rounded-[8px] border p-3 text-left"
                      >
                        <Sparkles className="text-[#00A3FF] mt-0.5 size-4 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-semibold text-[#0E0E11]">
                            Creator Onboarding Coming Soon
                          </p>
                          <p className="mt-0.5 text-[12px] leading-[1.45] text-[#4D5562]">
                            Creator sign-up and authentication are not active in this Public View preview yet. Browse open campaigns on <span className="font-medium text-[#0055AA]">/discover</span> in Phase 2.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Brand Booking Details Form (in-field placeholders matching CLIPSTER) */}
                  <form onSubmit={handleContinue} noValidate className="flex flex-col gap-3">
                    {/* 1. Full name */}
                    <div>
                      <label htmlFor="book-call-fullname" className="sr-only">
                        Full name
                      </label>
                      <input
                        id="book-call-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleFieldChange("fullName", e.target.value)}
                        placeholder="Full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className={inputBaseClass(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p className="mt-1 px-1 text-[12px] text-[#B81D1F]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* 2. Email address */}
                    <div>
                      <label htmlFor="book-call-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="book-call-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        placeholder="you@email.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1 px-1 text-[12px] text-[#B81D1F]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* 3. Unified Phone Container with Country Code Trigger (Default: India +91) */}
                    <div>
                      <label htmlFor="book-call-phone" className="sr-only">
                        Phone number
                      </label>
                      <div
                        className={`flex h-[50px] w-full items-center gap-3 rounded-[12px] border px-4 transition-all ${
                          errors.phone
                            ? "bg-white border-[#B81D1F] focus-within:border-[#B81D1F] focus-within:ring-2 focus-within:ring-[#B81D1F]/15"
                            : "bg-[#FAFAFB] border-[#EAEAEB] focus-within:bg-white focus-within:border-[#00A3FF] focus-within:ring-2 focus-within:ring-[#00A3FF]/15"
                        }`}
                      >
                        <button
                          ref={countryTriggerRef}
                          type="button"
                          id="book-call-country-trigger"
                          aria-label={`Country code ${activeCountry.name} ${activeCountry.dial}`}
                          aria-haspopup="listbox"
                          aria-expanded={countryDropdownOpen}
                          aria-controls={countryListboxId}
                          onClick={() => setCountryDropdownOpen((prev) => !prev)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded py-1 text-[14px] outline-none transition-colors hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#00A3FF]"
                        >
                          <span className="font-medium text-[#0E0E11]">
                            {activeCountry.iso}
                          </span>
                          <span className="text-[#6E7684] tabular-nums">
                            {activeCountry.dial}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`size-3.5 text-[#6E7684] transition-transform duration-150 ${
                              countryDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <input
                          ref={phoneInputRef}
                          id="book-call-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel-national"
                          value={values.phone}
                          onChange={(e) => handleFieldChange("phone", e.target.value)}
                          placeholder="Phone number"
                          aria-invalid={Boolean(errors.phone)}
                          className="min-w-0 flex-1 bg-transparent text-[14px] text-[#0E0E11] placeholder:text-[#9CA3AF] outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 px-1 text-[12px] text-[#B81D1F]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* 4. Company or artist name */}
                    <div>
                      <label htmlFor="book-call-company" className="sr-only">
                        Company or artist name
                      </label>
                      <input
                        id="book-call-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) => handleFieldChange("company", e.target.value)}
                        placeholder="Company or artist name"
                        aria-invalid={Boolean(errors.company)}
                        className={inputBaseClass(Boolean(errors.company))}
                      />
                      {errors.company && (
                        <p className="mt-1 px-1 text-[12px] text-[#B81D1F]" role="alert">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    {/* 5. Website */}
                    <div>
                      <label htmlFor="book-call-website" className="sr-only">
                        Website
                      </label>
                      <input
                        id="book-call-website"
                        name="website"
                        type="text"
                        inputMode="url"
                        autoComplete="url"
                        value={values.website}
                        onChange={(e) => handleFieldChange("website", e.target.value)}
                        placeholder="Website (yourcompany.com)"
                        aria-invalid={Boolean(errors.website)}
                        className={inputBaseClass(Boolean(errors.website))}
                      />
                      {errors.website && (
                        <p className="mt-1 px-1 text-[12px] text-[#B81D1F]" role="alert">
                          {errors.website}
                        </p>
                      )}
                    </div>

                    {/* Continue Button + Left-Aligned Footer */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="bg-[#00A3FF] hover:bg-[#008CE0] active:bg-[#0055AA] inline-flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0055AA] focus-visible:outline-offset-2"
                      >
                        Continue
                        <ArrowRight className="size-4" />
                      </button>

                      <p className="mt-3 text-left text-[12px] text-[#6E7684]">
                        We save your answers as you go.{" "}
                        <button
                          type="button"
                          onClick={() => setPrivacyOpen((p) => !p)}
                          className="text-[#6E7684] hover:text-[#0E0E11] cursor-pointer underline underline-offset-2 transition-colors"
                        >
                          Privacy
                        </button>
                      </p>

                      {privacyOpen && (
                        <div className="bg-[#F6F6F7] border-[#EAEAEB] mt-2.5 flex items-start gap-2 rounded-[8px] border p-2.5 text-[11px] leading-[1.45] text-[#4D5562]">
                          <ShieldCheck className="text-[#0055AA] mt-0.5 size-3.5 shrink-0" />
                          <span>
                            Your draft inputs are stored only in your current browser session in this Public View demo and are never transmitted to any external backend.
                          </span>
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              ) : (
                /* Step 2: Demo / Coming Soon Next Step (Preserves All Values) */
                <div className="animate-dash-row-enter flex flex-col gap-5">
                  <div className="border-[#00A3FF]/30 bg-[#00A3FF]/[0.06] flex items-start gap-3 rounded-md border p-4">
                    <Calendar className="text-[#0055AA] mt-0.5 size-5 shrink-0" />
                    <div>
                      <span className="bg-[#00A3FF]/15 text-[#0055AA] inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        Demo Preview · Calendar Coming Soon
                      </span>
                      <h3 className="text-[#0E0E11] mt-1.5 text-[16px] font-semibold">
                        Live calendar booking is not yet connected
                      </h3>
                      <p className="text-[#4D5562] mt-1 text-[13px] leading-[1.5]">
                        Your details passed frontend validation and have been preserved locally. No real appointment was scheduled and no data was sent to a server.
                      </p>
                    </div>
                  </div>

                  {/* Preserved Answers Summary */}
                  <div className="bg-[#F6F6F7] border-[#EAEAEB] rounded-md border p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#4D5562]">
                        Your preserved details
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setStep("details");
                          scrollAreaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-[#0055AA] hover:text-[#003E80] inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold"
                      >
                        <ArrowLeft className="size-3.5" />
                        Edit details
                      </button>
                    </div>

                    <dl className="mt-3 grid grid-cols-1 gap-2.5 text-[13px] sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] text-[#6E7684]">Full name</dt>
                        <dd className="font-medium text-[#0E0E11]">{values.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[#6E7684]">Email</dt>
                        <dd className="font-medium text-[#0E0E11] truncate">{values.email}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[#6E7684]">Phone</dt>
                        <dd className="font-medium text-[#0E0E11] tabular-nums">
                          {activeCountry.dial} {values.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[#6E7684]">Company / Artist</dt>
                        <dd className="font-medium text-[#0E0E11]">{values.company}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] text-[#6E7684]">Website</dt>
                        <dd className="font-medium text-[#0055AA] truncate">{values.website}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Sample Time Slot Preview (Explicitly Demo Only) */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[13px] font-medium text-[#0E0E11]">
                      <Clock className="size-4 text-[#0055AA]" />
                      Example 30-minute slots (Demo preview only)
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {[
                        "Tue · 11:00 AM IST",
                        "Tue · 4:30 PM IST",
                        "Wed · 2:00 PM IST",
                        "Thu · 6:00 PM IST",
                      ].map((slot) => {
                        const isPicked = selectedDemoSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedDemoSlot(slot)}
                            className={`cursor-pointer rounded-sm border px-3 py-2 text-left text-[12px] font-medium transition-colors ${
                              isPicked
                                ? "border-[#00A3FF] bg-[#00A3FF]/10 text-[#0055AA]"
                                : "border-[#EAEAEB] bg-white text-[#4D5562] hover:border-[#C9CDD4]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStep("details");
                        scrollAreaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="border-[#D2D5DB] hover:bg-[#F6F6F7] inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-5 py-2.5 text-[14px] font-semibold text-[#0E0E11] transition-colors"
                    >
                      <ArrowLeft className="size-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={triggerClose}
                      className="bg-[#00A3FF] hover:bg-[#008CE0] inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_4px_18px_rgba(0,163,255,0.3)] transition-colors"
                    >
                      <CheckCircle2 className="size-4" />
                      Close Demo Preview
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Unclipped Country Code Dropdown Popover (anchored to trigger via fixed coordinates) */}
      {countryDropdownOpen && dropdownRect && (
        <div
          ref={countryMenuRef}
          id={countryListboxId}
          role="listbox"
          aria-label="Select country calling code"
          className="bg-white border-[#EAEAEB] fixed z-[80] max-h-64 w-[264px] overflow-y-auto rounded-[12px] border p-1.5 shadow-[0_16px_44px_rgba(7,9,13,0.18)]"
          style={{
            left: dropdownRect.left,
            ...(dropdownRect.openUpward
              ? { bottom: window.innerHeight - dropdownRect.top }
              : { top: dropdownRect.top }),
          }}
        >
          {COUNTRIES.map((c) => {
            const isSelected = c.code === activeCountry.code;
            return (
              <button
                key={c.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  handleFieldChange("countryCode", c.code);
                  setCountryDropdownOpen(false);
                  phoneInputRef.current?.focus();
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                  isSelected
                    ? "bg-[#00A3FF]/10 font-semibold text-[#0055AA]"
                    : "text-[#0E0E11] hover:bg-[#F5F5F6]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="w-6 shrink-0 text-[12px] font-semibold text-[#4D5562]">
                    {c.iso}
                  </span>
                  <span className="truncate">{c.name}</span>
                </span>
                <span className="ml-2 flex shrink-0 items-center gap-1.5 text-[12px] text-[#6E7684] tabular-nums">
                  {c.dial}
                  {isSelected && <Check className="size-3.5 text-[#00A3FF]" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
