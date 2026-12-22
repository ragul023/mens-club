"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check, MapPin, Phone } from "lucide-react";
import { BRANCHES, SHOP_META, VISIT_GUIDE_STEPS } from "@/lib/shopData";

interface BranchBannerModalProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function BranchBannerModal({
  open,
  onOpen,
  onClose,
}: BranchBannerModalProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SHOP_META.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <>
      {/* Full-Bleed Banner (Vonder "Prescription" Banner Counterpart) */}
      <section className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#141414] text-[#F3F2EE]">
        <Image
          src="/images/macro-fabric.jpg"
          alt="Men's Club Fashions Craftsmanship & Showrooms"
          fill
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-[1320px] mx-auto h-full px-6 sm:px-10 py-14 sm:py-20 flex flex-col justify-between">
          <div>
            <span className="font-ui-label text-[10px] tracking-[0.22em] text-[#C59B4E] block mb-2">
              SRIRAM NAGAR · KALANIVASAL
            </span>
            <h2 className="font-editorial italic text-5xl sm:text-7xl tracking-tight">
              Two Showrooms
            </h2>
            <p className="font-editorial text-xl sm:text-2xl text-[#F3F2EE]/85 mt-2 max-w-md">
              Built for Karaikudi. Visit Sethu Complex or our expanded Kalanivasal First Floor showroom.
            </p>
            <button
              type="button"
              onClick={onOpen}
              className="mt-6 inline-block font-ui-label text-[11px] font-semibold text-[#F3F2EE] border-b border-[#F3F2EE] pb-1 hover:opacity-75 transition-opacity cursor-pointer"
            >
              HOW TO VISIT &amp; DEMO GUIDE
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="rounded-xl bg-black/50 backdrop-blur-md border border-white/15 p-4"
              >
                <span className="font-ui-label text-[9px] text-[#C82333] font-semibold">
                  {branch.label}
                </span>
                <p className="text-sm font-medium text-white mt-1">
                  {branch.address}
                </p>
                <p className="text-[11px] text-white/70 mt-1">
                  {branch.landmark} · {branch.hours}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vonder-style Slide-Up Rounded-Top #F5F4F0 Sheet Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/65 flex items-end justify-center pt-10 sm:pt-16"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Visiting Men's Club Karaikudi Guide"
              className="relative z-10 w-full max-w-[1360px] max-h-[90vh] overflow-y-auto rounded-t-[24px] bg-[#F5F4F0] text-[#141414] p-6 sm:p-12 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E5E5E3]">
                <div>
                  <span className="font-ui-label text-[10px] text-[#C82333] font-semibold block">
                    CONCEPT SHOWCASE GUIDE · {SHOP_META.tamilName}
                  </span>
                  <h3 className="font-editorial text-4xl sm:text-5xl mt-1">
                    Visiting Men&apos;s Club{" "}
                    <span className="italic">made simple</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#141414] text-[#F5F4F0] px-4 py-2.5 font-ui-label text-[10px] font-semibold hover:bg-black transition-colors cursor-pointer shrink-0"
                >
                  <span>CLOSE</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Left 01-05 Steps | Right Storefront Visual & Contact Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
                <div className="lg:col-span-7 divide-y divide-[#E5E5E3]">
                  {VISIT_GUIDE_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="py-5 first:pt-0 grid grid-cols-12 gap-4 items-start"
                    >
                      <span className="col-span-2 sm:col-span-1 font-ui-label text-[11px] text-[#8A8A86] pt-1">
                        {item.step}
                      </span>
                      <div className="col-span-10 sm:col-span-11">
                        <h4 className="font-editorial text-2xl sm:text-3xl">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#5E5E5A] mt-1.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-[#141414] border border-[#E5E5E3]">
                    <Image
                      src="/images/storefront-kkd.jpg"
                      alt="Men's Club Fashions Karaikudi Storefront"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="rounded-2xl bg-white border border-[#E5E5E3] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-ui-label text-[9px] text-[#8A8A86] block">
                          SHOP CONTACT
                        </span>
                        <a
                          href={SHOP_META.phoneHref}
                          className="inline-flex items-center gap-2 font-editorial text-2xl mt-0.5 hover:underline"
                        >
                          <Phone className="w-4 h-4 text-[#C82333]" />
                          +91 {SHOP_META.phoneDisplay}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F2EE] px-3 py-2 font-ui-label text-[10px] font-semibold hover:bg-[#E5E5E3] transition-colors cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#C82333]" />
                            <span>COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="pt-3 border-t border-[#E5E5E3] space-y-2.5 text-xs text-[#555552]">
                      {BRANCHES.map((b) => (
                        <div key={b.id} className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#C82333] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#141414]">{b.badge}:</strong>{" "}
                            {b.address}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
