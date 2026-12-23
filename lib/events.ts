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
  /** null draws a date poster instead. position is the CSS object-position of the square crop. */
  photo: { src: string; alt: Localized; position: string } | null;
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
    series: "Vinyl set",
    photo: {
      src: "/photos/events/hopeso-event-timothy.jpg",
      alt: { el: "DJ στα decks, μπροστά από τα ράφια με τους δίσκους του Hope So", en: "A DJ at the decks in front of Hope So's record shelves" },
      position: "50% 68%",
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
  { date: "2026-12-28", time: "21:00", title: "Case Zero", series: "Live Sessions", photo: null },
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
