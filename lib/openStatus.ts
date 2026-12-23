import { CLOSING_TIMES, OPENING_TIME, SITE } from "./site";

export type OpenStatus = {
  open: boolean;
  /** Closing time that applies right now, e.g. "02:00". */
  until: string;
  /** 0 = Monday ... 6 = Sunday, in Athens time. */
  todayIndex: number;
};

const WEEKDAY_INDEX: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Pure function: given an instant, says whether the bar is open in Athens.
 * It is kept free of React so it can be unit-tested and reused on the server.
 *
 * Because the bar closes after midnight, the time 01:30 on Tuesday still belongs
 * to Monday's opening. So before the opening time we compare against the
 * *previous* day's closing time.
 */
export function getOpenStatus(now: Date): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  function part(type: Intl.DateTimeFormatPartTypes): string {
    return parts.find(function byType(p) {
      return p.type === type;
    })?.value ?? "";
  }

  const todayIndex = WEEKDAY_INDEX[part("weekday")] ?? 0;
  const minutes = Number(part("hour")) * 60 + Number(part("minute"));

  if (minutes >= toMinutes(OPENING_TIME)) {
    return { open: true, until: CLOSING_TIMES[todayIndex], todayIndex };
  }

  const previousIndex = (todayIndex + 6) % 7;
  const previousClose = CLOSING_TIMES[previousIndex];
  return { open: minutes < toMinutes(previousClose), until: previousClose, todayIndex };
}
