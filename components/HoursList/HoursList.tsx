"use client";

import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { useOpenStatus } from "@/lib/useOpenStatus";
import { CLOSING_TIMES, OPENING_TIME } from "@/lib/site";
import styles from "./styles.module.css";

/**
 * Weekly opening hours with today's row highlighted.
 * The structure is shared by all three designs; each design supplies its colours
 * and spacing through --hours-* CSS variables on a parent element.
 */
export function HoursList() {
  const { t } = useLang();
  const status = useOpenStatus();

  return (
    <ul className={styles.list}>
      {t.visit.weekdays.map(function renderDay(name, index) {
        // `status` is null until the browser has told us the time (see useOpenStatus).
        const isToday = status?.todayIndex === index;
        return (
          // aria-current tells screen readers what the background colour tells everyone else
          <li key={name} className={styles.row} data-today={isToday} aria-current={isToday ? "date" : undefined}>
            <span>{name}</span>
            <span className={styles.times}>{`${OPENING_TIME} – ${CLOSING_TIMES[index]}`}</span>
          </li>
        );
      })}
    </ul>
  );
}
