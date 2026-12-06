import localFont from "next/font/local";
import { Schibsted_Grotesk } from "next/font/google";

/**
 * Fraunces recortada por scripts/subset-fuentes.mjs: Latin-1, peso 300–420 y SOFT fijo en 100
 * (el valor del sitio). Pesa 143 KB en lugar de 264 KB; conserva opsz y WONK. Licencia: OFL.
 */
export const fraunces = localFont({
  src: [
    { path: "./fraunces.woff2", style: "normal", weight: "300 420" },
    { path: "./fraunces-italic.woff2", style: "italic", weight: "300 420" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});
