import { Fira_Sans_Extra_Condensed, Ubuntu } from "next/font/google";

/* A tall condensed face, as in the reference site. Both families include Greek. */
export const display = Fira_Sans_Extra_Condensed({
  subsets: ["greek", "latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const body = Ubuntu({
  subsets: ["greek", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});
