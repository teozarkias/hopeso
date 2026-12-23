"use client";

import { HoursList } from "@/components/HoursList/HoursList";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { DIRECTIONS_URL, SITE } from "@/lib/site";
import styles from "./styles.module.css";

export function ContactPage() {
  const { t } = useLang();

  return (
    <>
      <div className="banner">
        <h1 className="display">{t.contactPage.title}</h1>
      </div>
      <div className={styles.page}>
        <div className={styles.copy}>
          <p>{t.contactPage.lead}</p>
          <address className={styles.address}>
            {t.visit.addressLines[0]}
            <br />
            {t.visit.addressLines[1]}
          </address>
          <div className={styles.buttons}>
            <a className="button" href={SITE.phoneHref}>{t.visit.call}</a>
            <a className="button" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">{t.contactPage.message}</a>
            <a className="button" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">{t.visit.directions}</a>
          </div>
        </div>
        <section>
          <h2 className={styles.heading}>{t.visit.hoursTitle}</h2>
          <HoursList />
          <p className={styles.note}>{t.visit.holidays}</p>
        </section>
      </div>
    </>
  );
}
