"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar, SavedLookItem } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { DayInKaraikudi } from "@/components/DayInKaraikudi";
import { OutfitConfigurator } from "@/components/OutfitConfigurator";
import { SignatureGrid } from "@/components/SignatureGrid";
import { BranchConstellation } from "@/components/BranchConstellation";
import { LifestyleAndLove } from "@/components/LifestyleAndLove";
import { PresenceStrip } from "@/components/PresenceStrip";
import { TestimonialsAndSpecs } from "@/components/TestimonialsAndSpecs";
import { BranchBannerModal } from "@/components/BranchBannerModal";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [savedItems, setSavedItems] = useState<SavedLookItem[]>([]);
  const [visitGuideOpen, setVisitGuideOpen] = useState(false);

  const handleSaveLook = (item: SavedLookItem) => {
    setSavedItems((prev) => [
      item,
      ...prev.filter((existing) => existing.id !== item.id),
    ]);
  };

  const handleRemoveSaved = (id: string) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white text-[#141414]">
        <Navbar
          savedItems={savedItems}
          onRemoveSaved={handleRemoveSaved}
          onOpenVisitGuide={() => setVisitGuideOpen(true)}
        />

        <main>
          <HeroSection />
          <ManifestoSection />
          <DayInKaraikudi />
          <OutfitConfigurator onSaveLook={handleSaveLook} />
          <SignatureGrid onSaveLook={handleSaveLook} />
          <BranchConstellation onOpenVisitGuide={() => setVisitGuideOpen(true)} />
          <LifestyleAndLove onOpenVisitGuide={() => setVisitGuideOpen(true)} />
          <PresenceStrip />
          <TestimonialsAndSpecs />
          <BranchBannerModal
            open={visitGuideOpen}
            onOpen={() => setVisitGuideOpen(true)}
            onClose={() => setVisitGuideOpen(false)}
          />
        </main>

        <Footer onOpenVisitGuide={() => setVisitGuideOpen(true)} />
      </div>
    </SmoothScroll>
  );
}
