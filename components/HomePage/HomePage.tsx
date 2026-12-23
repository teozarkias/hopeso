"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { PhotoCloud } from "@/components/PhotoCloud/PhotoCloud";
import styles from "./styles.module.css";

/** The home page: the photo cloud filling the screen. The logo in the corner opens the menu. */
export function HomePage() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const cornerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/whats-on", label: t.nav.events },
  ];

  // While the menu is open, Escape or a press anywhere else closes it.
  useEffect(
    function closeFromOutside() {
      if (!open) return;

      function closeOnEscape(event: KeyboardEvent) {
        if (event.key !== "Escape") return;
        setOpen(false);
        logoRef.current?.focus();
      }

      function closeOnOutsidePress(event: PointerEvent) {
        if (!cornerRef.current?.contains(event.target as Node)) setOpen(false);
      }

      window.addEventListener("keydown", closeOnEscape);
      window.addEventListener("pointerdown", closeOnOutsidePress);
      return function stopListening() {
        window.removeEventListener("keydown", closeOnEscape);
        window.removeEventListener("pointerdown", closeOnOutsidePress);
      };
    },
    [open],
  );

  function toggle() {
    setOpen(function flip(wasOpen) {
      return !wasOpen;
    });
  }

  return (
    <div className={styles.home}>
      <h1 className={styles.srOnly}>Hope So · {t.hero.location}</h1>
      <PhotoCloud />
      <div ref={cornerRef} className={styles.corner}>
        <button ref={logoRef} type="button" className={styles.brand} onClick={toggle} aria-expanded={open} aria-controls="home-menu" aria-label={t.aria.mainNav}>
          <Image className={styles.logo} src="/hopeso-logo.png" alt="" width={72} height={72} preload />
        </button>
        {/* hidden rather than removed: the links stay in the page for search engines */}
        <nav id="home-menu" className={styles.bar} aria-label={t.aria.mainNav} hidden={!open}>
          {links.map(function renderLink(link) {
            return (
              <Link key={link.href} className={styles.barLink} href={link.href}>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
