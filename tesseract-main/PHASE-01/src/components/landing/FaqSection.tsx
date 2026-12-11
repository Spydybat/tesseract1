"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "./MotionPrimitives";
import type { ActiveModalType } from "./LandingModals";

const BRAND_FAQS = [
  {
    question: "How is TESSARACT different from influencer marketing or hiring an agency?",
    answer:
      "With influencer marketing you pay fixed fees per creator or per month before you know how the content will perform. With TESSARACT, you set a budget and a rate per million views, and only pay for verified views on content that follows your brief.",
  },
  {
    question: "What does TESSARACT cost?",
    answer:
      "You choose your CPM and total budget, and creators are paid from that budget based on the views they generate. TESSARACT charges a 20% fee, which covers the platform, verification, moderation and payouts.",
  },
  {
    question: "How do you prevent bots and fake views?",
    answer:
      "Creators connect their accounts through official OAuth login, so data come straight from the platforms, not self-reported. Every post is monitored for bought or botted views and engagement, and suspicious posts are flagged and removed before payout.",
  },
  {
    question: "Who decides which videos get paid?",
    answer:
      "You set the rules, and our moderation team enforces them. Every campaign has a brief, and each video is reviewed against it before it can earn. Videos that don't match don't get paid.",
  },
  {
    question: "How fast can a campaign go live?",
    answer:
      "Self-serve campaigns go live as soon as your balance is funded. Creators typically start submitting within 1 hour.",
  },
  {
    question: "How do I pay for a campaign?",
    answer:
      "You can fund your TESSARACT balance by card, bank transfer or crypto. All payments are in USD, and invoices are available for every deposit.",
  },
  {
    question: "What happens to budget that isn't spent?",
    answer:
      "When a campaign ends, any unspent budget returns to your TESSARACT balance. You can use it on another campaign or request a refund at any time.",
  },
  {
    question: "Can I track streams and sound usage from my campaign?",
    answer:
      "Yes. If your campaign promotes a song on Spotify, your report shows its daily and all-time streams, with the launch day marked. If your campaign uses a TikTok sound, your report shows how many videos used it.",
  },
  {
    question: "Can I boost the best-performing posts as ads?",
    answer:
      "Yes, on TikTok. Any post submitted to your campaign can be boosted as a Spark Ad. Instead of chasing creators for ad codes, you request the code in your dashboard, and they approve it in one click.",
  },
  {
    question: "I run an agency. Can I manage my clients' campaigns on TESSARACT?",
    answer:
      "Yes. You can run campaigns for multiple clients from one account and have access to agency-exclusive tools. Contact us and we'll set up your agency account.",
  },
];

const CREATOR_FAQS = [
  {
    question: "How does TESSARACT work?",
    answer:
      "Brands launch campaigns, you create and post content that fits the brief and get paid based on the views you achieve.",
  },
  {
    question: "How do I join my first campaign?",
    answer:
      "Browse our Discover page and select a campaign that fits. We also suggest campaigns inside the \"For You\" section and send notifications from time to time.",
  },
  {
    question: "How do I submit my content?",
    answer:
      "Tap the \"Submit\" button on the campaign and paste the link to your post. You only get paid for views after submission.",
  },
  {
    question: "Why was my submission rejected?",
    answer:
      "Every rejection includes a detailed reason and it's usually because the brief was not followed. You can always appeal inside our community Discord.",
  },
  {
    question: "When do I get paid for my campaign earnings?",
    answer:
      "A campaign ends once its budget has been used up and it takes an additional 24-48 hours for the final review. Once the earnings hit your wallet, you can withdraw to PayPal, Bank Transfer, Crypto or gift cards.",
  },
  {
    question: "How do I add the campaign sound (music campaigns)?",
    answer:
      "Use the exact sound provided inside the campaign. You cannot use an unrelated song and add ours on top. If your video already includes the audio, you still need to add the campaign sound with a minimum of 5% volume. Otherwise the platform won't tag the sound. If you add the sound directly through the platform, set it to at least 75% volume.",
  },
  {
    question: "How many views do I need to get paid?",
    answer:
      "Every campaign lists a minimum view count. Each video has to reach that number on its own to be eligible for a payout; views across different videos don't add up.",
  },
  {
    question: "What is TESSARACT's fee?",
    answer: "A flat 5% withdrawal fee. No other hidden fees or charges.",
  },
];

export function FaqSection({
  onOpenModal,
}: {
  onOpenModal: (modal: ActiveModalType) => void;
}) {
  const [audience, setAudience] = useState<"brands" | "creators">("brands");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = audience === "brands" ? BRAND_FAQS : CREATOR_FAQS;

  return (
    <section className="px-xl md:px-lg py-5xl md:py-7xl flex justify-center">
      <div className="gap-xl md:gap-3xl flex w-full max-w-[960px] flex-col items-center md:my-[48px]">
        <ScrollReveal>
          <h2 className="text-text-default text-center font-bold text-[32px] leading-[1.3] tracking-[-0.03em] md:text-[48px]">
            Questions before <br className="md:hidden" />
            you launch?
          </h2>
        </ScrollReveal>

        <ScrollReveal delayMs={60}>
          <div
            role="radiogroup"
            aria-label="Questions for"
            className="rounded-toggle-group-radius bg-toggle-group-bg border-toggle-group-outline gap-toggle-group-gap px-toggle-group-padding-x py-toggle-group-padding-y inline-flex w-fit max-w-full flex-wrap items-center border"
          >
            {(
              [
                { value: "brands", label: "Brands" },
                { value: "creators", label: "Creators" },
              ] as const
            ).map((opt) => {
              const active = audience === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setAudience(opt.value);
                    setOpenIndex(0);
                  }}
                  className={`rounded-toggle-group-item-radius cursor-pointer px-lg py-sm text-copy-body-sm-strong transition-all duration-200 ${
                    active
                      ? "bg-toggle-group-item-bg-selected text-toggle-group-item-text-selected shadow-xs"
                      : "text-toggle-group-item-text-default hover:text-text-default"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="flex w-full flex-col gap-md">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-interface-surface-default border-interface-outline-default hover:border-[#00A3FF]/30 rounded-faq-accordion-radius border transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="gap-lg px-lg py-ml md:px-xl md:py-lg flex w-full cursor-pointer items-center justify-between text-left"
                >
                  <span className="text-copy-body-strong text-text-default">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`text-icon-default size-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-lg pb-lg md:px-xl md:pb-xl text-copy-body-sm-regular text-text-subtle leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-copy-body-regular text-text-subtle mt-md text-center">
          Still have questions?{" "}
          <button
            type="button"
            onClick={() => onOpenModal({ type: "contact", initialTab: "form" })}
            className="text-text-brand cursor-pointer font-medium hover:underline"
          >
            Contact us
          </button>
        </p>
      </div>
    </section>
  );
}
