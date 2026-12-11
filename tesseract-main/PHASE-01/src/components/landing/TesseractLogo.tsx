import React, { useId } from "react";

export function TesseractIcon({ className = "size-6" }: { className?: string }) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="7" fill={`url(#${gradId})`} />
      <rect x="7.5" y="7.5" width="17" height="17" rx="2" stroke="#FFFFFF" strokeWidth="1.6" />
      <rect x="12" y="12" width="8" height="8" rx="1.2" stroke="#FFFFFF" strokeWidth="1.5" />
      <path
        d="M7.5 7.5L12 12M24.5 7.5L20 12M7.5 24.5L12 20M24.5 24.5L20 20"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00A3FF" />
          <stop offset="0.6" stopColor="#0055AA" />
          <stop offset="1" stopColor="#003E80" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TesseractWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <TesseractIcon className="size-6 shrink-0" />
      <span className="text-[17px] font-bold tracking-[-0.04em] text-text-default">
        TESSARACT
      </span>
    </span>
  );
}
