"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { Vinyl } from "@/components/Vinyl/Vinyl";
import { gallery } from "@/lib/gallery";
import styles from "./styles.module.css";

/**
 * A cloud of photos around the viewer that turns with a mouse or a finger, in front of a giant record.
 *
 * Every photo sits on the inside of a sphere whose centre is the visitor's eye:
 * yaw and pitch say in which direction (degrees), size how wide it is.
 * Two spheres are used. The far one is bigger and turns less, which gives depth.
 * The near photos are also links to the page that matches what they show.
 */
type Page = "/menu" | "/whats-on" | "/gallery";
type Tile = { src: string; ratio: number; yaw: number; pitch: number; size: number; href?: Page };

/**
 * How far the near sphere turns, in degrees. A mouse turns it only a little around the middle of the
 * screen, so a photo there is easy to click, and much further as it nears an edge.
 */
const TURN = { yaw: 76, middle: 14, pitch: 9 };
/** An upright screen has its photos closer together sideways, so there is less to turn to. */
const UPRIGHT_YAW = 62;
/** A finger that travels as far as the eye is from the screen (--d) turns the view this much: about one radian,
 * so the photos keep pace with the finger. */
const DRAG = 57;
/** A photo turned further than this to one side is behind the visitor and is not drawn. */
const IN_SIGHT = 80;
const FAR_SHARE = 0.4; // the same as --share of .far in the stylesheet
/** A slow sway, so that the picture is alive on phones and while the mouse rests. */
const SWAY = { yaw: 6, pitch: 2 };

function photo(name: string): { src: string; ratio: number } {
  const found = gallery.find(function byName(item) {
    return item.src.endsWith(`${name}.jpg`);
  });
  if (!found) throw new Error(`No gallery photo called ${name}`);
  return { src: found.src, ratio: found.width / found.height };
}

/** A photo that only the home page shows, also from @hopeso.ath. ratio is the file's width divided by its height. */
function home(name: string, ratio: number): { src: string; ratio: number } {
  return { src: `/photos/home/hopeso-${name}.jpg`, ratio };
}

const christmas = { src: "/photos/events/hopeso-event-christmas.jpg", ratio: 3 / 4 };
const vinylNight = { src: "/photos/events/hopeso-event-entropia.jpg", ratio: 16 / 9 };

// The front photos must not overlap, on wide or upright screens: check both after moving one.
// href: food and drink open the menu, nights at the bar open the events, the room itself opens the gallery.
const NEAR: Tile[] = [
  // what is seen first, around the middle
  { ...home("bar-dog", 16 / 9), href: "/gallery", yaw: -39, pitch: 20, size: 0.27 },
  { ...photo("window-seats"), href: "/gallery", yaw: -37, pitch: -5, size: 0.26 },
  { ...photo("brunch-plates"), href: "/menu", yaw: -21, pitch: 9, size: 0.26 },
  { ...photo("record-shelves"), href: "/gallery", yaw: -16, pitch: -17, size: 0.42 },
  { ...photo("coffee-cup"), href: "/menu", yaw: 19, pitch: 19, size: 0.24 },
  { ...vinylNight, href: "/whats-on", yaw: 28, pitch: -8, size: 0.41 },
  { ...home("turntables", 1.6), href: "/whats-on", yaw: 34, pitch: -22, size: 0.27 },
  { ...photo("avocado-spread"), href: "/menu", yaw: 38, pitch: 8, size: 0.23 },

  // to the left
  { ...home("wine-stool", 3 / 4), href: "/menu", yaw: -115, pitch: -20, size: 0.2 },
  { ...home("dj-shelves", 16 / 9), href: "/whats-on", yaw: -114, pitch: 2, size: 0.27 },
  { ...home("pizza-table", 4 / 5), href: "/menu", yaw: -106, pitch: 19, size: 0.2 },
  { ...home("hope-so-record", 16 / 9), href: "/whats-on", yaw: -100, pitch: -8, size: 0.27 },
  { ...home("christmas-lights", 3 / 4), href: "/gallery", yaw: -89, pitch: 9, size: 0.2 },
  { ...home("breakfast-plate", 16 / 9), href: "/menu", yaw: -82, pitch: -18, size: 0.27 },
  { ...christmas, href: "/whats-on", yaw: -71, pitch: 21, size: 0.23 },
  { ...photo("bar-counter"), href: "/gallery", yaw: -70, pitch: -3, size: 0.24 },
  { ...home("hand-sign", 3 / 4), href: "/gallery", yaw: -54, pitch: 8, size: 0.2 },
  { ...home("pizza-dough", 3 / 4), href: "/menu", yaw: -53, pitch: -20, size: 0.2 },

  // to the right
  { ...home("chicken-tray", 1.6), href: "/menu", yaw: 53, pitch: 23, size: 0.27 },
  { ...photo("coffee-flowers"), href: "/menu", yaw: 62, pitch: -10, size: 0.23 },
  { ...photo("coffee-table"), href: "/menu", yaw: 71, pitch: 11, size: 0.25 },
  { ...home("bar-night", 3 / 4), href: "/gallery", yaw: 76, pitch: -23, size: 0.2 },
  { ...home("terrace-night", 3 / 4), href: "/gallery", yaw: 90, pitch: 23, size: 0.2 },
  { ...home("night-drinks", 3 / 4), href: "/menu", yaw: 91, pitch: -11, size: 0.2 },
  { ...home("cup-on-record", 0.9), href: "/menu", yaw: 97, pitch: 6, size: 0.2 },
  { ...home("avocado-toast", 16 / 9), href: "/menu", yaw: 107, pitch: -22, size: 0.27 },
  { ...home("cocktail", 3 / 4), href: "/menu", yaw: 113, pitch: -7, size: 0.2 },
  { ...home("coffee-machine", 16 / 9), href: "/gallery", yaw: 113, pitch: 14, size: 0.27 },
];

