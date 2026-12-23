"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Picture } from "@/components/Art/Picture";
import { CoupePortal, HeroPortal } from "@/components/Art/Illustrations";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { cx } from "@/lib/cx";
import { PHOTOS } from "@/lib/photos";
import styles from "./styles.module.css";

const INTERVAL_MS = 6000;

export function HeroSlider() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = [
    { href: "/whats-on", photo: PHOTOS.slideEvents, art: <HeroPortal className={styles.art} /> },
    { href: "/menu", photo: PHOTOS.slideDrinks, art: <CoupePortal className={styles.art} /> },
  ];

  useEffect(
    function autoAdvance() {
      // Visitors who ask for less motion get a slider that only moves when they press a button.
      if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const id = window.setTimeout(function next() {
        setActive((active + 1) % slides.length);
      }, INTERVAL_MS);
      return function stop() {
        window.clearTimeout(id);
      };
    },
    [active, paused, slides.length],
  );

  function step(delta: number) {
    setActive((active + delta + slides.length) % slides.length);
  }

  return (
    <section className={styles.slider} aria-roledescription="carousel">
      {slides.map(function renderSlide(slide, index) {
        const copy = t.home.slides[index];
        const hidden = index !== active;
        return (
          <div key={slide.href} className={cx(styles.slide, !hidden && styles.active)} aria-hidden={hidden} inert={hidden}>
            <div className={styles.media}>
              <Picture src={slide.photo} fallback={slide.art} sizes="100vw" priority={index === 0} />
            </div>
            <div className={cx(styles.copy, slide.photo && styles.overPhoto)}>
              <h2 className={styles.title}>{copy.title}</h2>
              <Link className="button button-light" href={slide.href}>{copy.cta}</Link>
            </div>
          </div>
        );
      })}
      <button type="button" className={cx(styles.arrow, styles.prev)} aria-label={t.home.prevSlide} onClick={function back() { step(-1); }}>‹</button>
      <button type="button" className={cx(styles.arrow, styles.next)} aria-label={t.home.nextSlide} onClick={function forward() { step(1); }}>›</button>
      <button type="button" className={styles.pause} aria-label={paused ? t.home.playSlides : t.home.pauseSlides} onClick={function toggle() { setPaused(!paused); }}>
        {paused ? "▶" : "❚❚"}
      </button>
    </section>
  );
}
