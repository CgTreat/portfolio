"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/content";
import AbstractBackground from "@/components/AbstractBackground";
import SplitLink from "@/components/SplitLink";
import styles from "./Spotlight.module.css";

const ease = [0.16, 1, 0.3, 1] as const;
const lastName = site.name.split(" ").slice(1).join(" ");

export default function Spotlight() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const tagOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const barOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const basicallyOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const firstX = useTransform(scrollYProgress, [0.08, 0.42], ["0vw", "-48vw"]);
  const lastX = useTransform(scrollYProgress, [0.08, 0.42], ["0vw", "48vw"]);
  const nameOpacity = useTransform(scrollYProgress, [0.08, 0.38, 0.48], [1, 1, 0]);

  const boxScale = useTransform(scrollYProgress, [0.12, 0.48], [0.04, 1]);
  const boxRadius = useTransform(scrollYProgress, [0.12, 0.45], [28, 0]);
  const boxOpacity = useTransform(scrollYProgress, [0.1, 0.16, 0.72, 0.9], [0, 1, 1, 0.35]);
  const boxY = useTransform(scrollYProgress, [0.55, 1], ["0vh", "-28vh"]);
  const overlayOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0, 0.55]);
  const bgDim = useTransform(scrollYProgress, [0.15, 0.4], [1, 0.35]);

  return (
    <section ref={ref} id="top" className={styles.track} aria-label="Introduction">
      <div className={styles.sticky}>
        <motion.div className={styles.bg} style={{ opacity: bgDim }} aria-hidden="true">
          <AbstractBackground />
          <div className={styles.shade} />
        </motion.div>

        <motion.div className={styles.revealBox} style={{ scale: boxScale, borderRadius: boxRadius, opacity: boxOpacity, y: boxY }}>
          <Image
            src={site.portrait}
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.revealImage}
          />
          <div className={styles.revealShade} />
          <motion.div className={styles.revealOverlay} style={{ opacity: overlayOpacity }} />
        </motion.div>

        <div className={styles.content}>
          <motion.p className={styles.tagline} style={{ opacity: tagOpacity }}>
            Quietly creative — I give life to ideas, between <em>motion, detail</em> and softness.
          </motion.p>

          <div className={styles.mid}>
            <motion.h1 className={styles.name} style={{ opacity: nameOpacity }} aria-label={site.name}>
              <motion.span className={styles.first} style={{ x: firstX }}>
                {site.firstName}
              </motion.span>
              <motion.span className={styles.last} style={{ x: lastX }}>
                {lastName}
                <span className={styles.dot}>.</span>
              </motion.span>
            </motion.h1>
            <motion.p className={styles.basically} style={{ opacity: basicallyOpacity }}>
              Basically, I shape digital experiences.
            </motion.p>
          </div>

          <motion.div className={styles.bar} style={{ opacity: barOpacity }}>
            <div className={styles.barLine} />
            <div className={styles.barRow}>
              <span className={styles.version}>→ V1.0</span>
              <nav className={styles.barNav} aria-label="Primary">
                <SplitLink href={`mailto:${site.email}`}>Email</SplitLink>
                <span>/</span>
                <SplitLink href={site.linkedin}>LinkedIn</SplitLink>
                <span>/</span>
                <SplitLink href="#work">Work</SplitLink>
                <span>/</span>
                <SplitLink href="#info">Info</SplitLink>
              </nav>
              <a href="#contact" className={styles.barCta}>
                Contact
              </a>
            </div>
          </motion.div>
        </div>

        <motion.p
          className={styles.scrollCue}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease }}
          style={{ opacity: tagOpacity }}
        >
          Scroll
        </motion.p>
      </div>
    </section>
  );
}
