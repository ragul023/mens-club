"use client";

import React from "react";
import { motion } from "framer-motion";

const NODES = [
  { x: 110, y: 120, label: "SETHU COMPLEX" },
  { x: 240, y: 62, label: "PASTEL LINENS" },
  { x: 400, y: 40, label: "4.9★ KARAIKUDI" },
  { x: 560, y: 62, label: "12OZ DENIMS" },
  { x: 690, y: 120, label: "KALANIVASAL" },
  { x: 205, y: 155, label: "240 GSM TEES" },
  { x: 595, y: 155, label: "SILVER COIN DROPS" },
];

const PATHS = [
  "M 400 220 C 400 150, 260 150, 110 120",
  "M 400 220 C 370 140, 290 100, 240 62",
  "M 400 220 L 400 40",
  "M 400 220 C 430 140, 510 100, 560 62",
  "M 400 220 C 400 150, 540 150, 690 120",
  "M 400 220 C 330 190, 260 175, 205 155",
  "M 400 220 C 470 190, 540 175, 595 155",
];

export function BranchConstellation({
  onOpenVisitGuide,
}: {
  onOpenVisitGuide: () => void;
}) {
  return (
    <section
      id="branch-network"
      className="bg-white text-[#141414] py-24 sm:py-32 px-5 sm:px-10"
    >
      <div className="max-w-[960px] mx-auto text-center">
        {/* Delicate Animated Neural / Branching Constellation (Memory Graph counterpart) */}
        <div className="max-w-[780px] mx-auto mb-6">
          <svg
            viewBox="0 0 800 245"
            fill="none"
            className="w-full h-auto overflow-visible"
            aria-label="Men's Club Karaikudi Wardrobe & Branch Network"
          >
            {PATHS.map((d, idx) => (
              <motion.path
                key={d}
                d={d}
                stroke="#D4D4D0"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 1.15,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}

            {/* Root center node */}
            <motion.circle
              cx="400"
              cy="220"
              r="5"
              fill="#C82333"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            />

            {/* Branching labels */}
            {NODES.map((node, idx) => (
              <motion.g
                key={node.label}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.45 + idx * 0.06 }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="3.5"
                  fill="#141414"
                />
                <text
                  x={node.x}
                  y={node.y - 11}
                  textAnchor="middle"
                  className="fill-[#6B6B67] text-[9.5px] font-medium tracking-[0.14em]"
                  style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
                >
                  {node.label}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-editorial text-4xl sm:text-6xl tracking-tight leading-[1.06]">
            A living wardrobe <span className="italic">for Karaikudi</span>
          </h2>
          <p className="font-ui-label text-[10px] text-[#8A8A86] mt-4 tracking-[0.2em]">
            SRIRAM NAGAR FLAGSHIP · KALANIVASAL BRANCH 2 · WEEKLY STOCK DROPS
          </p>
          <p className="font-editorial text-lg sm:text-2xl text-[#52524E] max-w-xl mx-auto mt-5 leading-relaxed">
            From Sethu Complex to our expanded First Floor showroom on Kottaiyur Main Road, every rack connects breathable shirts, structured denims, and festive drops into one seamless neighborhood wardrobe.
          </p>

          <button
            type="button"
            onClick={onOpenVisitGuide}
            className="mt-7 inline-block font-ui-label text-[11px] font-semibold text-[#141414] border-b border-[#141414] pb-1 hover:opacity-70 transition-opacity cursor-pointer"
          >
            EXPLORE BOTH KARAIKUDI BRANCHES
          </button>
        </motion.div>
      </div>
    </section>
  );
}
