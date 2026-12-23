"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LangToggle } from "@/components/LangToggle/LangToggle";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { DIRECTIONS_URL, SITE, TAGLINE } from "@/lib/site";
import styles from "./styles.module.css";

/** Sticky header and footer shared by every page except the home page. */
export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const pathname = usePathname();
  const links = [
    { href: "/menu", label: t.nav.menu },
    { href: "/whats-on", label: t.nav.events },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.contactPage.title },
  ];

  // The home page is a full screen of photos with its own buttons.
  if (pathname === "/") return <main>{children}</main>;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label={t.aria.home}>
          <Image className={styles.logo} src="/hopeso-logo.png" alt="" width={64} height={64} priority />
          <span className={styles.wordmark}>hope so</span>
        </Link>
        <nav className={styles.nav} aria-label={t.aria.mainNav}>
          {links.map(function renderLink(link) {
            return (
              <Link key={link.href} href={link.href} className={styles.navLink} aria-current={pathname === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className={styles.actions}>
          <LangToggle />
          <a className={styles.phone} href={SITE.phoneHref} aria-label={t.visit.call}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.800 21.100 2.900 13.200 2.900 3.800c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.700.1.4 0 .8-.2 1.100z" />
            </svg>
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Image className={styles.footerLogo} src="/hopeso-logo.png" alt="Hope So" width={96} height={96} />
          <div className={styles.footerText}>
            <p className={styles.tagline}>{TAGLINE.join(" ")}</p>
            <p>{t.visit.addressLines.join(", ")} · {SITE.phoneDisplay}</p>
          </div>
          <div className={styles.socials}>
            <a className={styles.social} href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className={styles.social} href={SITE.woltUrl} target="_blank" rel="noopener noreferrer">Wolt</a>
            <a className={styles.social} href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">Maps</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
