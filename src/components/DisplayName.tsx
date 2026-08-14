"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import styles from "./DisplayName.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

function Letter({
  char,
  index,
  delay,
  stagger,
  mouseX,
  mouseY,
  containerRef,
}: {
  char: string;
  index: number;
  delay: number;
  stagger: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const offsetX = useTransform([mouseX, mouseY], ([mx, my]) => {
    const node = ref.current;
    const box = containerRef.current;
    if (!node || !box || typeof mx !== "number" || typeof my !== "number") return 0;
    if (mx < 0) return 0;
    const rect = node.getBoundingClientRect();
    const parent = box.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - parent.left;
    const cy = rect.top + rect.height / 2 - parent.top;
    const dx = mx - cx;
    const dy = my - cy;
    const dist = Math.hypot(dx, dy);
    const influence = Math.max(0, 1 - dist / 150);
    return (dx / 150) * influence * 7;
  });

  const offsetY = useTransform([mouseX, mouseY], ([mx, my]) => {
    const node = ref.current;
    const box = containerRef.current;
    if (!node || !box || typeof mx !== "number" || typeof my !== "number") return 0;
    if (mx < 0) return 0;
    const rect = node.getBoundingClientRect();
    const parent = box.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - parent.left;
    const cy = rect.top + rect.height / 2 - parent.top;
    const dx = mx - cx;
    const dy = my - cy;
    const dist = Math.hypot(dx, dy);
    const influence = Math.max(0, 1 - dist / 150);
    return -influence * 11 + (dy / 150) * influence * 4;
  });

  const x = useSpring(offsetX, { stiffness: 240, damping: 20, mass: 0.28 });
  const y = useSpring(offsetY, { stiffness: 240, damping: 20, mass: 0.28 });

  return (
    <motion.span
      className={styles.charSlot}
      initial={{ y: "0.75em", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: delay + index * stagger, ease }}
    >
      <motion.span ref={ref} className={styles.char} style={{ x, y }}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </motion.span>
  );
}

function Word({
  text,
  className,
  delay,
  stagger,
  mouseX,
  mouseY,
  containerRef,
  startIndex,
}: {
  text: string;
  className?: string;
  delay: number;
  stagger: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  containerRef: React.RefObject<HTMLElement | null>;
  startIndex: number;
}) {
  return (
    <span className={`${styles.word} ${className ?? ""}`} aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <Letter
          key={`${char}-${startIndex + i}`}
          char={char}
          index={startIndex + i}
          delay={delay}
          stagger={stagger}
          mouseX={mouseX}
          mouseY={mouseY}
          containerRef={containerRef}
        />
      ))}
    </span>
  );
}

type Props = {
  firstName: string;
  lastName: string;
  className?: string;
  firstClassName?: string;
  lastClassName?: string;
  dotClassName?: string;
};

export default function DisplayName({
  firstName,
  lastName,
  className,
  firstClassName,
  lastClassName,
  dotClassName,
}: Props) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const mouseX = useMotionValue(-1);
  const mouseY = useMotionValue(-1);

  function onMove(e: React.MouseEvent<HTMLHeadingElement>) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function onLeave() {
    mouseX.set(-1);
    mouseY.set(-1);
  }

  return (
    <h1
      ref={containerRef}
      className={`${styles.name} ${className ?? ""}`}
      aria-label={`${firstName} ${lastName}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span className={styles.shimmer} aria-hidden="true" />
      <Word
        text={firstName}
        className={firstClassName}
        delay={0.12}
        stagger={0.034}
        mouseX={mouseX}
        mouseY={mouseY}
        containerRef={containerRef}
        startIndex={0}
      />
      <span className={styles.lastRow}>
        <Word
          text={lastName}
          className={`${styles.last} ${lastClassName ?? ""}`}
          delay={0.28}
          stagger={0.03}
          mouseX={mouseX}
          mouseY={mouseY}
          containerRef={containerRef}
          startIndex={firstName.length + 1}
        />
        <motion.span
          className={`${styles.dot} ${dotClassName ?? ""}`}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.9, ease }}
        >
          .
        </motion.span>
      </span>
    </h1>
  );
}
