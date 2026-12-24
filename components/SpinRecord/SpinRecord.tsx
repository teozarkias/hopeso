"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { useJukebox } from "@/components/Jukebox/Jukebox";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { cx } from "@/lib/cx";
import styles from "./styles.module.css";

// speeds are in degrees per millisecond
const MOTOR = 360 / 1800; // normal playing speed: the same 1.8 s a turn as in styles.module.css
const FAST = 1.4; // right after a tap
const MAX_SPEED = 2.5; // the fastest a flick can send it
const WHIRL = 3500; // milliseconds from the tap until it is back at normal speed
const PATIENCE = 8000; // milliseconds: if there is still no music, the record runs down
const KEPT = 0.9985; // share of the speed left after each millisecond of coasting
const REAL_SPIN = 25; // degrees the record must be turned for a drag to count

/**
 * A record that rests until the visitor spins it, and then turns for as long as the song plays.
 * Each spin puts on another song. A tap also starts it off fast.
 */
export function SpinRecord() {
  const { t } = useLang();
  const { playing, musicOn, warmUp, playNext } = useJukebox();
  const discRef = useRef<HTMLSpanElement>(null);
  const musicRef = useRef({ playing, musicOn }); // the same two facts, readable from inside an animation frame
  // Kept in a ref, not in state: these change on every frame and React need not render for them.
  const motion = useRef({ angle: 0, speed: 0, frame: 0, held: false, pointer: 0, travelled: 0, time: 0, x: 0, y: 0 });

  useEffect(
    function followMusic() {
      musicRef.current = { playing, musicOn };
    },
    [playing, musicOn],
  );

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

  /** A fast start that eases down to normal speed. */
  function whirl() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = motion.current;
    const started = performance.now();
    let previous = started;
    function step(now: number) {
      const elapsed = Math.max(0, Math.min(now - previous, 50));
      previous = now;
      const age = now - started;
      const left = Math.max(0, 1 - age / WHIRL); // 1 at the tap, 0 once it has settled
      const speed = MOTOR + (FAST - MOTOR) * left * left;
      const music = musicRef.current;
      // While a song plays the motor in the CSS turns the record too, so only the rest is added here.
      turnTo(current.angle + (speed - (music.playing ? MOTOR : 0)) * elapsed);
      if (music.playing && left === 0) return; // the motor has it from here
      if (!music.musicOn || age > PATIENCE) {
        current.speed = speed; // closed, or no song is coming: let it run down
        coast();
        return;
      }
      current.frame = requestAnimationFrame(step);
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
    if (tapped || current.travelled >= REAL_SPIN) playNext();
    if (tapped) {
      whirl();
      return;
    }
    if (event.timeStamp - current.time > 100) current.speed = 0; // stopped before letting go
    coast();
  }

  function letGo() {
    motion.current.held = false;
  }

  /** Enter and Space. Presses with a finger or mouse arrive here too, but release() has dealt with them. */
  function pressKey(event: MouseEvent) {
    if (event.detail !== 0) return;
    playNext();
    whirl();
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