const FAR: Tile[] = [
  { ...home("coffee-machine", 16 / 9), yaw: -72, pitch: -16, size: 0.44 },
  { ...home("terrace-night", 3 / 4), yaw: -66, pitch: 9, size: 0.3 },
  { ...photo("coffee-table"), yaw: -50, pitch: -3, size: 0.32 },
  { ...photo("bar-counter"), yaw: -29, pitch: -18, size: 0.3 },
  { ...christmas, yaw: -17, pitch: 22, size: 0.3 },
  { ...photo("avocado-spread"), yaw: -5, pitch: 21, size: 0.3 },
  { ...photo("brunch-plates"), yaw: 11, pitch: -20, size: 0.3 },
  { ...photo("coffee-flowers"), yaw: 24, pitch: 17, size: 0.3 },
  { ...photo("window-seats"), yaw: 40, pitch: -3, size: 0.32 },
  { ...photo("coffee-table"), yaw: 52, pitch: 18, size: 0.3 },
  { ...home("bar-night", 3 / 4), yaw: 66, pitch: -12, size: 0.3 },
  { ...home("dj-shelves", 16 / 9), yaw: 74, pitch: 9, size: 0.44 },
  { ...photo("record-shelves"), yaw: -34, pitch: 21, size: 0.48 },
];

// One size per file, so that the browser fetches each photo once even when both spheres show it.
const WIDE = new Set(
  NEAR.filter(function isWide(tile) {
    return tile.size > 0.3;
  }).map(function source(tile) {
    return tile.src;
  }),
);

/** The numbers each tile needs, handed to the stylesheet as CSS variables. */
function place(tile: Tile, index: number): CSSProperties {
  return {
    "--yaw": tile.yaw,
    "--pitch": tile.pitch,
    "--size": tile.size,
    "--ratio": tile.ratio,
    "--order": index % 10, // fade in one after another, without the last ones keeping you waiting
  } as CSSProperties;
}

