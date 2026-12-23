"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { gallery } from "@/lib/gallery";
import styles from "./styles.module.css";

type LightboxProps = {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

/** A swipe shorter than this is treated as a tap. */
const SWIPE_DISTANCE = 50;

/**
 * Full-screen view of one photo, built on the native <dialog> element.
 * showModal() already traps focus, closes on Escape and returns focus to the
 * thumbnail afterwards, so none of that has to be written (or debugged) here.
 */
export function Lightbox({ index, onChange, onClose }: LightboxProps) {
  const { t, lang } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const photo = gallery[index];

  useEffect(function openAsModal() {
    const dialog = dialogRef.current;
    // Strict mode runs effects twice in development, and showModal() throws on an open dialog.
    if (dialog && !dialog.open) dialog.showModal();
    // The page behind a modal dialog can still scroll, so lock it while open.
    document.body.style.overflow = "hidden";
    return function unlockScroll() {
      document.body.style.overflow = "";
    };
  }, []);

  // Closing through the element (not by unmounting) is what hands focus back to the thumbnail.
  // It fires the dialog's "close" event, which then tells the parent.
  function close() {
    dialogRef.current?.close();
  }

  function step(direction: 1 | -1) {
    // Adding the length before the modulo keeps the result positive when going back from 0.
    onChange((index + direction + gallery.length) % gallery.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  function handleBackdropClick(event: MouseEvent<HTMLElement>) {
    // Only a click on the empty area closes; clicks on the photo or buttons do not.
    if (event.target === event.currentTarget) close();
  }

  function handleTouchStart(event: TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return;
    const moved = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(moved) >= SWIPE_DISTANCE) step(moved < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={photo.alt[lang]}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.stage} onClick={handleBackdropClick}>
        <Image
          key={photo.src}
          className={styles.large}
          src={photo.src}
          alt={photo.alt[lang]}
          width={photo.width}
          height={photo.height}
          sizes="100vw"
          loading="eager"
        />
      </div>
      <div className={styles.bar}>
        <button type="button" className={styles.control} onClick={() => step(-1)} aria-label={t.gallery.prev}>←</button>
        <p className={styles.caption} aria-live="polite">
          {photo.alt[lang]} <span className={styles.count}>{index + 1} / {gallery.length}</span>
        </p>
        <button type="button" className={styles.control} onClick={() => step(1)} aria-label={t.gallery.next}>→</button>
      </div>
      <button type="button" className={styles.close} onClick={close} aria-label={t.gallery.close}>×</button>
    </dialog>
  );
}
