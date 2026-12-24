"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { PageBanner } from "@/components/PageBanner/PageBanner";
import { barDate, dateParts, EVENTS } from "@/lib/events";
import { SITE } from "@/lib/site";
import styles from "./styles.module.css";

export function WhatsOnPage() {
  const { t, lang } = useLang();
  const [today, setToday] = useState<string | null>(null);
  // Pictures that failed to load. Their cards show the date poster, never a broken image.
  const [missing, setMissing] = useState<string[]>([]);

  // The visitor's clock is only read after the first render, so server and browser HTML match.
  useEffect(function readClock() {
    setToday(barDate(new Date()));
  }, []);

  const upcoming = today
    ? EVENTS.filter(function isNotOver(event) {
        return event.date >= today;
      })
    : EVENTS;

  return (
    <>
      <PageBanner title={t.events.kicker} />
      <div className={styles.page}>
        <div className={styles.intro}>
          <div className={styles.copy}>
            <h2 className={styles.heading}>{t.events.title}</h2>
            <p>{t.events.body}</p>
          </div>
          <a className="button" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">{t.events.cta}</a>
        </div>

        <h2 className={styles.week}>{t.events.thisWeek}</h2>
        {upcoming.length === 0 ? (
          <p>{t.events.none}</p>
        ) : (
          <ul className={styles.grid}>
            {upcoming.map(function renderEvent(event) {
              const { day, month, weekdayIndex } = dateParts(event.date);
              const photo = event.photo && !missing.includes(event.photo.src) ? event.photo : null;
              return (
                <li key={event.date + event.title} className={styles.card} data-tonight={event.date === today || undefined}>
                  <div className={styles.sleeve}>
                    <div className={styles.record} aria-hidden="true" />
                    <div className={styles.media}>
                      {photo ? (
                        <Image
                          className={photo.backdrop ? styles.whole : styles.photo}
                          src={photo.src}
                          alt={photo.alt[lang]}
                          fill
                          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 360px"
                          style={photo.backdrop ? { backgroundColor: photo.backdrop } : { objectPosition: photo.position }}
                          onError={function showPosterInstead() {
                            setMissing(function add(list) {
                              return list.includes(photo.src) ? list : [...list, photo.src];
                            });
                          }}
                        />
                      ) : (
                        // Decoration only: the same date is written as text under it.
                        <div className={styles.poster} aria-hidden="true">
                          <span>{day}.{month}</span>
                        </div>
                      )}
                      {event.date === today && <p className={styles.today}>{t.status.today}</p>}
                    </div>
                  </div>
                  <div className={styles.info}>
                    <p className={styles.when}>
                      <time dateTime={`${event.date}T${event.time}`}>
                        {t.visit.weekdays[weekdayIndex]} {day}.{month} · {event.time}
                      </time>
                    </p>
                    <h3 className={styles.name}>{event.title}</h3>
                    {event.series && <p>{event.series}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
