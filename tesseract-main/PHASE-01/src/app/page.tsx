"use client";

import React, { useState } from "react";
import { LandingNav } from "@/components/landing/LandingNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { LogoMarquee } from "@/components/landing/LogoMarquee";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { AntiFraudSection } from "@/components/landing/AntiFraudSection";
import { DashboardPreview } from "@/components/landing/DashboardPreview";
import { ReviewsSection } from "@/components/landing/ReviewsSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";
import { LandingModals, type ActiveModalType } from "@/components/landing/LandingModals";

export default function HomePage() {
  const [modal, setModal] = useState<ActiveModalType>(null);

  return (
    <div className="bg-interface-surface-canvas text-text-default min-h-dvh">
      <LandingNav onOpenModal={setModal} />

      <main className="md:gap-5xl flex flex-col">
        <HeroSection onOpenModal={setModal} />
        <LogoMarquee />
        <HowItWorksSection onOpenModal={setModal} />
        <AntiFraudSection />
        <DashboardPreview onOpenModal={setModal} />
        <ReviewsSection />
        <FaqSection onOpenModal={setModal} />
      </main>

      <Footer onOpenModal={setModal} />
      <LandingModals modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
