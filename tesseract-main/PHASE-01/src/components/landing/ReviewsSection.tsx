"use client";

import React, { useState } from "react";
import { ScrollReveal } from "./MotionPrimitives";
import { DiscordIcon, TrustpilotStarIcon, XSocialIcon } from "./SocialIcons";

interface ReviewItem {
  author: string;
  source: "trustpilot" | "discord" | "x";
  byline: string;
  date: string;
  text: string;
}

const REVIEWS: ReviewItem[] = [
  {
    author: "arai",
    source: "trustpilot",
    byline: "Nigeria",
    date: "2026-04-18",
    text: "I just started using TESSARACT and it's honestly easier and better than expected, as long as you follow the requirements. Their support system is pretty great too!",
  },
  {
    author: "Kyote",
    source: "trustpilot",
    byline: "United States",
    date: "2025-12-08",
    text: "They make everything very easy for creators, and the support team is very helpful. Thank you TESSARACT!",
  },
  {
    author: "Vinay Kumar N",
    source: "trustpilot",
    byline: "India",
    date: "2026-03-06",
    text: "Really great platform that creates huge opportunities to earn. Helped me pay my college fee. Thank you TESSARACT and team.",
  },
  {
    author: "Max Red",
    source: "trustpilot",
    byline: "India",
    date: "2025-11-17",
    text: "Everything about TESSARACT is awesome from campaign to payout. I am very grateful that I got to join the team. They are very efficient and attentive to their clipper community.",
  },
  {
    author: "Ejiro E.",
    source: "trustpilot",
    byline: "Nigeria",
    date: "2026-01-23",
    text: "TESSARACT has been a good opportunity for creators like me and I love the steady campaigns.",
  },
  {
    author: "Rahul Pandey",
    source: "trustpilot",
    byline: "India",
    date: "2025-11-25",
    text: "Legit and trustworthy platform, works smoothly and helped me earn from my edits. Best platform in the niche.",
  },
  {
    author: "Sandeep Ganju",
    source: "trustpilot",
    byline: "India",
    date: "2026-04-02",
    text: "I had a payment issue on my side and needed some guidance, and they did support me and resolved my problem and also guided me.",
  },
  {
    author: "junior oliver",
    source: "trustpilot",
    byline: "Nigeria",
    date: "2025-10-31",
    text: "TESSARACT is one of the best clipping platforms in the world. They pay well and their moderators treat people with respect.",
  },
];

function SourceBadge({ source }: { source: ReviewItem["source"] }) {
  if (source === "trustpilot") {
    return (
      <span className="inline-flex items-center gap-0.5 text-[#00995F]" aria-label="Trustpilot">
        {Array.from({ length: 5 }).map((_, i) => (
          <TrustpilotStarIcon key={i} className="size-3.5" />
        ))}
      </span>
    );
  }
  if (source === "discord") {
    return (
      <span className="inline-flex items-center gap-1 text-[#5865F2]" aria-label="Discord">
        <DiscordIcon className="size-4" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-text-subtle" aria-label="X">
      <XSocialIcon className="size-3.5" />
    </span>
  );
}

export function ReviewsSection() {
  const [expanded, setExpanded] = useState(false);
  const visibleReviews = expanded ? REVIEWS : REVIEWS.slice(0, 4);

  return (
    <section className="px-xl md:px-lg py-5xl md:py-7xl flex justify-center">
      <div className="gap-2xl md:gap-4xl flex w-full max-w-[1200px] flex-col items-center">
        <ScrollReveal>
          <header className="gap-ml md:gap-2xl flex max-w-[780px] flex-col items-center text-center">
            <h2 className="text-text-default font-bold text-[32px] leading-[1.3] tracking-[-0.03em] md:text-[48px]">
              What creators are saying
            </h2>
            <p className="text-text-subtle text-copy-body-regular md:text-[20px] md:leading-[30px] md:font-medium">
              Reference creator feedback showcase from across the network.
            </p>
          </header>
        </ScrollReveal>

        <div className="grid w-full gap-lg sm:grid-cols-2 lg:grid-cols-4">
          {visibleReviews.map((review, idx) => (
            <ScrollReveal key={`${review.author}-${review.date}`} delayMs={idx * 50} className="h-full">
              <article className="bg-interface-surface-default border-interface-outline-default hover:border-[#00A3FF]/35 flex h-full flex-col justify-between gap-lg rounded-md border p-xl shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <SourceBadge source={review.source} />
                    <span className="text-copy-caption text-text-ghost">{review.date}</span>
                  </div>
                  <p className="text-copy-body-sm-regular text-text-default leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="border-interface-outline-default flex items-center justify-between border-t pt-md">
                  <div>
                    <p className="text-copy-body-sm-strong text-text-default">{review.author}</p>
                    <p className="text-copy-caption text-text-subtle">{review.byline}</p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="bg-interface-surface-default hover:bg-interface-surface-highlighted border-interactive-secondary-outline-default text-text-default cursor-pointer rounded-md border px-2xl py-md text-copy-body-sm-strong transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
        >
          {expanded ? "Show less" : "See more reviews"}
        </button>
      </div>
    </section>
  );
}
