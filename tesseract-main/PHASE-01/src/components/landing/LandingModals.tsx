"use client";

import React, { useEffect } from "react";
import { Info, X } from "lucide-react";
import { BookCallModal } from "./BookCallModal";

export type ActiveModalType =
  | null
  | { type: "contact"; initialTab?: "form" | "call" }
  | { type: "notice"; title: string; message: string; badge?: string };

interface LandingModalsProps {
  modal: ActiveModalType;
  onClose: () => void;
}

export function LandingModals({ modal, onClose }: LandingModalsProps) {
  useEffect(() => {
    if (!modal || modal.type !== "notice") return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modal, onClose]);

  return (
    <>
      <BookCallModal open={modal?.type === "contact"} onClose={onClose} />
      {modal?.type === "notice" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-interface-surface-scrim p-lg backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="animate-modal-pop bg-interface-surface-default border-interface-outline-default w-full max-w-[440px] rounded-lg border p-2xl shadow-2xl">
            <div className="flex items-start justify-between gap-md">
              <div className="flex items-center gap-md">
                <div className="bg-[#00A3FF]/15 text-text-brand flex size-10 shrink-0 items-center justify-center rounded-full">
                  <Info className="size-5" />
                </div>
                <div>
                  {modal.badge && (
                    <span className="bg-[#00A3FF]/12 text-text-brand mb-xs inline-block rounded-full px-md py-xxs text-[11px] font-medium">
                      {modal.badge}
                    </span>
                  )}
                  <h2 id="modal-title" className="text-heading-h5 text-text-default">
                    {modal.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-icon-default hover:text-text-default hover:bg-interface-surface-highlighted inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="text-copy-body-sm-regular text-text-subtle mt-lg leading-relaxed">
              {modal.message}
            </p>
            <div className="mt-xl flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="bg-button-primary-default hover:bg-button-primary-hover text-button-primary-label inline-flex cursor-pointer items-center justify-center rounded-sm px-2xl py-md text-copy-body-sm-strong transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
