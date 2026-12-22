import React from "react";

/**
 * Crowned MC crest inspired by the physical Men's Club Fashions signboard in Karaikudi.
 */
export function CrownedMCLogo({
  className = "w-9 h-9",
  crimson = "#C82333",
  stroke = "#FFFFFF",
}: {
  className?: string;
  crimson?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Men's Club Crowned MC Crest"
    >
      {/* 3-point royal crown */}
      <path
        d="M17 20L21 9L32 16L43 9L47 20H17Z"
        fill={crimson}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="7.5" r="2" fill={crimson} stroke={stroke} strokeWidth="1.2" />
      <circle cx="32" cy="6.5" r="2.2" fill={crimson} stroke={stroke} strokeWidth="1.2" />
      <circle cx="43" cy="7.5" r="2" fill={crimson} stroke={stroke} strokeWidth="1.2" />
      {/* Shield / M frame */}
      <path
        d="M12 24H52L48 31V50L32 58L16 50V31L12 24Z"
        fill={crimson}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Stylized M + C */}
      <path
        d="M21 45V30L32 39L43 30V45"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39 49.5C36.5 52 33 52.8 29.5 51.8C25.5 50.5 23.5 47 24.5 43.2"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Interlocking circular MC monogram inspired by @mensclub29 Instagram avatar.
 */
export function InterlockingMC({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MC Monogram"
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 31V17L20 25L28 17V31"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 20.2C34.2 18.2 31.4 17.5 28.8 18.8C26.2 20.2 25.2 23.4 26.2 26.2C27.2 29 30.2 30.6 33.2 29.8C34.5 29.4 35.5 28.6 36.2 27.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Vonder-inspired three-star editorial sparkle cluster.
 */
export function SparkleCluster({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2L15.7 8.3L22 10L15.7 11.7L14 18L12.3 11.7L6 10L12.3 8.3L14 2Z"
        fill="currentColor"
      />
      <path
        d="M22.5 16L23.4 19.1L26.5 20L23.4 20.9L22.5 24L21.6 20.9L18.5 20L21.6 19.1L22.5 16Z"
        fill="currentColor"
      />
      <path
        d="M6.5 17.5L7.1 19.9L9.5 20.5L7.1 21.1L6.5 23.5L5.9 21.1L3.5 20.5L5.9 19.9L6.5 17.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
