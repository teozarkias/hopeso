"use client";

import Image from "next/image";
import { useJukebox } from "@/components/Jukebox/Jukebox";
import { cx } from "@/lib/cx";
import styles from "./styles.module.css";

const RING_ID = "hopeso-record-ring";
const RING_TEXT = "HOPE SO · ALL DAY BAR · ΠΕΡΙΣΤΕΡΙ · 33⅓ RPM ·";

/**
 * A record seen from above, filling the width of its parent.
 * Only the label turns: the grooves look the same at every angle, and the reflections of a real record stay put.
 * It turns slowly, and at a record's true speed while a song plays.
 */
export function Vinyl() {
  const { playing } = useJukebox();

  return (
    <div className={cx(styles.record, playing && styles.playing)}>
      <div className={styles.label}>
        <svg className={styles.ring} viewBox="0 0 200 200">
          <path id={RING_ID} d="M22,100 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" fill="none" />
          <text>
            {/* 490 is the length of the circle, so the words close up exactly */}
            <textPath href={`#${RING_ID}`} textLength="490">{RING_TEXT}</textPath>
          </text>
        </svg>
        <Image className={styles.logo} src="/hopeso-logo.png" alt="" width={133} height={137} preload />
      </div>
      <div className={styles.sheen} />
    </div>
  );
}
