import Link from "next/link";
import { notFound } from "next/navigation";
import projects from "../projects.json";
import styles from "../projects.module.css";
import ProjectWheelScroll from "./ProjectWheelScroll";
import ProjectGallery from "./ProjectGallery";
import { projectImages } from "../images";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <div id="project-detail-view" className={styles.projectPage}>
    <ProjectWheelScroll />
    <Link href="/projects" className={styles.back}>← ALL PROJECTS</Link>
    <div className={styles.layout}>
      <div className={styles.identity}>
        <ProjectGallery images={projectImages(project.slug)} name={project.name} />
        <h1>{project.name}</h1>{slug === "meeva" && <a className={styles.externalLink} href="https://polispace.it/elementor-10766/" target="_blank" rel="noopener noreferrer">Visit the MEEVA website <span aria-hidden="true">↗</span></a>}<div className={styles.label}>Contact</div><p>{project.contact}</p>
      </div>
      <div id="project-details-pane" className={styles.details} tabIndex={0} aria-label="Project details">
        <p className={styles.hint}>Scroll to explore ↓</p>
        {project.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
      </div>
    </div>
  </div>;
}
