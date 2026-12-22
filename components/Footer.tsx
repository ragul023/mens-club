"use client";

import React, { useState } from "react";
import { Phone, MapPin, Check } from "lucide-react";
import { BRANCHES, SHOP_META } from "@/lib/shopData";
import { CrownedMCLogo, InterlockingMC, SparkleCluster } from "./BrandMark";

function InstagramGlyph({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer({
  onOpenVisitGuide,
}: {
  onOpenVisitGuide: () => void;
}) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-tactile-dark text-[#F3F2EE] min-h-[660px] flex flex-col justify-between overflow-hidden px-5 sm:px-10 pt-16 pb-10 border-t border-white/10">
      {/* Top Sparkle & Subtle Blind-Debossed Wordmark Watermark */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center overflow-hidden">
        <span className="font-editorial font-light tracking-[-0.03em] text-[16vw] leading-none text-white/[0.03] whitespace-nowrap block">
          MEN&apos;S CLUB
        </span>
      </div>

      {/* Top Row: VIP Demo Drop Signup + Store Badges */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <SparkleCluster className="w-4 h-4 text-[#F3F2EE]" />
            <span className="font-ui-label text-[10px] tracking-[0.2em] text-white/75">
              GET UPDATES, NEW STOCK DROPS &amp; FESTIVE OFFERS (DEMO)
            </span>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2.5 max-w-md pt-1"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setJoined(false);
              }}
              placeholder="EMAIL ADDRESS (DEMO ONLY)"
              className="flex-1 rounded-[10px] bg-white/[0.04] border border-white/20 px-4 py-3 text-xs tracking-wider text-white placeholder:text-white/40 focus:outline-none focus:border-white/60"
            />
            <button
              type="submit"
              className="rounded-[10px] bg-[#F3F2EE] text-[#141414] px-6 py-3 font-ui-label text-[11px] font-semibold hover:bg-white transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center gap-1.5"
            >
              {joined ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C82333]" />
                  <span>DEMO JOINED</span>
                </>
              ) : (
                <span>JOIN</span>
              )}
            </button>
          </form>

          <p className="text-[11px] text-white/50 max-w-md leading-relaxed">
            {SHOP_META.demoNotice}
          </p>
        </div>

        {/* Right: Authentic Store Badges & Trust Pills */}
        <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-start gap-2.5">
          {[
            `${SHOP_META.rating} RATED`,
            "SHIRTS · PANTS · TEES",
            "SETHU COMPLEX",
            "KALANIVASAL BRANCH 2",
            "SILVER COIN DROPS",
          ].map((badge) => (
            <span
              key={badge}
              className="rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 font-ui-label text-[9.5px] text-white/75"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Center Emblem */}
      <div className="relative z-10 flex justify-center py-6">
        <div className="flex flex-col items-center gap-2 text-white/80">
          <CrownedMCLogo className="w-11 h-11" />
          <span
            className="text-xs tracking-[0.28em] text-white/60"
            style={{ fontFamily: "var(--font-tamil)" }}
          >
            {SHOP_META.tamilName}
          </span>
        </div>
      </div>

      {/* Bottom Row: 4 Navigation Columns + Socials */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto pt-12 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-2 space-y-2.5">
          <span className="font-ui-label text-[10px] text-white/45 block">
            WARDROBE
          </span>
          <a
            href="#configurator"
            className="block font-ui-label text-[10.5px] text-white/80 hover:text-white"
          >
            FIT STUDIO
          </a>
          <a
            href="#signature-edits"
            className="block font-ui-label text-[10.5px] text-white/80 hover:text-white"
          >
            SHIRTS &amp; LINENS
          </a>
          <a
            href="#signature-edits"
            className="block font-ui-label text-[10.5px] text-white/80 hover:text-white"
          >
            DENIM &amp; TEES
          </a>
        </div>

        <div className="lg:col-span-3 space-y-2.5">
          <span className="font-ui-label text-[10px] text-white/45 block">
            KARAIKUDI BRANCHES
          </span>
          <p className="text-xs text-white/75 leading-relaxed">
            <MapPin className="w-3 h-3 inline mr-1 text-[#C82333]" />
            {BRANCHES[0].address}
          </p>
          <p className="text-xs text-white/75 leading-relaxed">
            <MapPin className="w-3 h-3 inline mr-1 text-[#C82333]" />
            {BRANCHES[1].address}
          </p>
        </div>

        <div className="lg:col-span-3 space-y-2.5">
          <span className="font-ui-label text-[10px] text-white/45 block">
            CONNECT
          </span>
          <a
            href={SHOP_META.phoneHref}
            className="flex items-center gap-2 font-ui-label text-[10.5px] text-white/85 hover:text-white"
          >
            <Phone className="w-3.5 h-3.5 text-[#C82333]" />
            +91 {SHOP_META.phoneDisplay}
          </a>
          <a
            href={SHOP_META.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-ui-label text-[10.5px] text-white/85 hover:text-white"
          >
            <InstagramGlyph className="w-3.5 h-3.5" />
            {SHOP_META.instagram}
          </a>
          <button
            type="button"
            onClick={onOpenVisitGuide}
            className="font-ui-label text-[10px] text-[#C59B4E] border-b border-[#C59B4E]/50 pb-0.5 cursor-pointer hover:text-white"
          >
            OPEN BRANCH &amp; DEMO GUIDE
          </button>
        </div>

        <div className="col-span-2 sm:col-span-4 lg:col-span-4 flex flex-col lg:items-end justify-end gap-3">
          <div className="flex items-center gap-3 text-white/70">
            <InterlockingMC className="w-7 h-7" />
            <span className="font-ui-label text-[10px]">
              FOUNDER · {SHOP_META.founder}
            </span>
          </div>
          <p className="font-ui-label text-[10px] text-white/45 lg:text-right">
            © 2026 MEN&apos;S CLUB FASHIONS KARAIKUDI · CONCEPT DEMO SITE
          </p>
        </div>
      </div>
    </footer>
  );
}
