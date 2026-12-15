import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Editorial font pairing: Fraunces (soft expressive serif) + Plus Jakarta Sans (clean body).
 * Ideal for artisan restaurants, specialty coffee roasters, caterers, and farm produce brands.
 */
export const fontBody = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
});

export const fontHeading = Fraunces({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
