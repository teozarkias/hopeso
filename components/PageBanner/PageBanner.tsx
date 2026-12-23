import { SpinRecord } from "@/components/SpinRecord/SpinRecord";
import styles from "./styles.module.css";

/** The title banner of the menu, events and gallery pages, with the record to spin. */
export function PageBanner({ title }: { title: string }) {
  return (
    <div className="banner banner-live">
      <div className={styles.row}>
        <h1 className="display">{title}</h1>
        <SpinRecord />
      </div>
    </div>
  );
}
