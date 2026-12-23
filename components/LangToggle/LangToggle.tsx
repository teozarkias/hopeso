"use client";

import { LANGS, type Lang } from "@/lib/content";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import styles from "./styles.module.css";

const LABELS: Record<Lang, string> = { el: "EL", en: "EN" };

/** Two-button language switch. Each design themes it through --toggle-* CSS variables. */
export function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div className={styles.toggle} role="group" aria-label={t.aria.language}>
      {LANGS.map(function renderOption(code) {
        return (
          <button
            key={code}
            type="button"
            className={styles.option}
            aria-pressed={lang === code}
            lang={code}
            onClick={function choose() {
              setLang(code);
            }}
          >
            {LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
