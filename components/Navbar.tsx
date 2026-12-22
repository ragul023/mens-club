"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { BRANCHES, SHOP_META } from "@/lib/shopData";
import { CrownedMCLogo } from "./BrandMark";

export interface SavedLookItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  branch?: string;
}

interface NavbarProps {
  savedItems: SavedLookItem[];
  onRemoveSaved: (id: string) => void;
  onOpenVisitGuide: () => void;
}

function FourDotIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="3.5" cy="3.5" r="1.5" />
      <circle cx="10.5" cy="3.5" r="1.5" />
      <circle cx="3.5" cy="10.5" r="1.5" />
      <circle cx="10.5" cy="10.5" r="1.5" />
    </svg>
  );
}

export function Navbar({
  savedItems,
  onRemoveSaved,
  onOpenVisitGuide,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !savedOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSavedOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, savedOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Left cluster: Menu pill + Catalogue link */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <motion.button
              type="button"
              onClick={() => setMenuOpen(true)}
              layout
              className={`group inline-flex items-center gap-2.5 rounded-[10px] transition-colors duration-300 cursor-pointer ${
                scrolled
                  ? "bg-[#111111]/95 text-[#F3F2EE] px-3 py-2.5 shadow-lg backdrop-blur-md border border-white/10"
                  : "bg-[#F3F2EE] text-[#141414] px-4 py-2.5 shadow-sm"
              }`}
              aria-label="Open navigation menu"
            >
              <FourDotIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-90" />
              <AnimatePresence initial={false}>
                {!scrolled && (
                  <motion.span
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden font-ui-label text-[11px] font-semibold whitespace-nowrap"
                  >
                    MENU
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => scrollToSection("signature-edits")}
              className={`hidden sm:inline-flex items-center rounded-[10px] px-3.5 py-2 font-ui-label text-[11px] font-medium transition-all duration-300 cursor-pointer ${
                scrolled
                  ? "bg-white/90 text-[#141414] backdrop-blur-md shadow-sm border border-[#141414]/10 hover:bg-white"
                  : "text-[#F3F2EE] hover:text-white"
              }`}
            >
              COLLECTION
            </button>
          </div>

          {/* Center subtle concept demo pill when scrolled */}
          <AnimatePresence>
            {scrolled && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="hidden md:flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[#141414]/10 px-3.5 py-1.5 shadow-sm pointer-events-auto"
              >
                <CrownedMCLogo className="w-4 h-4" stroke="#141414" />
                <span className="font-ui-label text-[10px] font-semibold text-[#141414]">
                  MEN&apos;S CLUB · KARAIKUDI
                </span>
                <span className="text-[10px] text-[#8A8A86]">|</span>
                <span className="font-ui-label text-[9px] text-[#C82333] font-semibold">
                  CONCEPT DEMO
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right cluster: Branches + Saved lookbook */}
          <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={onOpenVisitGuide}
              className={`hidden sm:inline-flex items-center rounded-[10px] px-3.5 py-2 font-ui-label text-[11px] font-medium transition-all duration-300 cursor-pointer ${
                scrolled
                  ? "bg-white/90 text-[#141414] backdrop-blur-md shadow-sm border border-[#141414]/10 hover:bg-white"
                  : "text-[#F3F2EE] hover:text-white"
              }`}
            >
              2 BRANCHES
            </button>

            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              className={`inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2 font-ui-label text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                scrolled
                  ? "bg-[#111111]/95 text-[#F3F2EE] backdrop-blur-md shadow-md border border-white/10 hover:bg-black"
                  : "bg-black/35 text-[#F3F2EE] backdrop-blur-md border border-white/20 hover:bg-black/55"
              }`}
            >
              <span>LOOKBOOK ({savedItems.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Vonder-style Full-Width Warm Stone Top Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#F3F2EE] text-[#141414] border-b border-[#E5E5E3] shadow-2xl"
            >
              <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 sm:py-7">
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E3]">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2.5 rounded-[10px] bg-[#141414] text-[#F3F2EE] px-4 py-2.5 font-ui-label text-[11px] font-semibold cursor-pointer hover:bg-black transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>CLOSE</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <CrownedMCLogo className="w-8 h-8" stroke="#141414" />
                    <div className="text-center">
                      <span className="font-editorial text-2xl sm:text-3xl tracking-tight font-medium">
                        MEN&apos;S CLUB
                      </span>
                      <span className="block font-ui-label text-[9px] text-[#8A8A86]">
                        {SHOP_META.tamilName} · KARAIKUDI DEMO
                      </span>
                    </div>
                  </div>

                  <a
                    href={SHOP_META.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 font-ui-label text-[11px] text-[#141414] border-b border-[#141414] pb-0.5 hover:opacity-70"
                  >
                    <span>{SHOP_META.instagram}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Drawer Body */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-7 pb-3">
                  {/* 2 Visual Collection Cards */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection("configurator")}
                      className="group relative aspect-4/3 rounded-xl overflow-hidden bg-[#EFEDE8] text-left cursor-pointer border border-[#E5E5E3]"
                    >
                      <Image
                        src="/images/shirts-rack.jpg"
                        alt="Tailored Shirts and Linens"
                        fill
                        sizes="(max-width: 768px) 100vw, 35vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-[#F3F2EE]">
                        <span className="font-ui-label text-[10px] opacity-80 block">
                          01 · STUDIO RACK
                        </span>
                        <span className="font-editorial text-2xl italic">
                          Shirts &amp; Pastels
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection("signature-edits")}
                      className="group relative aspect-4/3 rounded-xl overflow-hidden bg-[#EFEDE8] text-left cursor-pointer border border-[#E5E5E3]"
                    >
                      <Image
                        src="/images/denim-flatlay.jpg"
                        alt="Denims, Chinos and Tees"
                        fill
                        sizes="(max-width: 768px) 100vw, 35vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-[#F3F2EE]">
                        <span className="font-ui-label text-[10px] opacity-80 block">
                          02 · EVERYDAY STAPLE
                        </span>
                        <span className="font-editorial text-2xl italic">
                          Denims &amp; Chinos
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Right Navigation Column */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <nav className="flex flex-col gap-3">
                      {[
                        { label: "HOME", id: "hero", active: true },
                        { label: "A DAY IN KARAIKUDI", id: "day-in-karaikudi" },
                        { label: "FIT CONFIGURATOR", id: "configurator" },
                        { label: "SIGNATURE EDITS", id: "signature-edits" },
                        { label: "KARAIKUDI NETWORK", id: "branch-network" },
                        { label: "FESTIVE DROPS", id: "styled-presence" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className="flex items-center gap-3 text-left font-ui-label text-xs sm:text-[13px] py-1 text-[#141414] hover:translate-x-1.5 transition-transform cursor-pointer"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.active ? "bg-[#C82333]" : "bg-[#141414]/25"
                            }`}
                          />
                          <span>{item.label}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenVisitGuide();
                        }}
                        className="flex items-center gap-3 text-left font-ui-label text-xs sm:text-[13px] py-1 text-[#C82333] font-semibold hover:translate-x-1.5 transition-transform cursor-pointer"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C82333]" />
                        <span>BRANCH LOCATOR &amp; DEMO GUIDE</span>
                      </button>
                    </nav>

                    <div className="mt-6 pt-4 border-t border-[#E5E5E3] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666662]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C82333]" />
                        {BRANCHES[0].badge} &amp; {BRANCHES[1].badge}
                      </span>
                      <a
                        href={SHOP_META.phoneHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#141414] hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        +91 {SHOP_META.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Saved Lookbook Drawer (Interactive Concept Demo Wishlist) */}
      <AnimatePresence>
        {savedOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
            onClick={() => setSavedOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#F5F4F0] text-[#141414] h-full flex flex-col justify-between p-6 sm:p-8 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E5E5E3]">
                  <div>
                    <span className="font-ui-label text-[10px] text-[#C82333] font-semibold block">
                      CONCEPT DEMO SELECTION
                    </span>
                    <h3 className="font-editorial text-3xl mt-0.5">
                      Your Lookbook ({savedItems.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSavedOpen(false)}
                    className="w-9 h-9 rounded-[10px] bg-[#141414] text-[#F3F2EE] flex items-center justify-center cursor-pointer hover:bg-black"
                    aria-label="Close lookbook drawer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {savedItems.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="font-editorial text-2xl italic text-[#141414]">
                      Your lookbook is waiting.
                    </p>
                    <p className="text-xs text-[#8A8A86] mt-2 max-w-xs mx-auto leading-relaxed">
                      Save pieces from the Fit Configurator or Signature Edits to plan your visit to Sethu Complex or Kalanivasal.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3 max-h-[55vh] overflow-y-auto pr-1">
                    {savedItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3.5 p-3 rounded-xl bg-white border border-[#E5E5E3]"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#EFEDE8]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-ui-label text-[11px] font-semibold truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6E6E6A] truncate mt-0.5">
                            {item.subtitle}
                          </p>
                          <p className="text-xs font-medium mt-1">
                            Est. ₹{item.price.toLocaleString("en-IN")}
                            {item.branch ? ` · ${item.branch}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveSaved(item.id)}
                          className="p-2 text-[#8A8A86] hover:text-[#C82333] transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-[#E5E5E3] space-y-3">
                <p className="text-[11px] text-[#6E6E6A] leading-relaxed">
                  Demo Notice: This is an interactive lookbook preview for{" "}
                  <strong className="text-[#141414]">Men&apos;s Club Fashions, Karaikudi</strong>. To check live rack sizes, call{" "}
                  <a href={SHOP_META.phoneHref} className="underline text-[#141414]">
                    +91 {SHOP_META.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSavedOpen(false);
                    onOpenVisitGuide();
                  }}
                  className="w-full py-3.5 rounded-[10px] bg-[#141414] text-[#F3F2EE] font-ui-label text-[11px] font-semibold hover:bg-black transition-colors cursor-pointer"
                >
                  VIEW KARAIKUDI BRANCH DETAILS
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
