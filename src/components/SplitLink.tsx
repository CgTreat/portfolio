"use client";

import styles from "./SplitLink.module.css";

type Props = {
  href: string;
  children: string;
  className?: string;
  onClick?: () => void;
};

export default function SplitLink({ href, children, className, onClick }: Props) {
  const chars = Array.from(children);

  return (
    <a href={href} className={`${styles.link} ${className || ""}`} onClick={onClick}>
      <span className={styles.row} aria-hidden="true">
        {chars.map((char, i) => (
          <span key={`a-${i}`} className={styles.char} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.top}>{char === " " ? "\u00A0" : char}</span>
            <span className={styles.bot}>{char === " " ? "\u00A0" : char}</span>
          </span>
        ))}
      </span>
      <span className={styles.sr}>{children}</span>
    </a>
  );
}
