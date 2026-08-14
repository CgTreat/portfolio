"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/data/content";
import { ease, viewportOnce } from "@/lib/motion";
import Reveal from "@/components/Reveal";
import styles from "./Work.module.css";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const springX = useSpring(mx, { stiffness: 120, damping: 20 });
  const springY = useSpring(my, { stiffness: 120, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${springX}% ${springY}%, rgba(var(--accent-rgb), 0.18), transparent 45%)`;

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, delay: index * 0.06, ease }}
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
    >
      <motion.div className={styles.glow} style={{ background: glow }} aria-hidden="true" />
      <Link
        href={`/work/${project.slug}`}
        className={styles.link}
        data-cursor="view"
        data-cursor-label="See"
      >
        <div className={styles.media}>
          <Image
            src={project.image}
            alt={`${project.title} project visual`}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className={styles.image}
          />
          <div className={styles.shade} />
          <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className={styles.body}>
          <div className={styles.top}>
            <h3>{project.title}</h3>
            <p className={styles.summary}>{project.summary}</p>
          </div>

          <div className={styles.reveal}>
            <div className={styles.meta}>
              <div>
                <span className={styles.metaLabel}>Focus</span>
                <span className={styles.metaValue}>{project.category}</span>
              </div>
              <div>
                <span className={styles.metaLabel}>Year</span>
                <span className={styles.metaValue}>{project.year}</span>
              </div>
              <div>
                <span className={styles.metaLabel}>Role</span>
                <span className={styles.metaValue}>{project.role}</span>
              </div>
            </div>
            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className={`section ${styles.section}`}>
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={`display ${styles.title}`}>
            Work that held <span className="accent">at scale</span>
          </h2>
          <p className={styles.lede}>
            Selected product systems, brand worlds, and campaign direction — built for teams that
            need clarity when complexity grows.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
