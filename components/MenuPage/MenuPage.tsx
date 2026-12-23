"use client";

import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { PageBanner } from "@/components/PageBanner/PageBanner";
import { pick } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { menu } from "@/lib/menu";
import { SITE } from "@/lib/site";
import styles from "./styles.module.css";

export function MenuPage() {
  const { t, lang } = useLang();

  return (
    <>
      <PageBanner title={t.menu.kicker} />
      <div className={styles.page}>
        {menu.map(function renderCategory(category) {
          return (
            <section
              key={category.id}
              id={category.id}
              className={styles.category}
            >
              <h2 className={styles.heading}>{pick(category.title, lang)}</h2>
              <ul className={styles.list}>
                {category.items.map(function renderItem(item) {
                  const name = pick(item.name, lang);
                  return (
                    <li key={name} className={styles.item}>
                      <div className={styles.row}>
                        <h3 className={styles.name}>{name}</h3>
                        <span className={styles.leader} />
                        <p className={styles.price}>
                          {formatPrice(item.price, lang)}
                        </p>
                      </div>
                      <p className={styles.description}>
                        {pick(item.description, lang)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <p className={styles.note}>
          {t.menu.atTheBar} {t.menu.note}
        </p>
        <a
          className="button"
          href={SITE.woltUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.menu.fullMenu}
        </a>
      </div>
    </>
  );
}
