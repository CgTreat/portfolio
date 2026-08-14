"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks, site } from "@/data/content";
import Magnetic from "@/components/Magnetic";
import styles from "./Footer.module.css";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Footer() {
  const year = new Date().getFullYear();
  const chars = Array.from(site.firstName);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <motion.p
          className={styles.kicker}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.65, ease }}
        >
          Let&apos;s make something inevitable
        </motion.p>
        <Magnetic strength={0.08}>
          <a
            href={`mailto:${site.email}`}
            className={`display ${styles.giant} cursor-grow`}
            aria-label={site.firstName}
          >
            <span className={styles.giantTrack} aria-hidden="true">
              {chars.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  className={styles.giantChar}
                  initial={{ y: "110%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: 0.08 + i * 0.035, ease }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                className={`accent ${styles.giantChar}`}
                initial={{ y: "110%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.12 + chars.length * 0.035, ease }}
              >
                .
              </motion.span>
            </span>
          </a>
        </Magnetic>
      </div>

      <motion.div
        className={`container ${styles.bottom}`}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.15, ease }}
      >
        <Link href="/#top" className={styles.brand}>
          {site.name}
          <span className={styles.dot} aria-hidden="true" />
        </Link>

        <nav className={styles.nav} aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="cursor-grow">
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.meta}>
          <a href={`mailto:${site.email}`} className="cursor-grow">
            {site.email}
          </a>
          <p>© {year}</p>
        </div>
      </motion.div>
    </footer>
  );
}
