"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { SIGNATURE_PRODUCTS, ProductItem } from "@/lib/shopData";
import { SavedLookItem } from "./Navbar";

const FILTERS = ["ALL", "SHIRTS", "PANTS", "T-SHIRTS"] as const;

export function SignatureGrid({
  onSaveLook,
}: {
  onSaveLook: (item: SavedLookItem) => void;
}) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("ALL");
  const [savedId, setSavedId] = useState<string | null>(null);

  const visibleProducts =
    activeFilter === "ALL"
      ? SIGNATURE_PRODUCTS
      : SIGNATURE_PRODUCTS.filter((p) => p.category === activeFilter);

  const handleQuickSave = (product: ProductItem) => {
    onSaveLook({
      id: product.id,
      name: product.name,
      subtitle: `${product.fabric} · ${product.fitBadge}`,
      price: product.price,
      image: product.image,
      branch: product.branchAvailability,
    });
    setSavedId(product.id);
    setTimeout(() => setSavedId(null), 1500);
  };

  return (
    <section
      id="signature-edits"
      className="bg-white text-[#141414] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#E5E5E3]/60"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Header + Underlined Text Filters (Vonder "Timeless Design" pattern) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="font-ui-label text-[10px] text-[#8A8A86] block mb-2">
              KARAIKUDI CAPSULE · DEMO CATALOGUE
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl tracking-tight">
              Signature Edits
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {FILTERS.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`font-ui-label text-[11px] pb-1 transition-all cursor-pointer ${
                    active
                      ? "text-[#141414] font-semibold border-b border-[#141414]"
                      : "text-[#8A8A86] hover:text-[#141414]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Square Studio Grid on Warm Stone #EFEDE8 */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => {
              const isJustSaved = savedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="group"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#EFEDE8] border border-[#E5E5E3]/80">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Quick-save action button */}
                    <button
                      type="button"
                      onClick={() => handleQuickSave(product)}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-[10px] bg-[#F3F2EE]/95 text-[#141414] px-3.5 py-2 font-ui-label text-[10px] font-semibold shadow-md backdrop-blur-sm translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white cursor-pointer"
                    >
                      {isJustSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C82333]" />
                          <span>SAVED</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>SAVE LOOK</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Metadata Row */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-ui-label text-xs font-semibold tracking-[0.12em]">
                        {product.name}
                      </h3>
                      <span className="rounded-full bg-[#F3F2EE] px-2.5 py-0.5 font-ui-label text-[9px] text-[#666662]">
                        {product.fitBadge}
                      </span>
                    </div>
                    <span className="font-ui-label text-[11px] font-medium text-[#141414]">
                      FROM ₹{product.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-ui-label text-[10px] text-[#8A8A86]">
                      {product.colorsCount} COLORS · {product.fabric}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {product.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
