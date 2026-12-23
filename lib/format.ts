import type { Dictionary, Lang } from "./content";
import type { OpenStatus } from "./openStatus";
import { OPENING_TIME } from "./site";

/** 7 -> "7,00€" in Greek, "€7.00" in English. Plain string maths avoids Intl differences between server and browser. */
export function formatPrice(value: number, lang: Lang): string {
  const fixed = value.toFixed(2);
  return lang === "el" ? `${fixed.replace(".", ",")}€` : `€${fixed}`;
}

/** One-line status: "Ανοιχτά τώρα · μέχρι 02:00". */
export function statusLine(t: Dictionary, status: OpenStatus): string {
  return status.open
    ? `${t.status.openNow} · ${t.status.until} ${status.until}`
    : `${t.status.closedNow} · ${t.status.opensAt} ${OPENING_TIME}`;
}

/** Two-line status for the round sticker: ["Ανοιχτά τώρα", "Έως 02:00"]. */
export function stickerLines(t: Dictionary, status: OpenStatus): [string, string] {
  return status.open
    ? [t.status.openNow, `${t.status.untilCap} ${status.until}`]
    : [t.status.closedNow, `${t.status.fromCap} ${OPENING_TIME}`];
}
