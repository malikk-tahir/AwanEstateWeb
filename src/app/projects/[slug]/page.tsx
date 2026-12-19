import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/data/projects";
import { PageBanner } from "@/components/project/PageBanner";
import { ProjectDetails } from "@/components/project/ProjectDetails";
import { ProjectGallery } from "@/components/project/ProjectGallery";
import { Contact } from "@/components/sections/Contact";

// Only the projects listed in src/data/projects.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  const title = `${project.title} | ${siteConfig.name}`;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      images: [{ url: project.image, width: project.width, height: project.height, alt: project.title }],
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [project.image] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main>
      <PageBanner
        title="Project details"
        image={project.coverImage}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/#projects" }, { label: project.title }]}
      />
      <ProjectDetails project={project} />
      <ProjectGallery title="Project gallery" photos={project.gallery} />
      <Contact />
    </main>
  );
}
