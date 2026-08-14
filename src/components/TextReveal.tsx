"use client";

import { motion } from "framer-motion";
import styles from "./TextReveal.module.css";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.028,
}: Props) {
  const chars = Array.from(text);

  return (
    <span className={`${styles.wrap} ${className ?? ""}`} aria-label={text}>
      <span aria-hidden="true" className={styles.inner}>
        {chars.map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            className={styles.char}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.85, delay: delay + i * stagger, ease }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
