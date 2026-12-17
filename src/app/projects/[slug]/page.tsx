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
  // Optional link to a project's own website, set in projects.json.
  const website = (project as { website?: { label: string; url: string } }).website;
  return <div id="project-detail-view" className={styles.projectPage}>
    <ProjectWheelScroll />
    <Link href="/projects" className={styles.back}>← ALL PROJECTS</Link>
    <div className={styles.layout}>
      <div className={styles.identity}>
        <ProjectGallery images={projectImages(project.slug)} name={project.name} />
        <h1>{project.name}</h1>{website && (website.url.startsWith("http") ? <a className={styles.externalLink} href={website.url} target="_blank" rel="noopener noreferrer">{website.label} <span aria-hidden="true">↗</span></a> : <Link className={styles.externalLink} href={website.url}>{website.label} <span aria-hidden="true">→</span></Link>)}<div className={styles.label}>Contact</div><p>{project.contact}</p>
      </div>
      <div id="project-details-pane" className={styles.details} tabIndex={0} aria-label="Project details">
        <p className={styles.hint}>Scroll to explore ↓</p>
        {(project.sections as { heading: string; body: string; link?: { label: string; url: string } }[]).map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p>{section.link && <a className={styles.sectionLink} href={section.link.url} target="_blank" rel="noopener noreferrer">{section.link.label} <span aria-hidden="true">↗</span></a>}</section>)}
      </div>
    </div>
  </div>;
}
