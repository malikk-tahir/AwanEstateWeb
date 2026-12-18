import { projects } from "@/data/projects";
import { ProjectsGrid } from "./ProjectsGrid";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      data-portfolio-area
      className="isolate overflow-hidden py-[70px] md:py-[100px] lg:pt-[120px] lg:pb-[380px] xl:pt-[145px] xl:pb-[540px]"
    >
      <div className="container-site relative">
        <h2
          id="projects-title"
          data-portfolio-text
          className="absolute top-[38%] left-[17%] -z-10 text-[100px] font-extrabold tracking-[-0.04em] whitespace-nowrap text-ink will-change-[transform,opacity] max-lg:sr-only lg:inline-block xl:top-[20%] xl:left-[7%] xl:text-[150px] 2xl:text-[180px]"
        >
          Our projects
        </h2>

        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
