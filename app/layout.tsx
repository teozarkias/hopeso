import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { JukeboxProvider } from "@/components/Jukebox/Jukebox";
import { LanguageProvider } from "@/components/LanguageProvider/LanguageProvider";
import { SiteShell } from "@/components/SiteShell/SiteShell";
import { body, display } from "@/components/SiteShell/fonts";
import { CLOSING_TIMES, OPENING_TIME, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hope So · All day bar στο Περιστέρι",
  description:
    "Καφές και brunch από το πρωί, cocktails και loud records μέχρι αργά. Σοφοκλή Βενιζέλου 26, Περιστέρι.",
};

export const viewport: Viewport = {
  themeColor: "#0F4B81",
};

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** schema.org data so search engines can show the bar's address, phone and hours. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: SITE.name,
  telephone: "+302105742868",
  sameAs: [SITE.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sofokli Venizelou 26",
    addressLocality: "Peristeri",
    postalCode: "121 31",
    addressCountry: "GR",
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: DAYS_OF_WEEK.map(function toSpec(dayOfWeek, index) {
    return { "@type": "OpeningHoursSpecification", dayOfWeek, opens: OPENING_TIME, closes: CLOSING_TIMES[index] };
  }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="el" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // "<" is escaped so the JSON can never close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <JukeboxProvider>
            <SiteShell>{children}</SiteShell>
          </JukeboxProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
