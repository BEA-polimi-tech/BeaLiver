import projects from "./projects.json";

/* Photos for each project live in projects.json; "credit" marks third-party illustrative images. */
export type ProjectImage = { src: string; alt: string; credit?: string };

export const projectImages = (slug: string): ProjectImage[] =>
  (projects.find((project) => project.slug === slug)?.images ?? []) as ProjectImage[];
