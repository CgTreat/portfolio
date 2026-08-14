"use client";

import { motion } from "framer-motion";
import { site } from "@/data/content";
import Magnetic from "@/components/Magnetic";
import AbstractBackground from "@/components/AbstractBackground";
import LiquidPortrait from "@/components/LiquidPortrait";
import SplitLink from "@/components/SplitLink";
import DisplayName from "@/components/DisplayName";
import styles from "./Hero.module.css";
import signal from "./HeroSignal.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const lastName = site.name.split(" ").slice(1).join(" ");

export default function Hero() {
  return (
    <>
      <section
        id="top"
        className={styles.hero}
        aria-label="Introduction"
        data-theme-panel="luxe"
      >
        <AbstractBackground />

        <div className={`container ${styles.grid}`}>
          <div className={styles.copy}>
            <motion.div
              className={styles.status}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className={styles.pulse} aria-hidden="true" />
              Available for select projects — 2026
            </motion.div>

            <motion.h1
              className={`display ${styles.title}`}
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease }}
            >
              <span className={styles.line}>{site.headline[0]}</span>
              <span className={`accent ${styles.line}`}>{site.headline[1]}</span>
            </motion.h1>

            <motion.p
              className={styles.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease }}
            >
              {site.role}
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
            >
              <Magnetic strength={0.22}>
                <a
                  href="#work"
                  className="btn btn-outline cursor-grow"
                  data-cursor="view"
                  data-cursor-label="Work"
                >
                  Explore work
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a href="#contact" className="btn btn-ghost cursor-grow">
                  Start a project
                </a>
              </Magnetic>
            </motion.div>

            <motion.dl
              className={styles.stats}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease }}
            >
              <div>
                <dt>12+</dt>
                <dd>Years directing</dd>
              </div>
              <div>
                <dt>40+</dt>
                <dd>Products shipped</dd>
              </div>
              <div>
                <dt>3</dt>
                <dd>Continents served</dd>
              </div>
            </motion.dl>
          </div>

          <motion.div
            className={styles.portraitWrap}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.frame}>
              <motion.div
                className={styles.portrait}
                initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                transition={{ duration: 1.35, delay: 0.4, ease }}
              >
                <LiquidPortrait
                  src={site.portrait}
                  alt={`${site.name} portrait`}
                  priority
                  sizes="(max-width: 900px) 78vw, 380px"
                />
              </motion.div>
              <motion.div
                className={styles.caption}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.15, ease }}
              >
                <span>{site.firstName}</span>
                <span>Creative Director</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <a href="#work" className={styles.scrollHint} aria-label="Scroll to work">
          <span>Scroll</span>
          <span className={styles.scrollLine} />
        </a>
      </section>

      <section
        className={signal.hero}
        aria-label="Introduction"
        data-theme-panel="signal"
      >
        <div className={signal.canvas} aria-hidden="true">
          <AbstractBackground />
          <div className={signal.canvasShade} />
        </div>

        <div className={`container ${signal.shell}`}>
          <div className={signal.content}>
            <motion.p
              className={signal.tagline}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
            >
              Quietly creative — I give life to ideas, between{" "}
              <em>motion, detail</em> and softness.
            </motion.p>

            <div className={signal.mid}>
              <div className={signal.centerBrand}>
                <DisplayName
                  firstName={site.firstName}
                  lastName={lastName}
                  className={signal.name}
                  firstClassName={signal.nameSans}
                  lastClassName={signal.nameAccent}
                  dotClassName={signal.dot}
                />
                <motion.p
                  className={signal.basically}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, ease }}
                >
                  Basically, I shape digital experiences.
                </motion.p>
              </div>

              <motion.div
                className={signal.portraitCard}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.35, ease }}
              >
                <motion.div
                  className={signal.portraitMask}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  transition={{ duration: 1.35, delay: 0.5, ease }}
                >
                  <LiquidPortrait
                    src={site.portrait}
                    alt={`${site.name} portrait`}
                    priority
                    sizes="(max-width: 900px) 70vw, 320px"
                  />
                </motion.div>
                <motion.span
                  className={signal.portraitLabel}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  Portrait / 2026
                </motion.span>
              </motion.div>
            </div>

            <motion.div
              className={signal.bar}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.55, ease }}
            >
              <div className={signal.barLine} />
              <div className={signal.barRow}>
                <span className={signal.version}>→ V2.0</span>
                <nav className={signal.barNav} aria-label="Hero links">
                  <SplitLink href="#work">Work</SplitLink>
                  <span aria-hidden="true">/</span>
                  <SplitLink href="#philosophy">Philosophy</SplitLink>
                  <span aria-hidden="true">/</span>
                  <SplitLink href="#contact">Contact</SplitLink>
                </nav>
                <Magnetic strength={0.16}>
                  <a
                    href="#contact"
                    className={signal.barCta}
                    data-cursor="view"
                    data-cursor-label="Hello"
                  >
                    Start a project
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
