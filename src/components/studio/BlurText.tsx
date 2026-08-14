"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import styles from "./BlurText.module.css";

function Line({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 48%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [0.08, 0.95, 1]);
  const blur = useTransform(scrollYProgress, [0, 0.85, 1], [14, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;

  return (
    <span className={`${styles.line} ${className ?? ""}`}>
      <motion.span ref={ref} className={styles.lineInner} style={{ opacity, filter, y }}>
        {text}
      </motion.span>
    </span>
  );
}

type Props = {
  lines: string[];
  className?: string;
  as?: "p" | "h2" | "h3" | "div";
  accentWords?: string[];
};

export default function BlurText({
  lines,
  className,
  as = "p",
  accentWords = [],
}: Props) {
  const Tag = as;

  return (
    <Tag className={`${styles.wrap} ${className ?? ""}`}>
      {lines.map((line, i) => {
        const accent = accentWords.some(
          (w) => line.toLowerCase().trim() === w.toLowerCase().trim()
            || line.toLowerCase().includes(w.toLowerCase()),
        );
        return (
          <Line
            key={`${i}-${line.slice(0, 12)}`}
            text={line}
            className={accent ? styles.accentLine : undefined}
          />
        );
      })}
    </Tag>
  );
}