export function PhotoCloud() {
  const { t } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const pageNames: Record<Page, string> = { "/menu": t.nav.menu, "/whats-on": t.nav.events, "/gallery": t.nav.gallery };

  useEffect(function animate() {
    const stage = stageRef.current;
    if (!stage) return;

    // Where the mouse is, from -1 (left or top) to 1 (right or bottom), how far a finger has dragged the view,
    // and the angles now on screen.
    const mouse = { x: 0, y: 0 };
    const dragged = { yaw: 0, pitch: 0 };
    const angle = { yaw: 0, pitch: 0 };
    const tiles = Array.from(stage.querySelectorAll<HTMLElement>("[data-yaw]"));
    let finger: { id: number; x: number; y: number; time: number; speed: number } | null = null;
    let clicking = false; // the mouse button is down on a photo
    let depth = 420; // --d in pixels
    let spread = 1; // --spread-x
    let limit = TURN.yaw;
    let frame = 0;
    let previous = 0;

    function within(value: number, edge: number) {
      return Math.max(-edge, Math.min(edge, value));
    }

    /** Hides what has ended up behind the visitor, where the browser would draw it wrongly. */
    function cull() {
      for (const tile of tiles) {
        const share = tile.matches("a") ? 1 : FAR_SHARE;
        const aside = Number(tile.dataset.yaw) * spread - angle.yaw * share;
        tile.style.visibility = Math.abs(aside) > IN_SIGHT ? "hidden" : "";
      }
    }

    function measure() {
      const style = getComputedStyle(stage!);
      depth = parseFloat(style.perspective) || 420;
      spread = parseFloat(style.getPropertyValue("--spread-x")) || 1;
      limit = spread < 1 ? UPRIGHT_YAW : TURN.yaw;
      dragged.yaw = within(dragged.yaw, limit);
      cull();
    }

    measure();
    window.addEventListener("resize", measure);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return function stopMeasuring() {
        window.removeEventListener("resize", measure);
      };
    }

    function press(event: PointerEvent) {
      if (event.pointerType !== "touch") {
        clicking = event.button === 0 && (event.target as Element).closest("a") !== null;
        return;
      }
      if (!event.isPrimary) return;
      finger = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, speed: 0 };
    }

    function follow(event: PointerEvent) {
      if (event.pointerType === "touch") {
        if (!finger || event.pointerId !== finger.id) return;
        const perPixel = DRAG / depth;
        const turn = (finger.x - event.clientX) * perPixel; // the photos go where the finger goes
        dragged.yaw = within(dragged.yaw + turn, limit);
        dragged.pitch = within(dragged.pitch + (event.clientY - finger.y) * perPixel, TURN.pitch);
        finger = { id: finger.id, x: event.clientX, y: event.clientY, time: event.timeStamp, speed: turn / Math.max(event.timeStamp - finger.time, 8) };
        return;
      }
      const box = stage!.getBoundingClientRect();
      mouse.x = within(((event.clientX - box.left) / box.width) * 2 - 1, 1);
      mouse.y = within(((event.clientY - box.top) / box.height) * 2 - 1, 1);
    }

    function lift(event: PointerEvent) {
      clicking = false;
      if (!finger || event.pointerId !== finger.id) return;
      // a flick carries on a little after the finger has gone
      if (event.timeStamp - finger.time < 100) dragged.yaw = within(dragged.yaw + finger.speed * 90, limit);
      finger = null;
    }

    function step(now: number) {
      const swing = mouse.x * (TURN.middle + (limit - TURN.middle) * mouse.x * mouse.x);
      const goalYaw = within(dragged.yaw + swing, limit) + Math.sin(now / 5000) * SWAY.yaw;
      const goalPitch = dragged.pitch - mouse.y * TURN.pitch + Math.sin(now / 7000) * SWAY.pitch;
      // Move part of the way each frame: closely behind a finger, more lazily behind a mouse.
      // Scaling by elapsed time keeps the speed equal on 60 and 120 Hz screens.
      // Hovering does not stop the view. It holds only while a photo is being clicked, so the photo cannot
      // slide out from under the mouse between pressing the button and letting go.
      const share = clicking ? 0 : 1 - Math.pow(finger ? 0.7 : 0.95, Math.min(now - previous, 100) / 16.7);
      previous = now;
      angle.yaw += (goalYaw - angle.yaw) * share;
      angle.pitch += (goalPitch - angle.pitch) * share;
      stage!.style.setProperty("--turn-yaw", angle.yaw.toFixed(3));
      stage!.style.setProperty("--turn-pitch", angle.pitch.toFixed(3));
      cull();
      frame = requestAnimationFrame(step);
    }

    // Draw only while the cloud is on screen.
    const watcher = new IntersectionObserver(function onChange([entry]) {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    watcher.observe(stage);
    stage.addEventListener("pointerdown", press);
    // On the window, so the view keeps turning while the pointer is over a button laid on top.
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerup", lift);
    window.addEventListener("pointercancel", lift);

    return function stop() {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener("resize", measure);
      stage.removeEventListener("pointerdown", press);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", lift);
    };
  }, []);

  function renderTile(tile: Tile, index: number) {
    const sizes = WIDE.has(tile.src) ? "(max-width: 700px) 55vw, 30vw" : "(max-width: 700px) 35vw, 18vw";
    const picture = <Image src={tile.src} alt="" fill loading="eager" sizes={sizes} draggable={false} />;

    if (!tile.href) {
      return (
        <div key={index} className={styles.tile} style={place(tile, index)} data-yaw={tile.yaw}>
          {picture}
        </div>
      );
    }

    // Left out of the tab order: these repeat the menu behind the logo, which keyboards and screen readers use.
    return (
      <Link key={index} className={`${styles.tile} ${styles.link}`} style={place(tile, index)} data-yaw={tile.yaw} href={tile.href} tabIndex={-1} draggable={false}>
        {picture}
        <span className={styles.tag}>{pageNames[tile.href]}</span>
      </Link>
    );
  }

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      <div className={styles.backdrop}>
        <Vinyl />
      </div>
      <div className={`${styles.layer} ${styles.far}`}>{FAR.map(renderTile)}</div>
      <div className={`${styles.layer} ${styles.near}`}>{NEAR.map(renderTile)}</div>
    </div>
  );
}
