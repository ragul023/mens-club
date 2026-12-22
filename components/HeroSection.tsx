"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SHOP_META } from "@/lib/shopData";
import { CrownedMCLogo } from "./BrandMark";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.8], [0.95, 0.15]);

  const scrollToDrop = () => {
    const el = document.getElementById("configurator");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[100svh] min-h-[700px] max-h-[1080px] w-full overflow-hidden bg-[#5A5549] text-[#F3F2EE] select-none"
    >
      {/* Background Studio Portrait with subtle scroll parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-[112%] -top-[4%]"
      >
        <Image
          src="/images/hero-portrait.jpg"
          alt="Men's Club Fashions Karaikudi Editorial Portrait"
          fill
          preload={true}
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Warm editorial gradient scrims for legible Vonder-style layering */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/70" />
        <div className="absolute inset-0 bg-[#4A463C]/15 mix-blend-multiply" />
      </motion.div>

      {/* Layered Giant Wordmark Behind Headspace */}
      <motion.div
        style={{ y: wordmarkY, opacity: wordmarkOpacity }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 0.94, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pt-20 sm:pt-24 px-4 sm:px-8 max-w-[1440px] mx-auto text-center pointer-events-none"
      >
        <p
          className="text-[11px] sm:text-xs tracking-[0.35em] text-[#F3F2EE]/80 mb-1"
          style={{ fontFamily: "var(--font-tamil)" }}
        >
          {SHOP_META.tamilName} · KARAIKUDI
        </p>
        <h1 className="font-editorial font-light tracking-[-0.03em] leading-[0.86] text-[15vw] sm:text-[13.5vw] lg:text-[12.2vw] text-[#F3F2EE]/95 whitespace-nowrap">
          MEN&apos;S CLUB
        </h1>
      </motion.div>

      {/* Left & Right Editorial Flanks */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-10 mt-6 sm:mt-10 flex items-center justify-between pointer-events-none"
      >
        {/* Left Laurel Badge */}
        <div className="flex items-center gap-2.5 text-[#F3F2EE]/90">
          <CrownedMCLogo className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-md" />
          <div className="text-left leading-tight">
            <span className="font-ui-label text-[9px] sm:text-[10px] block tracking-[0.2em]">
              {SHOP_META.rating} RATED
            </span>
            <span className="font-editorial italic text-sm sm:text-base text-[#F3F2EE]/85">
              Sethu &amp; RCC Complex
            </span>
          </div>
        </div>

        {/* Right Italic Subtitle */}
        <div className="text-right">
          <span className="font-editorial italic text-lg sm:text-2xl text-[#F3F2EE]/95">
            Modern Menswear
          </span>
          <span className="block font-ui-label text-[9px] tracking-[0.2em] text-[#F3F2EE]/70">
            {SHOP_META.instagram}
          </span>
        </div>
      </motion.div>

      {/* Bottom Center Editorial Hero Copy & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-7 sm:bottom-11 left-0 right-0 z-20 px-5 text-center flex flex-col items-center"
      >
        <h2 className="font-editorial italic font-light text-4xl sm:text-6xl tracking-tight text-[#F3F2EE] drop-shadow-sm">
          Tailored for Karaikudi
        </h2>
        <p className="font-editorial text-base sm:text-xl text-[#F3F2EE]/90 max-w-md mt-2 leading-snug">
          Crisp linens, structured denims, and everyday tees—curated across two Karaikudi showrooms.
        </p>

        <div className="mt-6 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={scrollToDrop}
            className="px-7 py-3.5 rounded-[10px] bg-[#F3F2EE] text-[#141414] font-ui-label text-[11px] font-semibold shadow-lg hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            EXPLORE THE DROP
          </button>
          <span className="font-ui-label text-[9px] tracking-[0.22em] text-[#F3F2EE]/75">
            CONCEPT SHOWCASE DEMO · SRIRAM NAGAR &amp; KALANIVASAL
          </span>
        </div>
      </motion.div>
    </section>
  );
}
