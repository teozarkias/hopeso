import type { Localized } from "./content";
import { SITE } from "./site";

export type BarEvent = {
  /** Calendar day the night starts, in Athens: "YYYY-MM-DD". */
  date: string;
  /** 24-hour start time, "HH:MM". */
  time: string;
  title: string;
  /** Kind of night, e.g. "Vinyl set". Left out when the title already says it. */
  series?: string;
  /**
   * null draws a date poster instead. A photo is cropped to a square, around `position` (CSS object-position).
   * A poster has lettering that a crop would cut, so give it `backdrop`: it is shown whole, on that colour.
   */
  photo: { src: string; alt: Localized; position?: string; backdrop?: string } | null;
};

/**
 * The programme shown on /whats-on, in date order.
 * To add a night: put its picture in public/photos/events/ and add an entry here.
 * Past nights hide themselves, so old entries can be deleted whenever convenient.
 */
export const EVENTS: BarEvent[] = [
  {
    date: "2026-12-24",
    time: "20:00",
    title: "Timothy",
    series: "Vinyl session",
    photo: {
      src: "/photos/events/hopeso-event-timothy-poster.jpg",
      alt: {
        el: "Αφίσα του Timothy's Vinyl Session, 24.12 στις 8PM, με δίσκους βινυλίου σε σχήμα χριστουγεννιάτικου δέντρου",
        en: "Poster for Timothy's Vinyl Session, 24.12 at 8PM, with vinyl records stacked like a Christmas tree",
      },
      backdrop: "#da5123",
    },
  },
  {
    date: "2026-12-25",
    time: "20:00",
    title: "Christmas Party",
    photo: {
      src: "/photos/events/hopeso-event-christmas.jpg",
      alt: { el: "Το στολισμένο χριστουγεννιάτικο δέντρο του Hope So", en: "The decorated Christmas tree at Hope So" },
      position: "50% 50%",
    },
  },
  {
    date: "2026-12-26",
    time: "20:00",
    title: "Entropia",
    series: "After Hours",
    photo: {
      src: "/photos/events/hopeso-event-entropia.jpg",
      alt: { el: "Ο Entropia παίζει βινύλια στο Hope So", en: "Entropia playing records at Hope So" },
      position: "45% 50%",
    },
  },
  { date: "2026-12-27", time: "18:00", title: "Mister Kentro", series: "Vinyl set", photo: null },
  {
    date: "2026-12-28",
    time: "21:00",
    title: "Case Zero",
    series: "Live Sessions",
    photo: {
      src: "/photos/events/hopeso-event-casezero-poster.jpg",
      alt: {
        el: "Αφίσα των Case Zero, Δευτέρα 28.12 στις 21.00, με τρία μέλη της μπάντας μέσα σε κορνίζα",
        en: "Poster for Case Zero, Monday 28.12 at 21.00, with three members of the band inside a picture frame",
      },
      backdrop: "#fff",
    },
  },
];

/** A night that runs past midnight still belongs to the day it started. The bar closes by 02:30. */
const NIGHT_ENDS_AFTER_HOURS = 3;

/** "YYYY-MM-DD" of the bar's current day in Athens, whatever the visitor's own time zone is. */
export function barDate(now: Date): string {
  const shifted = new Date(now.getTime() - NIGHT_ENDS_AFTER_HOURS * 60 * 60 * 1000);
  // The en-CA locale writes dates as YYYY-MM-DD, so two dates can be compared as plain strings.
  return new Intl.DateTimeFormat("en-CA", { timeZone: SITE.timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(shifted);
}

/** Splits an event date into the parts the page prints. weekdayIndex: 0 = Monday, like the opening hours. */
export function dateParts(date: string): { day: number; month: number; weekdayIndex: number } {
  const [year, month, day] = date.split("-").map(Number);
  const weekdayIndex = (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7;
  return { day, month, weekdayIndex };
}
