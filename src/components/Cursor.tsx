"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Cursor.module.css";

type Mode = "default" | "hover" | "view" | "hidden";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -200, y: -200 });
  const dot = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });
  const trail = useRef({ x: -200, y: -200 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const resolveMode = (target: HTMLElement | null): { mode: Mode; label: string } => {
      if (!target) return { mode: "default", label: "" };
      if (target.closest("input, textarea, select, [data-cursor='hidden']")) {
        return { mode: "hidden", label: "" };
      }
      const view = target.closest("[data-cursor='view']");
      if (view) {
        return {
          mode: "view",
          label: view.getAttribute("data-cursor-label") || "View",
        };
      }
      if (target.closest("a, button, .cursor-grow, [role='button']")) {
        return { mode: "hover", label: "" };
      }
      return { mode: "default", label: "" };
    };

    const onOver = (e: MouseEvent) => {
      const next = resolveMode(e.target as HTMLElement | null);
      setMode(next.mode);
      setLabel(next.label);
    };

    const onLeave = () => {
      setMode("hidden");
    };

    const onEnter = () => {
      setMode("default");
    };

    const tick = () => {
      const m = mouse.current;

      dot.current.x += (m.x - dot.current.x) * 0.42;
      dot.current.y += (m.y - dot.current.y) * 0.42;

      ring.current.x += (m.x - ring.current.x) * 0.16;
      ring.current.y += (m.y - ring.current.y) * 0.16;

      trail.current.x += (m.x - trail.current.x) * 0.06;
      trail.current.y += (m.y - trail.current.y) * 0.06;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trail.current.x}px, ${trail.current.y}px, 0)`;
      }

      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={trailRef} className={styles.trail} aria-hidden="true" />
      <div
        ref={ringRef}
        className={`${styles.ring} ${styles[mode]}`}
        aria-hidden="true"
      >
        {mode === "view" && <span className={styles.label}>{label}</span>}
      </div>
      <div
        ref={dotRef}
        className={`${styles.dot} ${mode === "view" || mode === "hidden" ? styles.dotHidden : ""}`}
        aria-hidden="true"
      />
    </>
  );
}
