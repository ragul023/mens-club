"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LOVE_PILLARS } from "@/lib/shopData";

export function LifestyleAndLove({
  onOpenVisitGuide,
}: {
  onOpenVisitGuide: () => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = LOVE_PILLARS[activeIdx];

  return (
    <>
      {/* Full-Bleed Editorial Lifestyle Break (Vonder "Phones connected us" pattern) */}
      <section className="relative h-[78vh] min-h-[520px] max-h-[820px] w-full overflow-hidden bg-[#26231F] text-[#F3F2EE]">
        <Image
          src="/images/karaikudi-lifestyle.jpg"
          alt="Karaikudi Chettinad Heritage Architecture & Menswear"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/42" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        >
          <span className="font-ui-label text-[10px] tracking-[0.24em] text-[#F3F2EE]/80 mb-3">
            CHETTINAD ROOTS · MODERN SILHOUETTES
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl tracking-tight max-w-3xl leading-[1.05]">
            Trends move fast.{" "}
            <span className="italic block sm:inline">Good tailoring stays.</span>
          </h2>
        </motion.div>
      </section>

      {/* "What You Will Love" Sticky Split Feature Showcase */}
      <section className="bg-white text-[#141414] py-24 sm:py-32 px-5 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: 4 Interactive Serif Items */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-ui-label text-[10px] text-[#8A8A86] block">
              WHAT YOU WILL LOVE
            </span>

            <div className="divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
              {LOVE_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div key={pillar.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="w-full text-left cursor-pointer group"
                    >
                      <span
                        className={`font-editorial text-3xl sm:text-4xl transition-colors duration-300 block ${
                          isActive
                            ? "text-[#141414]"
                            : "text-[#A0A09B] group-hover:text-[#141414]/70"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm text-[#555552] leading-relaxed mt-3">
                            {pillar.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between">
                            <span className="font-ui-label text-[10px] text-[#C82333] font-semibold">
                              {pillar.highlight}
                            </span>
                            <button
                              type="button"
                              onClick={onOpenVisitGuide}
                              className="inline-flex items-center gap-1 font-ui-label text-[10px] font-semibold text-[#141414] border-b border-[#141414] pb-0.5 cursor-pointer"
                            >
                              <span>DETAILS</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Middle Thumbnail Rail (Desktop) */}
          <div className="hidden lg:flex lg:col-span-1 flex-col gap-3 pt-8">
            {LOVE_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative w-14 h-14 rounded-lg overflow-hidden transition-all cursor-pointer ${
                  idx === activeIdx
                    ? "ring-2 ring-[#141414] opacity-100 scale-105"
                    : "opacity-40 hover:opacity-80"
                }`}
                aria-label={pillar.title}
              >
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Right Large Visual Studio Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative aspect-4/5 max-h-[640px] w-full rounded-2xl overflow-hidden bg-[#EFEDE8] border border-[#E5E5E3]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-6 left-6 right-6 text-[#F3F2EE]">
                <span className="font-ui-label text-[10px] tracking-[0.2em] opacity-80 block">
                  {current.eyebrow}
                </span>
                <p className="font-editorial italic text-3xl mt-1">
                  {current.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
