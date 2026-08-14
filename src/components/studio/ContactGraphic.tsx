"use client";

import styles from "./ContactGraphic.module.css";

export default function ContactGraphic() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.orb} />
      <div className={`${styles.ring} ${styles.ringA}`} />
      <div className={`${styles.ring} ${styles.ringB}`} />
      <div className={`${styles.ring} ${styles.ringC}`} />
      <svg className={styles.lines} viewBox="0 0 400 400" fill="none">
        <g className={styles.spinSlow}>
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 10" />
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 8" />
        </g>
        <g className={styles.spinFast}>
          <path
            d="M200 40 L220 180 L360 200 L220 220 L200 360 L180 220 L40 200 L180 180 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </g>
        <circle className={styles.pulseDot} cx="200" cy="50" r="3.5" fill="currentColor" />
        <circle className={styles.pulseDotB} cx="340" cy="200" r="2.5" fill="currentColor" />
        <circle className={styles.pulseDotC} cx="200" cy="340" r="2.5" fill="currentColor" />
      </svg>
      <div className={styles.grid} />
    </div>
  );
}
