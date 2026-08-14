"use client";

import { useEffect, useState } from "react";
import { useTheme, type ThemeId } from "@/context/ThemeContext";
import styles from "./ThemeSwitcher.module.css";

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function choose(next: ThemeId) {
    if (next === theme) {
      setOpen(false);
      return;
    }
    setFlash(true);
    window.setTimeout(() => {
      setTheme(next);
      setOpen(false);
      window.setTimeout(() => setFlash(false), 420);
    }, 180);
  }

  return (
    <>
      <div className={`${styles.flash} ${flash ? styles.flashOn : ""}`} aria-hidden="true" />
      <div className={styles.wrap} data-cursor="hidden">
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={open}
          aria-label="Switch design option"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.triggerLabel}>
            {themes.find((t) => t.id === theme)?.label}
          </span>
        </button>

        {open && (
          <div className={styles.panel} role="listbox" aria-label="Design options">
            {themes.map((option) => (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={theme === option.id}
                className={`${styles.option} ${theme === option.id ? styles.active : ""}`}
                onClick={() => choose(option.id as ThemeId)}
              >
                <span className={styles.optionLabel}>{option.label}</span>
                <span className={styles.optionBlurb}>{option.blurb}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
