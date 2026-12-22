import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Tamil,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Men's Club Fashions — Karaikudi | Concept Lookbook Demo",
  description:
    "Editorial concept showcase for Men's Club Fashions (@mensclub29) in Karaikudi — Shirts, Denims, Chinos & Graphic Tees across Sethu Complex (Sriram Nagar) and RCC Complex (Kalanivasal).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTamil.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#141414]">{children}</body>
    </html>
  );
}
