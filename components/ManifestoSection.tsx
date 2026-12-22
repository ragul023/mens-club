"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  MotionValue,
} from "framer-motion";
import { Play, X, Sparkles } from "lucide-react";
import { CrownedMCLogo, SparkleCluster } from "./BrandMark";

const WORDS = [
  "Men's",
  "Club",
  "Fashions",
  "brings",
  "effortless",
  "tailoring",
  "to",
  "every",
  "street",
  "in",
  "Karaikudi.",
  "Breathable",
  "linens,",
  "structured",
  "denims,",
  "and",
  "everyday",
  "tees—curated",
  "without",
  "compromise.",
];

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = start + 0.14;
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  const isHighlighted =
    word.includes("linens") ||
    word.includes("denims") ||
    word.includes("Karaikudi.");

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] transition-colors ${
        isHighlighted
          ? "underline decoration-[#141414]/35 underline-offset-[6px]"
          : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

const REEL_SLIDES = [
  {
    src: "/images/storefront-kkd.jpg",
    caption: "Sethu Complex Flagship · Sriram Nagar, Karaikudi",
    tag: "01 · THE STOREFRONT",
  },
  {
    src: "/images/shirts-rack.jpg",
    caption: "Fresh weekly pastel & earth-tone collars on oak hangers",
    tag: "02 · DAILY RACKS",
  },
  {
    src: "/images/denim-flatlay.jpg",
    caption: "Raw indigo, ice-blue denim & crisp cream chinos",
    tag: "03 · DENIM EDIT",
  },
  {
    src: "/images/karaikudi-lifestyle.jpg",
    caption: "Tailored for Chettinad streets & golden-hour warmth",
    tag: "04 · KARAIKUDI STORIES",
  },
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filmOpen, setFilmOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!filmOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilmOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filmOpen]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.45"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#141414] py-28 sm:py-36 px-5 sm:px-10 border-b border-[#E5E5E3]/70"
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="flex items-center justify-center gap-2 mb-8">
          <SparkleCluster className="w-4 h-4 text-[#C82333]" />
          <span className="font-ui-label text-[10px] text-[#8A8A86]">
            THE KARAIKUDI EDIT · EST. SETHU COMPLEX
          </span>
        </div>

        {/* Scroll-linked word-by-word reveal paragraph */}
        <p className="font-editorial text-3xl sm:text-5xl lg:text-[54px] leading-[1.2] tracking-[-0.015em] text-center text-[#141414]">
          {WORDS.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <RevealWord
                word={word}
                index={idx}
                total={WORDS.length}
                progress={scrollYProgress}
              />
              {idx === 2 && (
                <span className="inline-flex align-middle mx-1.5 -translate-y-1">
                  <CrownedMCLogo className="w-7 h-7 sm:w-9 sm:h-9" stroke="#141414" />
                </span>
              )}
              {idx === 5 && (
                <button
                  type="button"
                  onClick={() => setFilmOpen(true)}
                  className="inline-flex items-center justify-center w-9 h-7 sm:w-11 sm:h-8 rounded-full bg-[#141414] text-[#F3F2EE] align-middle mx-1.5 -translate-y-1 hover:bg-[#C82333] transition-colors cursor-pointer"
                  aria-label="Play Men's Club Lookbook Reel"
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </button>
              )}
            </React.Fragment>
          ))}
        </p>

        {/* Bottom-left Compact 16:9 Lookbook Film Trigger (Vonder style) */}
        <div className="mt-16 sm:mt-24 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <button
            type="button"
            onClick={() => setFilmOpen(true)}
            className="group flex items-center gap-4 text-left cursor-pointer"
          >
            <div className="relative w-40 sm:w-48 aspect-video rounded-xl overflow-hidden bg-[#141414] shadow-md">
              <Image
                src="/images/karaikudi-lifestyle.jpg"
                alt="Watch Men's Club Lookbook Reel"
                fill
                sizes="192px"
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-[#F3F2EE]/90 text-[#141414] flex items-center justify-center backdrop-blur-xs group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
              </div>
            </div>
            <div>
              <span className="font-ui-label text-[10px] text-[#8A8A86] block">
                DIGITAL CAMPAIGN REEL
              </span>
              <span className="font-ui-label text-xs font-semibold text-[#141414] border-b border-[#141414] pb-0.5 mt-1 inline-block">
                WATCH LOOKBOOK (01:24)
              </span>
            </div>
          </button>

          <p className="text-xs text-[#8A8A86] max-w-xs leading-relaxed">
            Curated by{" "}
            <span className="text-[#141414] font-medium">@thamizhan_dheena_kittu</span>{" "}
            — bringing big-city menswear silhouettes directly to Sriram Nagar &amp; Kalanivasal.
          </p>
        </div>
      </div>

      {/* Lookbook Reel Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFilmOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#0D0D0D] text-[#F3F2EE] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#C82333]" />
                  <span className="font-ui-label text-[11px]">
                    MEN&apos;S CLUB KARAIKUDI · LOOKBOOK PREVIEW
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFilmOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Close lookbook preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-16/9 w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={REEL_SLIDES[slideIdx].src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={REEL_SLIDES[slideIdx].src}
                      alt={REEL_SLIDES[slideIdx].caption}
                      fill
                      sizes="896px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="font-ui-label text-[10px] text-[#C59B4E] block">
                      {REEL_SLIDES[slideIdx].tag}
                    </span>
                    <p className="font-editorial italic text-2xl sm:text-3xl mt-1">
                      {REEL_SLIDES[slideIdx].caption}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {REEL_SLIDES.map((s, i) => (
                      <button
                        key={s.tag}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === slideIdx ? "w-8 bg-white" : "w-3 bg-white/35"
                        }`}
                        aria-label={`Reel slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
