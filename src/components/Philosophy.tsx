"use client";

import { philosophyIntro, philosophyPoints } from "@/data/content";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section id="philosophy" className={`section ${styles.section}`}>
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.left}>
          <h2 className={`display ${styles.title}`}>
            From chaos <span className="accent">to clarity</span>
          </h2>
          <p className={styles.intro}>{philosophyIntro}</p>
        </Reveal>

        <Stagger className={styles.cards} delayChildren={0.1}>
          {philosophyPoints.map((point, i) => (
            <StaggerItem key={point.title}>
              <article className={styles.card}>
                <span className={styles.marker} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
