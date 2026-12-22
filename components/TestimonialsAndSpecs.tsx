"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CRAFT_SPECS, SHOP_META } from "@/lib/shopData";
import { SparkleCluster } from "./BrandMark";

export function TestimonialsAndSpecs() {
  return (
    <>
      {/* Alternating 50/50 Split Testimonials & Founder Note (Vonder Pattern) */}
      <section className="w-full bg-white text-[#141414] border-t border-[#E5E5E3]/60">
        {/* Block 1: Portrait Left | Cool Stone Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[460px] sm:min-h-[600px] overflow-hidden bg-[#1C1A17]">
            <Image
              src="/images/festive-portrait.jpg"
              alt="Men's Club Festive Mandarin Fit"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 font-ui-label text-[10px] text-white/80 tracking-[0.26em]"
              style={{ writingMode: "vertical-rl" }}
            >
              MODEL: FESTIVE MANDARIN · KARAIKUDI
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="bg-[#E3E3E1] px-8 sm:px-16 py-20 sm:py-28 flex flex-col justify-between items-center text-center"
          >
            <div className="flex items-center gap-2 text-[#141414]/65">
              <SparkleCluster className="w-4 h-4" />
              <span className="font-ui-label text-[10px]">
                LOCAL PATRON · 4.9★ REVIEW
              </span>
            </div>

            <blockquote className="font-editorial text-3xl sm:text-5xl leading-[1.16] max-w-lg my-10">
              “It&apos;s the only shop in Karaikudi where the linen shirts and denim fits feel{" "}
              <span className="italic">straight out of a boutique</span>.”
            </blockquote>

            <div>
              <p className="font-ui-label text-[11px] font-semibold">
                KARTHIK R.
              </p>
              <p className="text-xs text-[#666662] mt-0.5">
                Sriram Nagar, Karaikudi
              </p>
            </div>
          </motion.div>
        </div>

        {/* Block 2: White Panel Left | Storefront / Lifestyle Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="bg-white px-8 sm:px-16 py-20 sm:py-28 flex flex-col justify-between items-center text-center order-2 lg:order-1"
          >
            <span className="font-ui-label text-[10px] text-[#8A8A86]">
              FOUNDER&apos;S NOTE · {SHOP_META.founder}
            </span>

            <blockquote className="font-editorial text-3xl sm:text-5xl leading-[1.16] max-w-lg my-10">
              “We built Men&apos;s Club so every young man in Karaikudi walks out feeling{" "}
              <span className="italic">sharp, comfortable, and confident</span>.”
            </blockquote>

            <div>
              <p className="font-ui-label text-[11px] font-semibold">
                MEN&apos;S CLUB FASHIONS
              </p>
              <p className="text-xs text-[#8A8A86] mt-0.5">
                Sethu Complex &amp; RCC Complex · Karaikudi
              </p>
            </div>
          </motion.div>

          <div className="relative min-h-[460px] sm:min-h-[600px] overflow-hidden bg-[#141414] order-1 lg:order-2">
            <Image
              src="/images/storefront-kkd.jpg"
              alt="Men's Club Fashions Storefront in Karaikudi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#F3F2EE]">
              <div>
                <span className="font-ui-label text-[10px] text-[#C59B4E] block">
                  AUTHENTIC STOREFRONT
                </span>
                <p className="font-editorial italic text-2xl sm:text-3xl mt-0.5">
                  Sethu Complex, Sriram Nagar
                </p>
              </div>
              <span className="font-ui-label text-[10px] bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                {SHOP_META.tamilName}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* "Craft & Store Details" Spec Table (Vonder "Product Details" pattern) */}
      <section className="bg-white text-[#141414] py-24 sm:py-32 px-5 sm:px-10 border-t border-[#E5E5E3]">
        <div className="max-w-[1320px] mx-auto">
          <h2 className="font-editorial text-4xl sm:text-6xl tracking-tight mb-12 sm:mb-16">
            Craft &amp; Store Details
          </h2>

          <div className="divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
            {CRAFT_SPECS.map((spec, idx) => (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 sm:py-10 items-center"
              >
                <div className="md:col-span-4">
                  <h3 className="font-editorial text-3xl sm:text-4xl tracking-tight">
                    {spec.title}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <p className="font-editorial text-lg sm:text-xl text-[#6E6E6A] leading-relaxed">
                    {spec.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex md:justify-end">
                  <div className="relative w-full md:w-48 aspect-16/10 rounded-xl overflow-hidden bg-[#141414]">
                    <Image
                      src={spec.image}
                      alt={spec.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 192px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
