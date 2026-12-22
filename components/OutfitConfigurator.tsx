"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { BRANCHES, CONFIGURATOR_ITEMS } from "@/lib/shopData";
import { SavedLookItem } from "./Navbar";

interface OutfitConfiguratorProps {
  onSaveLook: (item: SavedLookItem) => void;
}

const FITS = ["Tailored", "Relaxed", "Slim Taper"] as const;
const SIZES = ["S (38)", "M (40)", "L (42)", "XL (44)"] as const;
const DROPS = ["Everyday Rack", "Silver Coin ₹1K+", "Festive Edit"] as const;

export function OutfitConfigurator({ onSaveLook }: OutfitConfiguratorProps) {
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [selectedFit, setSelectedFit] = useState<string>(FITS[0]);
  const [selectedSize, setSelectedSize] = useState<string>(SIZES[1]);
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);
  const [selectedDrop, setSelectedDrop] = useState<string>(DROPS[0]);
  const [justSaved, setJustSaved] = useState(false);

  const currentItem = CONFIGURATOR_ITEMS[selectedCatIdx];
  const currentSwatch =
    currentItem.swatches[selectedSwatchIdx] ?? currentItem.swatches[0];
  const currentBranch = BRANCHES[selectedBranchIdx];

  const handleCategoryChange = (idx: number) => {
    setSelectedCatIdx(idx);
    setSelectedSwatchIdx(0);
  };

  const handleSave = () => {
    onSaveLook({
      id: `${currentItem.id}-${currentSwatch.name}-${selectedFit}-${selectedSize}-${currentBranch.id}`,
      name: `${currentItem.name.toUpperCase()}`,
      subtitle: `${currentSwatch.name} · ${selectedFit} · ${selectedSize}`,
      price: currentItem.price,
      image: currentItem.image,
      branch: currentBranch.badge,
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  return (
    <section
      id="configurator"
      className="bg-white text-[#141414] py-24 sm:py-32 px-5 sm:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Heading Block (Vonder Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-editorial text-4xl sm:text-6xl tracking-tight leading-[1.06]">
            Style leads. <span className="italic">Fit completes it.</span>
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#5E5E5A] mt-3">
            Configure your everyday Men&apos;s Club rotation—from breathable Sethu linens to structured Kalanivasal denim.
          </p>
          <p className="font-ui-label text-[10px] text-[#8A8A86] mt-4 tracking-[0.2em]">
            SHIRTS • PANTS • T-SHIRTS • KARAIKUDI FIT STUDIO
          </p>
        </motion.div>

        {/* Centered Studio Render Preview */}
        <div className="relative mt-12 sm:mt-16 max-w-3xl mx-auto">
          <div className="relative aspect-16/10 sm:aspect-16/9 rounded-3xl overflow-hidden bg-[#EFEDE8] border border-[#E5E5E3] shadow-xs">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentItem.id}-${currentSwatch.name}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={currentItem.image}
                  alt={currentItem.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                {/* Subtle tint accent corresponding to chosen swatch */}
                <div
                  className="absolute inset-0 transition-colors duration-500 mix-blend-soft-light opacity-30"
                  style={{ backgroundColor: currentSwatch.hex }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Floating Live Configurator Spec Pill */}
            <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 text-[#F3F2EE]">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="drop-shadow-sm">
                  <span className="font-ui-label text-[9px] bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full inline-block mb-2 border border-white/15">
                    {currentItem.fabricSpec} · {selectedFit.toUpperCase()}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-4xl leading-none text-white">
                    {currentItem.name}{" "}
                    <span className="italic text-[#F3F2EE]/90">
                      in {currentSwatch.name}
                    </span>
                  </h3>
                </div>
                <div className="text-right bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15">
                  <span className="font-ui-label text-[9px] text-white/75 block">
                    DEMO ESTIMATE
                  </span>
                  <span className="font-editorial text-2xl text-white">
                    ₹{currentItem.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Uniform Control Cards (Vonder 6-Tile Horizontal Row) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* 1. Garment Category */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <span className="font-ui-label text-[9px] text-[#8A8A86]">
              01 · GARMENT
            </span>
            <div className="mt-3 flex flex-col gap-1.5">
              {CONFIGURATOR_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCategoryChange(idx)}
                  className={`text-left text-xs px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    idx === selectedCatIdx
                      ? "bg-[#141414] text-[#F3F2EE] font-medium"
                      : "text-[#555552] hover:bg-black/5"
                  }`}
                >
                  {item.category}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Color Swatches */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <div>
              <span className="font-ui-label text-[9px] text-[#8A8A86]">
                02 · TONE
              </span>
              <p className="text-xs font-medium mt-1.5">{currentSwatch.name}</p>
            </div>
            <div className="mt-4">
              <div className="flex items-center gap-2">
                {currentItem.swatches.map((sw, idx) => (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => setSelectedSwatchIdx(idx)}
                    className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                      idx === selectedSwatchIdx
                        ? "ring-2 ring-[#141414] ring-offset-2 ring-offset-[#F3F3F1] scale-110"
                        : "border border-black/15 hover:scale-105"
                    }`}
                    style={{ backgroundColor: sw.hex }}
                    aria-label={sw.name}
                    title={sw.name}
                  />
                ))}
              </div>
              <p className="text-[10px] text-[#8A8A86] mt-2 truncate">
                {currentSwatch.note}
              </p>
            </div>
          </div>

          {/* 3. Silhouette Fit */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <span className="font-ui-label text-[9px] text-[#8A8A86]">
              03 · SILHOUETTE
            </span>
            <div className="mt-3 flex flex-col gap-1.5">
              {FITS.map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => setSelectedFit(fit)}
                  className={`text-left text-xs px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    fit === selectedFit
                      ? "bg-[#141414] text-[#F3F2EE] font-medium"
                      : "text-[#555552] hover:bg-black/5"
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Size Grid */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <span className="font-ui-label text-[9px] text-[#8A8A86]">
              04 · SIZE
            </span>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`text-[11px] py-2 rounded-lg text-center transition-all cursor-pointer ${
                    sz === selectedSize
                      ? "bg-[#141414] text-[#F3F2EE] font-medium"
                      : "bg-white/70 text-[#555552] hover:bg-white"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Karaikudi Branch */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <span className="font-ui-label text-[9px] text-[#8A8A86]">
              05 · BRANCH PICKUP
            </span>
            <div className="mt-3 flex flex-col gap-1.5">
              {BRANCHES.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBranchIdx(idx)}
                  className={`text-left text-xs px-2.5 py-2 rounded-lg transition-all cursor-pointer ${
                    idx === selectedBranchIdx
                      ? "bg-[#141414] text-[#F3F2EE] font-medium"
                      : "text-[#555552] hover:bg-black/5"
                  }`}
                >
                  <span className="block">{b.badge}</span>
                  <span className="text-[9px] opacity-70 block truncate">
                    {idx === 0 ? "Sethu Complex" : "RCC Complex"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 6. Seasonal / Promo Tag */}
          <div className="rounded-xl bg-[#F3F3F1] p-4 flex flex-col justify-between border border-transparent hover:border-[#141414]/15 transition-colors">
            <span className="font-ui-label text-[9px] text-[#8A8A86]">
              06 · EDITION
            </span>
            <div className="mt-3 flex flex-col gap-1.5">
              {DROPS.map((drop) => (
                <button
                  key={drop}
                  type="button"
                  onClick={() => setSelectedDrop(drop)}
                  className={`text-left text-xs px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    drop === selectedDrop
                      ? "bg-[#C82333] text-white font-medium"
                      : "text-[#555552] hover:bg-black/5"
                  }`}
                >
                  {drop}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Underlined Action CTA (Vonder ADD TO CART style, tailored to Demo Lookbook) */}
        <div className="mt-9 text-center">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 font-ui-label text-xs font-semibold text-[#141414] border-b border-[#141414] pb-1 hover:opacity-70 transition-opacity cursor-pointer"
          >
            {justSaved ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#C82333]" />
                <span>SAVED TO LOOKBOOK</span>
              </>
            ) : (
              <span>SAVE LOOK TO DEMO BAG</span>
            )}
          </button>
          <p className="text-[11px] text-[#8A8A86] mt-2">
            Demo lookbook only · Selected pickup: {currentBranch.address}
          </p>
        </div>
      </div>
    </section>
  );
}
