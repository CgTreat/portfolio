"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Mission.module.css";
import { site } from "@/data/content";

export default function Mission() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [started, setStarted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  const characters = useMemo(() => Array.from(site.mission), []);
  const words = useMemo(() => site.mission.split(" "), []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStarted(true);
      setVisibleCount(characters.length);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [characters.length]);

  useEffect(() => {
    if (!started || visibleCount >= characters.length) return;

    const char = characters[visibleCount];
    const delay =
      char === " " ? 16 : char === "," || char === "." || char === "—" ? 65 : 26;

    const timer = window.setTimeout(() => {
      setVisibleCount((count) => count + 1);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [started, visibleCount, characters]);

  let globalIndex = 0;

  return (
    <section className={styles.mission} aria-label="Mission">
      <div className="container">
        <p
          ref={ref}
          className={`${styles.text} ${started ? styles.typing : styles.idle}`}
          aria-label={site.mission}
        >
          <span aria-hidden="true" className={styles.stream}>
            {words.map((word, wordIndex) => {
              const chars = Array.from(word);
              const start = globalIndex;
              globalIndex += chars.length + (wordIndex < words.length - 1 ? 1 : 0);

              return (
                <span key={`${word}-${wordIndex}`} className={styles.word}>
                  {chars.map((char, charIndex) => {
                    const index = start + charIndex;
                    return (
                      <span
                        key={`${word}-${charIndex}`}
                        className={`${styles.char} ${
                          index < visibleCount ? styles.charVisible : ""
                        }`}
                      >
                        {char}
                      </span>
                    );
                  })}
                  {wordIndex < words.length - 1 && (
                    <span
                      className={`${styles.char} ${styles.space} ${
                        start + chars.length < visibleCount ? styles.charVisible : ""
                      }`}
                    >
                      {"\u00A0"}
                    </span>
                  )}
                </span>
              );
            })}
            {started && visibleCount < characters.length && (
              <span className={styles.caret} />
            )}
          </span>
        </p>
      </div>
    </section>
  );
}
