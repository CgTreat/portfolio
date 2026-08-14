"use client";

import { focusItems, site } from "@/data/content";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <h2 className={`display ${styles.title}`}>
            I work with teams that need <span className="accent">clarity at scale.</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={0.08} className={styles.left}>
            <p className={styles.label}>Current focus</p>
            <Stagger className={styles.focus} delayChildren={0.07}>
              {focusItems.map((item) => (
                <StaggerItem key={item}>
                  <div className={styles.focusItem}>
                    <span className={styles.bullet} aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <a href={`mailto:${site.email}`} className={`${styles.email} cursor-grow`}>
              {site.email}
            </a>
            <p className={styles.location}>{site.location}</p>
          </Reveal>

          <Reveal delay={0.14} className={styles.right}>
            <Magnetic strength={0.18} className={styles.full}>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-solid ${styles.linkedin} cursor-grow`}
              >
                LinkedIn
              </a>
            </Magnetic>
            <Magnetic strength={0.18} className={styles.full}>
              <a href={`mailto:${site.email}`} className={`btn btn-outline ${styles.fullBtn} cursor-grow`}>
                Schedule a call
              </a>
            </Magnetic>
            <div className={styles.secondary}>
              <a href={`mailto:${site.email}`}>Email</a>
              <a href="#work">View projects</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
