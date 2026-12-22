"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { PRESENCE_CARDS, SHOP_META } from "@/lib/shopData";

export function PresenceStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = dir === "left" ? -380 : 380;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="styled-presence"
      className="bg-white text-[#141414] py-20 sm:py-28 overflow-hidden border-t border-[#E5E5E3]/60"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-editorial text-4xl sm:text-6xl tracking-tight leading-[1.06]">
              Styled for the street.{" "}
              <span className="italic block sm:inline">Built for Karaikudi.</span>
            </h2>
            <p className="font-editorial text-lg sm:text-xl text-[#5E5E5A] max-w-xl mt-3">
              Highlights inspired by our {SHOP_META.instagram} drops—festive silver coins, reel coupons, and everyday staples.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => nudge("left")}
              className="w-10 h-10 rounded-[10px] bg-[#F3F2EE] hover:bg-[#E5E5E3] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll cards left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge("right")}
              className="w-10 h-10 rounded-[10px] bg-[#F3F2EE] hover:bg-[#E5E5E3] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll cards right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Overflowing Feature Card Strip */}
      <div
        ref={scrollRef}
        className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-10 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] pb-4"
      >
        {PRESENCE_CARDS.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="w-[300px] sm:w-[370px] shrink-0 group"
          >
            <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-[#EFEDE8] border border-[#E5E5E3]">
              <Image
                src={card.image}
                alt={card.label}
                fill
                sizes="370px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

              {/* Glassmorphic IG / Shop UI Pill Overlay (Vonder feature-card signature) */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-[#F3F2EE] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-ui-label text-[9px] text-white/75 block truncate">
                    {card.pillTitle}
                  </span>
                  <span className="text-xs font-medium truncate block mt-0.5">
                    {card.pillMeta}
                  </span>
                </div>
                <Sparkles
                  className={`w-4 h-4 shrink-0 ${
                    card.accent === "gold"
                      ? "text-[#C59B4E]"
                      : card.accent === "crimson"
                      ? "text-[#C82333]"
                      : "text-white/80"
                  }`}
                />
              </div>
            </div>

            <h3 className="font-ui-label text-xs font-semibold mt-4 text-[#141414]">
              {card.label}
            </h3>
            <p className="font-editorial text-base sm:text-lg text-[#5E5E5A] mt-1.5 leading-snug">
              {card.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
