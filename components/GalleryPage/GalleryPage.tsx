"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { PageBanner } from "@/components/PageBanner/PageBanner";
import { gallery } from "@/lib/gallery";
import { SITE } from "@/lib/site";
import { Lightbox } from "./Lightbox";
import styles from "./styles.module.css";

export function GalleryPage() {
  const { t, lang } = useLang();
  // Index of the photo open in the lightbox; null means the lightbox is closed.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function closeLightbox() {
    setOpenIndex(null);
  }

  return (
    <>
      <PageBanner title={t.gallery.title} />
      <div className={styles.page}>
        <p className={styles.lead}>{t.gallery.lead}</p>

        <ul className={styles.grid}>
          {gallery.map(function renderPhoto(photo, index) {
            const isFirst = index === 0;
            return (
              <li key={photo.src} className={styles.tile}>
                <button type="button" className={styles.open} onClick={() => setOpenIndex(index)} aria-haspopup="dialog">
                  <Image
                    className={styles.photo}
                    src={photo.src}
                    alt={photo.alt[lang]}
                    fill
                    sizes={isFirst ? "(max-width: 760px) 100vw, 640px" : "(max-width: 760px) 50vw, 320px"}
                    loading={isFirst ? "eager" : "lazy"}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <a className="button" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">{t.gallery.more}</a>
      </div>

      {openIndex !== null && <Lightbox index={openIndex} onChange={setOpenIndex} onClose={closeLightbox} />}
    </>
  );
}
