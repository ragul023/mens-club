"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { DAY_CHAPTERS } from "@/lib/shopData";
import { SparkleCluster } from "./BrandMark";

export function DayInKaraikudi() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DAY_CHAPTERS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = DAY_CHAPTERS[activeIndex];

  const handleNext = () => {
    setPaused(true);
    setActiveIndex((prev) => (prev + 1) % DAY_CHAPTERS.length);
  };

  return (
    <section
      id="day-in-karaikudi"
      className="bg-[#0D0D0D] text-[#F3F2EE] py-12 sm:py-16 px-3 sm:px-6"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between px-2 pb-5">
          <span className="font-ui-label text-[10px] text-[#F3F2EE]/65">
            A DAY WITH MEN&apos;S CLUB · KARAIKUDI
          </span>
          <span className="font-ui-label text-[10px] text-[#F3F2EE]/65">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(DAY_CHAPTERS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Full-Bleed Dark-Framed Interactive Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative h-[78vh] min-h-[560px] max-h-[820px] w-full rounded-2xl overflow-hidden bg-[#141414] border border-white/10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.045 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.subtitle}
                fill
                sizes="(max-width: 1440px) 100vw, 1400px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/85" />
            </motion.div>
          </AnimatePresence>

          {/* Top-Center Timestamp, Quote & Sparkle */}
          <div className="relative z-10 pt-10 sm:pt-14 px-6 text-center max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
              >
                <span className="font-ui-label text-[11px] tracking-[0.22em] text-[#F3F2EE]/80">
                  {current.time} · {current.garmentTag}
                </span>
                <h3 className="font-editorial italic text-3xl sm:text-5xl mt-3 leading-[1.12] text-[#F3F2EE]">
                  {current.quote}
                </h3>
                <div className="flex justify-center my-4 text-[#F3F2EE]/90">
                  <SparkleCluster className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm text-[#F3F2EE]/80 tracking-wide">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right-Side Translucent Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-[10px] bg-[#F3F2EE]/20 hover:bg-[#F3F2EE]/35 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
            aria-label="Next time chapter"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom-Center Horizontal Thumbnail Scrubber */}
          <div className="absolute bottom-6 left-0 right-0 z-20 px-4">
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar py-1">
              {DAY_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveIndex(idx);
                    }}
                    className={`group relative w-16 sm:w-24 aspect-16/10 rounded-lg overflow-hidden shrink-0 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "ring-2 ring-white scale-105 opacity-100"
                        : "opacity-55 hover:opacity-90 border border-white/20"
                    }`}
                    aria-label={`Select ${chap.time}`}
                  >
                    <Image
                      src={chap.image}
                      alt={chap.time}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-end justify-center pb-1">
                      <span className="font-ui-label text-[8px] text-white/95">
                        {chap.thumbLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
