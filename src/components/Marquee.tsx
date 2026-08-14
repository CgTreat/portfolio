"use client";

import styles from "./Marquee.module.css";

const items = [
  "UI / UX Design",
  "Strategic Art Direction",
  "Creative Direction",
  "Design Systems",
  "Brand Experience",
  "Product Leadership",
];

export default function Marquee() {
  const row = [...items, ...items];

  return (
    <section className={styles.marquee} aria-label="Capabilities">
      <div className={styles.track}>
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className={styles.item}>
            {item}
            <span className={styles.sep} aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}
