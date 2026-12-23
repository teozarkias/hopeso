"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { useJukebox } from "@/components/Jukebox/Jukebox";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { cx } from "@/lib/cx";
import styles from "./styles.module.css";

const PUSH = 1.1; // speed given by a tap or a key press, in degrees per millisecond
const MAX_SPEED = 2.5;
const KEPT = 0.9985; // share of the speed left after each millisecond of coasting
const REAL_SPIN = 25; // degrees the record must be turned for a drag to count

/**
 * A record that rests until the visitor spins it, and then turns for as long as the song plays.
 * Each spin puts on another song.
 */
export function SpinRecord() {
  const { t } = useLang();
  const { playing, warmUp, playNext } = useJukebox();
  const discRef = useRef<HTMLSpanElement>(null);
  // Kept in a ref, not in state: these change on every frame and React need not render for them.
  const motion = useRef({ angle: 0, speed: 0, frame: 0, held: false, pointer: 0, travelled: 0, time: 0, x: 0, y: 0 });

  useEffect(function stopOnLeaving() {
    const current = motion.current;
    return function stop() {
      cancelAnimationFrame(current.frame);
    };
  }, []);

  function turnTo(angle: number) {
    motion.current.angle = angle;
    // null for a moment when the visitor changes page while the record is still coasting
    if (discRef.current) discRef.current.style.transform = `rotate(${angle}deg)`;
  }

  /** Lets the record run on and slow down, like a real one. */
  function coast() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = motion.current;
    let previous = performance.now();
    function step(now: number) {
      const elapsed = Math.max(0, Math.min(now - previous, 50));
      previous = now;
      turnTo(current.angle + current.speed * elapsed);
      current.speed *= Math.pow(KEPT, elapsed);
      if (Math.abs(current.speed) > 0.02) current.frame = requestAnimationFrame(step);
    }
    cancelAnimationFrame(current.frame);
    current.frame = requestAnimationFrame(step);
  }

  /** The direction of the pointer as seen from the middle of the record, in degrees. */
  function directionOf(event: PointerEvent) {
    return (Math.atan2(event.clientY - motion.current.y, event.clientX - motion.current.x) * 180) / Math.PI;
  }

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    const current = motion.current;
    cancelAnimationFrame(current.frame);
    event.currentTarget.setPointerCapture(event.pointerId);
    const box = event.currentTarget.getBoundingClientRect();
    current.x = box.left + box.width / 2;
    current.y = box.top + box.height / 2;
    current.pointer = directionOf(event);
    current.time = event.timeStamp;
    current.travelled = 0;
    current.speed = 0;
    current.held = true;
    warmUp(); // on a touch screen this is the first sign that a song is wanted
  }

  function drag(event: PointerEvent) {
    const current = motion.current;
    if (!current.held) return;
    const pointer = directionOf(event);
    const delta = ((pointer - current.pointer + 540) % 360) - 180; // the short way round
    const speed = delta / Math.max(event.timeStamp - current.time, 8);
    current.speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed));
    current.pointer = pointer;
    current.time = event.timeStamp;
    current.travelled += Math.abs(delta);
    turnTo(current.angle + delta);
  }

  function release(event: PointerEvent) {
    const current = motion.current;
    if (!current.held) return;
    current.held = false;
    const tapped = current.travelled < 5;
    if (tapped) current.speed = PUSH;
    else if (event.timeStamp - current.time > 100) current.speed = 0; // stopped before letting go
    if (tapped || current.travelled >= REAL_SPIN) playNext();
    coast();
  }

  function letGo() {
    motion.current.held = false;
  }

  /** Enter and Space. Presses with a finger or mouse arrive here too, but release() has dealt with them. */
  function pressKey(event: MouseEvent) {
    if (event.detail !== 0) return;
    motion.current.speed = PUSH;
    playNext();
    coast();
  }

  return (
    <div className={styles.holder}>
      <button
        type="button"
        className={cx(styles.record, playing && styles.playing)}
        aria-label={t.jukebox.spin}
        onPointerEnter={warmUp}
        onFocus={warmUp}
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={letGo}
        onClick={pressKey}
      >
        <span ref={discRef} className={styles.disc}>
          <Image className={styles.label} src="/hopeso-logo.png" alt="" width={133} height={137} draggable={false} />
        </span>
      </button>
      <span className={styles.hint} aria-hidden="true">{t.jukebox.hint}</span>
    </div>
  );
}
