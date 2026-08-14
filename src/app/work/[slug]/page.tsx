import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects, site } from "@/data/content";
import styles from "./case.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${site.name}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Nav />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.eyebrow}>
              {project.client} · {project.year}
            </p>
            <h1 className={`display ${styles.title}`}>
              {project.title}
            </h1>
            <p className={styles.category}>{project.category}</p>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={project.image}
              alt={`${project.title} cover`}
              fill
              priority
              sizes="100vw"
              className={styles.heroImage}
            />
          </div>
        </header>

        <section className={`section ${styles.overview}`}>
          <div className={`container ${styles.overviewGrid}`}>
            <p className={styles.summary}>{project.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>{project.services.join(" · ")}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.narrative}>
          <div className="container">
            <article className={styles.block}>
              <h2>The challenge</h2>
              <p>{project.challenge}</p>
            </article>
            <article className={styles.block}>
              <h2>The approach</h2>
              <p>{project.approach}</p>
            </article>
            <article className={styles.block}>
              <h2>The outcome</h2>
              <p>{project.outcome}</p>
            </article>
          </div>
        </section>

        <section className={styles.metrics}>
          <div className={`container ${styles.metricsGrid}`}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <p className={styles.metricValue}>{metric.value}</p>
                <p className={styles.metricLabel}>{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.next}>
          <div className="container">
            <p className={styles.nextLabel}>Next project</p>
            <Link href={`/work/${next.slug}`} className={styles.nextLink}>
              <span className={`display ${styles.nextTitle}`}>
                {next.title}
              </span>
              <span className="btn btn-outline">View case study</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
