"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { philosophyPoints, projects, site } from "@/data/content";
import SplitLink from "@/components/SplitLink";
import BlurText from "@/components/studio/BlurText";
import ContactGraphic from "@/components/studio/ContactGraphic";
import Spotlight from "@/components/studio/Spotlight";
import styles from "./Studio.module.css";

const ease = [0.16, 1, 0.3, 1] as const;
const lastName = site.name.split(" ").slice(1).join(" ");
const view = { once: true, amount: 0.28, margin: "0px 0px -8% 0px" } as const;

function SectionMark({ label }: { label: string }) {
  return (
    <motion.div
      className={styles.sectionMark}
      initial="hidden"
      whileInView="show"
      viewport={view}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
      }}
    >
      <motion.span
        className={styles.kicker}
        variants={{
          hidden: { opacity: 0, y: 10 },
          show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
        }}
      >
        {label}
      </motion.span>
      <motion.span
        className={styles.sectionLine}
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.9, ease } },
        }}
      />
    </motion.div>
  );
}

function AboutPhoto() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const blur = useTransform(scrollYProgress, [0, 0.22, 0.48], [14, 0, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.9, 1], [0.25, 1, 1, 0.95]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <div ref={wrapRef} className={styles.aboutPhotoWrap} aria-hidden="true">
      <motion.div className={styles.aboutPhotoInner} style={{ y, opacity, filter }}>
        <Image
          src={site.portrait}
          alt=""
          fill
          sizes="(max-width: 900px) 90vw, 60vw"
          className={styles.aboutPhoto}
        />
        <div className={styles.aboutPhotoStreak} />
      </motion.div>
      <div className={styles.aboutPhotoTint} />
      <div className={styles.aboutPhotoGlow} />
    </div>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 18 });
  const sy = useSpring(y, { stiffness: 120, damping: 18 });

  function onMove(e: React.MouseEvent) {
    x.set(e.clientX);
    y.set(e.clientY);
  }

  return (
    <motion.div
      className={styles.project}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.75, delay: index * 0.06, ease }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={onMove}
    >
      <Link
        href={`/work/${project.slug}`}
        className={styles.projectLink}
        data-cursor="view"
        data-cursor-label="See"
      >
        <span className={styles.projectIndex}>{String(index + 1).padStart(2, "0")}</span>
        <h3 className={styles.projectTitle}>
          <span>{project.title}</span>
        </h3>
        <span className={styles.projectMeta}>
          {project.category} · {project.year}
        </span>
      </Link>

      <motion.div
        className={styles.projectPreview}
        style={{ left: sx, top: sy }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.92, rotate: hover ? -2 : 0 }}
        transition={{ duration: 0.4, ease }}
        aria-hidden="true"
      >
        <Image src={project.image} alt="" fill sizes="320px" className={styles.previewImage} />
      </motion.div>
    </motion.div>
  );
}

function StudioFooter() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.2, 0.9, 1]);
  const firstChars = Array.from(site.firstName);
  const lastChars = Array.from(lastName);

  return (
    <motion.footer ref={ref} className={styles.footer} style={{ y, opacity }}>
      <motion.div
        className={styles.footerLine}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, ease }}
      />

      <a href="#top" className={styles.footerName} aria-label={`${site.name}. Back to top`}>
        <span className={styles.footerWord} aria-hidden="true">
          {firstChars.map((char, i) => (
            <motion.span
              key={`f-${i}`}
              className={styles.footerChar}
              initial={{ y: "115%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.75, delay: 0.08 + i * 0.028, ease }}
            >
              {char}
            </motion.span>
          ))}
        </span>
        <span className={`${styles.footerWord} ${styles.footerLast}`} aria-hidden="true">
          {lastChars.map((char, i) => (
            <motion.span
              key={`l-${i}`}
              className={styles.footerChar}
              initial={{ y: "115%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: 0.75,
                delay: 0.18 + firstChars.length * 0.02 + i * 0.028,
                ease,
              }}
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            className={styles.footerChar}
            initial={{ y: "115%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.7,
              delay: 0.28 + (firstChars.length + lastChars.length) * 0.02,
              ease,
            }}
          >
            .
          </motion.span>
        </span>
      </a>

      <motion.div
        className={styles.footerMeta}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, delay: 0.45, ease }}
      >
        <span>© {new Date().getFullYear()}</span>
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href="#top">Top</a>
      </motion.div>
    </motion.footer>
  );
}

export default function StudioHome() {
  return (
    <div className={styles.root} data-theme-panel="aura">
      <Spotlight />

      <section id="info" className={styles.about}>
        <span className={styles.aboutSideLabel} aria-hidden="true">
          About
        </span>

        <div className={styles.aboutStage}>
          <AboutPhoto />

          <div className={styles.aboutContent}>
            <span className={styles.aboutIndex}>(23)</span>

            <BlurText
              as="h2"
              className={styles.aboutTitle}
              accentWords={["Art Director,", "inevitable at scale."]}
              lines={[
                "A creative director operating",
                "under the title Art Director,",
                "sixteen years making quality",
                "inevitable at scale.",
              ]}
            />

            <div className={styles.aboutBodyBlock}>
              <p className={styles.aboutInfoLabel}>INFO</p>
              <a href="#contact" className={styles.textLink}>
                Start a project →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className={styles.work}>
        <SectionMark label="Selected work" />
        <BlurText
          className={styles.workLede}
          accentWords={["precision"]}
          lines={[
            "Each project is a chance to learn,",
            "experiment and push limits —",
            "with precision.",
          ]}
        />

        <div className={styles.projectList}>
          {projects.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className={styles.beliefs} aria-label="Philosophy">
        <SectionMark label="Philosophy" />
        <ul className={styles.beliefList}>
          {philosophyPoints.map((point, i) => (
            <motion.li
              key={point.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.75, delay: i * 0.1, ease }}
            >
              <span className={styles.beliefIndex}>0{i + 1}</span>
              <div>
                <BlurText as="h3" lines={[point.title]} />
                <BlurText lines={[point.body]} />
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      <section id="contact" className={styles.contact}>
        <ContactGraphic />
        <div className={styles.contactInner}>
          <SectionMark label="Contact" />
          <BlurText
            as="h2"
            className={styles.contactTitle}
            accentWords={["worldwide"]}
            lines={[
              "Available for select",
              "projects — worldwide.",
            ]}
          />
          <motion.a
            href={`mailto:${site.email}`}
            className={styles.contactMail}
            data-cursor="view"
            data-cursor-label="Mail"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            {site.email}
          </motion.a>
          <motion.div
            className={styles.contactLinks}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={view}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <SplitLink href={site.linkedin}>LinkedIn</SplitLink>
            <span>/</span>
            <SplitLink href="#work">Work</SplitLink>
          </motion.div>
        </div>
      </section>

      <StudioFooter />
    </div>
  );
}
