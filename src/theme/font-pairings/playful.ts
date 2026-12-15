import { Fredoka, Nunito } from "next/font/google";

/**
 * Playful font pairing: Fredoka (friendly rounded display) + Nunito (warm readable body).
 * Ideal for bakeries, cafes, dessert bars, juice shops, and pet cafes.
 */
export const fontBody = Nunito({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
});

export const fontHeading = Fredoka({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
